import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

function part(file, start, end) {
  const source = readFileSync(new URL(file, import.meta.url), 'utf8');
  const from = source.indexOf(start);
  const to = source.indexOf(end, from);
  assert.ok(from >= 0 && to > from);
  return source.slice(from, to);
}

const {feeReference, yeoseoDdFees} = runInNewContext(
  part('store-menu-preview.js','const menuFeeAreas','function referenceSoupPrice') +
  '({feeReference, yeoseoDdFees})', {URL});
assert.ok(Object.keys(yeoseoDdFees).length > 0);
for (const [id,[shop, minimum, fee, code, date]] of Object.entries(yeoseoDdFees)) {
  const verifiedUrl = 'https://fdofd.ddangyo.com/' + (code ? 'gateway1.html?' + code : 'index.html?patsto_no=' + shop);
  const now = Date.parse(date + 'T00:00:00+09:00');
  const quote = (changes={}, time=now, area='여서동', unit=minimum) =>
    feeReference(id, area, 'ddangyo', '가게배달', '', unit, 1, time, {minimum, verifiedUrl, ...changes});
  assert.ok(minimum > 0 && Number.isSafeInteger(fee) && fee >= 0);
  assert.equal(quote().fee, fee);
  assert.equal(quote({}, now, '여서동', minimum-1)?.fee, undefined);
  assert.equal(quote({minimum:minimum+1}), null);
  assert.equal(quote({verifiedUrl:verifiedUrl+'x'}), null);
  assert.equal(quote({}, now, '문수동'), null);
  assert.equal(quote({}, now-1), null);
  assert.equal(quote({}, now+7*86400000), null);
}
assert.match(readFileSync(new URL('store-menu-preview.js',import.meta.url),'utf8'), /if \(Number.isSafeInteger\(o.unit\) && o.unit > 0\)/);

const retry = part('data-api.js','async function readPublicWithRetry','function loadPublicDeliveryConditions');
for (const [status, method, after, count] of [[503,'GET','0',2],[502,'GET','0',2],[504,'GET','0',2],
    [503,'POST','0',1],[503,'GET','10',1],[404,'GET','',1],[429,'GET','',1]]) {
  let calls = 0;
  const read = runInNewContext(retry+'readPublicWithRetry', {fetch: async () => {
    calls++;
    return {status:calls===2 && status===502 ? 200 : status, headers:{get:()=>after}};
  },setTimeout,clearTimeout});
  assert.equal((await read('/api/catalog',{method})).status,status===502 ? 200 : status);
  assert.equal(calls,count);
}
const controller = new AbortController();
const abortRead = runInNewContext(retry+'readPublicWithRetry', {fetch:async()=>({status:503}),setTimeout,clearTimeout});
const pending = abortRead('/api/catalog',{signal:controller.signal});
setTimeout(()=>controller.abort(),10);
await assert.rejects(pending,{name:'AbortError'});

let status = 404, scheduled;
const photo = runInNewContext(part('app.js','const retriedCampaignPhotos','async function handleImageError')+'retryCampaignPhoto',
  {window:{performance:{getEntriesByName:()=>[{responseStatus:status}]},setTimeout:fn=>{scheduled=fn;}}});
const image = {src:'a',dataset:{photoSource:'hero'},isConnected:true,closest:()=>true};
assert.equal(photo(image),false);
status = 503;
assert.equal(photo({...image,isConnected:false}),false);
assert.equal(photo(image),true);
assert.equal(photo(image),false);
image.src='b';
scheduled();
assert.equal(image.src,'b');

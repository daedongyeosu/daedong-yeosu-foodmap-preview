import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('store-menu-preview.js', import.meta.url), 'utf8');
const code = source.slice(source.indexOf('  function confirmedMenuFee('), source.indexOf('  function mountMenuTotals('));
const ready = vm.runInNewContext(code + '\ncanCompareMenuFees');
const apps = ['mukkebi','ddangyo','baemin','coupang','yogiyo'].map(key => ({key,linked:true}));
const fee = amount => ({ref:{fee:amount},fee:amount,total:14200+amount});
const completed = [fee(3000),fee(0),fee(1800),fee(2200),fee(2000)];
assert.equal(ready(apps,completed),true,'confirmed zero fee counts');
assert.equal(ready([],[]),false);
assert.equal(ready([{linked:false}],[fee(1000)]),false);
assert.equal(ready([apps[0],{linked:false}],[fee(3000),{}]),true,'no order route does not block');
assert.equal(ready(apps,[fee(3000),fee(0)]),false,'two public apps ready first');
for (const i of apps.keys()) {
  for (const missing of [undefined,{}, {reason:'주소 설정 필요'}, {reason:'오늘 정기휴무'}, {reason:'1,400원 더 담아야 해요'},
    {fee:0,total:14200}, {...fee(0),entered:true}, {...fee(0),ref:{point:true}},
    {...fee(1000),max:16300}, {...fee(0),fee:null}, {...fee(1500),total:null}]) {
    const quotes = completed.slice();
    quotes[i] = missing;
    assert.equal(ready(apps,quotes),false,apps[i].key);
  }
}
assert.match(source,/const ready = canCompareMenuFees\(offers,quotes\)/);
assert.match(source,/const includeFee = ready && o.linked/);
assert.match(source,/ready && confirmedMenuFee\(q\)/);
assert.match(source,/includeFee \? summary.note : foodNote/);
assert.match(source,/container.toggleAttribute\('data-fees-ready',ready\)/);
assert.match(source,/if \(ready\) quotes.forEach/);
console.log('Per-shop food-only display and all-app delivery readiness passed');

import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const app = fs.readFileSync('app.js', 'utf8');
const finalExperience = fs.readFileSync('final-experience.js', 'utf8');
const help = fs.readFileSync('ddangyo-open-help.html', 'utf8');

assert.match(app, /function ddangyoShortCode/);
assert.match(app, /https:\/\/fdofd\.ddangyo\.com\/shorturl\/view/);
assert.match(app, /intent:\/\/o2o\/deeplink\//);
assert.match(app, /package=\$\{DDANGYO_ANDROID_PACKAGE\}/);
assert.match(app, /S\.browser_fallback_url=\$\{fallback\}/);
assert.match(finalExperience, /if\(key==='ddangyo'\)await openDdangyoRoute\(href\)/);

const source = app.slice(app.indexOf('function ddangyoShortCode('), app.indexOf('function ddangyoAndroidIntent('));
const requests = [];
const shortOrigin = 'menuUrl=/otc/sh/SH010M01.xml&patsto_no=1304304&patsto_nm=store&service_type=0';
const sandbox = {
  DDANGYO_SHORT_HOST: 'fdofd.ddangyo.com',
  DDANGYO_RESOLVE_URL: 'https://fdofd.ddangyo.com/shorturl/view',
  URL, URLSearchParams, AbortController, setTimeout, clearTimeout,
  fetch: async (url, options) => {
    requests.push({url, body: JSON.parse(options.body)});
    return {ok: true, json: async () => ({result:{dma_short_url_info:{origin_url:shortOrigin}}})};
  }
};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);
const directUrl = 'https://fdofd.ddangyo.com/index.html?w2xPath=/cm/xml/main.xml&menuUrl=/otc/sh/SH010M01.xml&patsto_no=1281305&patsto_nm=%EC%A0%9C%EC%9C%A1%EC%99%95%20%EC%97%AC%EC%B2%9C%EC%A0%90&service_type=0';
const directOrigin = await sandbox.resolveDdangyoOriginUrl(directUrl);
assert.equal(directOrigin, directUrl.slice(directUrl.indexOf('menuUrl=')));
assert.equal(requests.length, 0);
assert.equal(await sandbox.resolveDdangyoOriginUrl('https://fdofd.ddangyo.com/gateway1.html?rb3hYeb'), shortOrigin);
assert.deepEqual(requests, [{url:sandbox.DDANGYO_RESOLVE_URL, body:{dma_request:{short_url:'rb3hYeb'}}}]);
for (const invalid of [
  directUrl.replace('fdofd.ddangyo.com','example.com'), directUrl+'&patsto_no=999',
  directUrl.replace('/otc/sh/SH010M01.xml','/page.xml'), directUrl+'#Intent'
]) assert.equal(sandbox.ddangyoDirectOrigin(invalid), '');

assert.match(help, /Play 스토어는 고객님이 직접 선택할 때만 열립니다/);
assert.match(help, /땡겨요 앱 다시 열기/);
assert.match(help, /여수맛지도로 돌아가기/);
assert.doesNotMatch(help, /setTimeout\s*\(/);

console.log('ddangyo-direct-launch-regression: PASS');

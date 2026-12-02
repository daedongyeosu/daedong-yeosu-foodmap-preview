import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = name => fs.readFileSync(new URL(name, import.meta.url), 'utf8');
const guideLink = /<a href="\/location-guide\/"[^>]*>위치기반서비스 안내<\/a>/;
const index = read('./index.html');
assert.match(index.match(/<footer class="legal">.*<\/footer>/)?.[0] || '', guideLink);
assert.match(read('./privacy/index.html'), guideLink);
for (const file of ['./app.js', './rc7-address-map.js']) {
  const beforeLocationButton = read(file).split('id="gpsLocationBtn"')[0];
  assert.match(beforeLocationButton, guideLink, file);
}
const page = read('./location-guide/index.html');
assert.match(page, /<h1>위치기반서비스 안내<\/h1>/);
assert.match(page, /Nominatim/);
assert.match(page, /사이트 권한/);
assert.match(page, /href="\/privacy\/"/);
assert.match(page, /href="\/"[^>]*>← 여수맛지도<\/a>/);

const listeners = new Map();
const cacheWrites = [];
vm.runInNewContext(read('./sw.js'),{
  URL,
  self: {
    location: {origin: 'https://daedongmap.com'},
    addEventListener: (name, callback) => listeners.set(name, callback),
  },
  fetch: async request => ({ok:true, clone:()=>({url:request.url})}),
  caches: {
    open: async () => ({put:(key, response)=>cacheWrites.push({key, url:response.url})}),
  },
});
for (const path of ['/', '/location-guide/']) {
  const url = 'https://daedongmap.com'+path;
  const response = await new Promise(resolve=>listeners.get('fetch')({
    request:{url, mode:'navigate', method:'GET'}, respondWith:resolve,
  }));
  assert.equal(response.ok,true,path);
}
assert.deepEqual(cacheWrites,[{key:'/',url:'https://daedongmap.com/'}]);
console.log('PASS customer location guide links, permission explanation and home-shell cache.');

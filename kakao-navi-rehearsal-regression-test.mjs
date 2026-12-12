import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readDestination} from './navi-rehearsal/view.js';

assert.deepEqual(readDestination('#point=pickup&lat=34.75&lng=127.71'),
  {name: '시연 픽업지', lat: 34.75, lng: 127.71});
assert.deepEqual(readDestination('#point=dropoff&lat=34.74&lng=127.72'),
  {name: '시연 배달지', lat: 34.74, lng: 127.72});
for (const fragment of ['', '#point=dropoff&lat=34.74', '#point=dropoff&lat=abc&lng=127.72',
  '#point=invalid&lat=34.74&lng=127.72', '#point=dropoff&lat=37.5&lng=127.72']) {
  assert.equal(readDestination(fragment), null);
}
const html = readFileSync(new URL('./navi-rehearsal/index.html', import.meta.url), 'utf8');
assert.match(html, /t1\.kakaocdn\.net\/kakao_js_sdk\/2\.8\.5\/kakao\.min\.js" integrity="sha384-[\w+/]+"/);
assert.match(html, /kakao-web-config\.js/);
const code = readFileSync(new URL('./navi-rehearsal/view.js', import.meta.url), 'utf8');
assert.match(code, /Navi\.start\(\{name: destination\.name, x: destination\.lng, y: destination\.lat/);
assert.match(code, /coordType: 'wgs84'/);
assert.match(code, /addEventListener\('hashchange',[\s\S]*?disabled = true;[\s\S]*?location\.reload\(\)/);
console.log('PASS verified Kakao navigation coordinate order, SDK version, and rejected incomplete or out-of-area routes');

import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const js = readFileSync(new URL('./store-menu-preview.js', import.meta.url), 'utf8');
const start = js.indexOf('  function rehearsalView(');
const end = js.indexOf('  function primaryOrderMarkup(', start);
const context = vm.createContext({window: {}, URL, URLSearchParams});
const rehearsal = vm.runInContext(js.slice(start, end) + '\nrehearsalDirectOrder', context);
const stores = [
  '7bc7239e6b509c44', '84c118675c0caa4c', 'd86586aaef8454c9',
  '04910f606ba038a6', '7697e395ee4399f2', 'f7385d8006310630'
];
context.window.location = new URL('https://preview.daedongmap.com/?food-rehearsal=1');
for (const id of stores) {
  const route = rehearsal({id}, {name: '물밀면 & 사리'});
  const url = new URL(route.url);
  assert.equal(url.origin, 'http://127.0.0.1:9055');
  assert.equal(url.searchParams.get('store'), id);
  assert.equal(url.searchParams.get('menuName'), '물밀면 & 사리');
  assert.equal(route.directOrderVerified, true);
  assert.equal(new URL(rehearsal({id}).url).searchParams.has('menuName'), false);
}
assert.equal(rehearsal({id: 'ffffffffffffffff'}), null);
context.window.location = new URL('https://preview.daedongmap.com/');
assert.equal(rehearsal({id: stores[0]}), null);
context.window.location = new URL('https://daedongmap.com/?food-rehearsal=1');
assert.equal(rehearsal({id: stores[0]}), null);
assert.match(js, /rehearsalDirectOrder\(store, selectedItem\)/);
assert.match(js, /primaryOrderMarkup\(store, null, true, item\)/);
for (const service of ['errand','market','used']) assert.match(js, new RegExp("'" + service + "','[^']+예시 주문'"));
console.log('Food order rehearsal is limited to six stores and preserves the chosen menu on the preview route.');

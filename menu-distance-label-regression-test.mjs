import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('./store-menu-preview.js', import.meta.url), 'utf8');
const start = source.indexOf('function isQuarantinedMenuImage(');
const end = source.indexOf('function menuHeroImage(', start);
assert(start >= 0 && end > start);
// Inspect the input to grouping, before any family can combine two menu rows.
let received;
const ctx = vm.createContext({
  storeById: () => null,
  window: {daedongMenuFamilies: {project(menu) {
    received = menu.items;
    return {...menu, items: []};
  }}}
});
vm.runInContext(source.slice(start, end), ctx);
const reviewed = [
  ["13632d0b9e0b3d6a","coupang-695129-15","· 5.1km"],
  ["13632d0b9e0b3d6a","coupang-695129-24","· 4.8km"],
  ["13632d0b9e0b3d6a","coupang-695129-30","· 5.3km"],
  ["13632d0b9e0b3d6a","coupang-695129-36","· 0.5km"],
  ["13632d0b9e0b3d6a","coupang-695129-45","· 1.3km"],
  ["13632d0b9e0b3d6a","coupang-695129-48","· 3.4km"],
  ["13632d0b9e0b3d6a","coupang-695129-9","· 4.6km"],
  ["2cccd02c50e16e55","coupang-1007507-11","· 2.8km"],
  ["2cccd02c50e16e55","coupang-1007507-15","· 4.9km"],
  ["2cccd02c50e16e55","coupang-1007507-5","· 3.5km"],
  ["5deb911df92c645a","coupang-987703-1","· 0.5km"],
  ["5deb911df92c645a","coupang-987703-22","· 4.6km"],
  ["5deb911df92c645a","coupang-987703-36","· 4.5km"],
  ["5deb911df92c645a","coupang-987703-42","· 3.5km"],
  ["5deb911df92c645a","coupang-987703-8","· 4.0km"],
  ["8bc468a9baa551b4","coupang-608808-27","· 4.6km"],
  ["8bc468a9baa551b4","coupang-608808-35","· 5.0km"]
];
for (const [storeId, id, name] of reviewed) {
  const row = Object.freeze({id, name});
  const keep = [{id, name: name + ' 세트'}, {id: id + '-other', name}];
  const items = Object.freeze([row, ...keep]);
  ctx.menuWithoutQuarantinedImages(Object.freeze({storeId, items}));
  assert.deepEqual(received, keep, id);
  ctx.menuWithoutQuarantinedImages({storeId: 'other', items});
  assert.deepEqual(received, items);
}
console.log('Verified 17 exact distance exclusions and 51 controls');

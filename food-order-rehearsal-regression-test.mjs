import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('./store-menu-preview.js', import.meta.url), 'utf8');
const start = source.indexOf('  function rehearsalView()');
const end = source.indexOf('  function primaryOrderMarkup', start);
assert.ok(start >= 0 && end > start);

const store = {id: 'f7385d8006310630', name: '국민학교'};
const otherStore = {id: '04910f606ba038a6', name: '오워래 수제 돈까스'};
const location = new URL('https://preview.daedongmap.com/?food-rehearsal=1');
const data = new Map();
const locale = {URL, URLSearchParams, escapeMenuHtml: value => value, location, window: {location}, sessionStorage: {
  getItem: key => data.get(key), setItem: (key, value) => data.set(key, value)
}};
const cart = vm.runInNewContext(source.slice(start, end) +
  '\n({rehearsalStore, rehearsalItems, saveRehearsalItems, updateRehearsalCart, rehearsalCartMarkup})', locale);

for (const id of [
  '7bc7239e6b509c44', '84c118675c0caa4c', 'd86586aaef8454c9',
  '04910f606ba038a6', '7697e395ee4399f2', 'f7385d8006310630'
]) assert.equal(cart.rehearsalStore({id}), true);
for (const service of ['errand', 'market', 'used'])
  assert.match(source, new RegExp("'" + service + "','[^']+예시 주문'"));
assert.equal(cart.rehearsalStore({id: 'unknown'}), false);
const items = [[['menu-one'], '김치찌개', 2], [['menu-two'], '된장찌개', 1]];
cart.saveRehearsalItems(store, items);
assert.equal(JSON.stringify(cart.rehearsalItems(store)), JSON.stringify(items));
assert.equal(cart.rehearsalItems(otherStore).length, 0);
assert.match(cart.rehearsalCartMarkup(store), /배달지 선택하고 결제하기/);

const checkout = {};
const list = {replaceChildren: (...children) => Object.assign(list, {children})};
const empty = {};
function node() { return {append() {}, setAttribute() {}, addEventListener() {}}; }
locale.document = {createElement: node};
const dialog = {open: true, querySelector: selector => ({
  ul: list, '[data-rehearsal-checkout]': checkout, '[data-rehearsal-empty]': empty
}[selector])};
const counter = {};
const live = {};
const preview = {querySelector: selector => ({
  '[data-rehearsal-cart-count]': counter,
  '[data-rehearsal-cart-status]': live,
  '[data-rehearsal-cart-dialog]': dialog
}[selector])};
cart.updateRehearsalCart(preview, store);
assert.equal(counter.textContent, '장바구니 3');
assert.equal(list.children.length, 2);
const destination = new URL(checkout.href);
assert.equal(destination.origin, 'http://127.0.0.1:9055');
assert.equal(destination.searchParams.get('store'), store.id);
assert.deepEqual(destination.searchParams.getAll('item').map(value => JSON.parse(value)), items);

location.search = '';
assert.equal(cart.rehearsalStore(store), false);
assert.equal(cart.rehearsalCartMarkup(store), '');
locale.window.location = new URL('https://daedongmap.com/?food-rehearsal=1');
assert.equal(cart.rehearsalStore(store), false);
console.log('PASS preview cart transfers two items and quantities from the selected store only');
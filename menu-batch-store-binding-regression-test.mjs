import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const code = fs.readFileSync(new URL('store-menu-preview.js', import.meta.url), 'utf8');
const slice = (a, b) => code.slice(code.indexOf('function ' + a + '('), code.indexOf('function ' + b + '('));
const ctx = vm.createContext({
  URL, window: {}, orderChannels: store => store,
  MENU_ORDER_LINK_HOSTS: {coupang: ['web.coupangeats.com']}
});
vm.runInContext(slice('menuOrderLinkName', 'phoneHref') + slice('menuCatalogMatchesStore', 'menuAppPrice'), ctx);
const match = ctx.menuCatalogMatchesStore;
const storeUrl = 'https://mukkebi.com/shop.php?data=123';
const http = storeUrl.replace('https:', 'http:');
assert.equal(match('mukkebi', http, storeUrl), true);
assert.equal(match('mukkebi', storeUrl, http), true);
assert.equal(match('yogiyo', http, storeUrl), false);
for (const other of [undefined, '', storeUrl + '4', storeUrl + '&x=123', storeUrl.replace('.com', '.com.invalid')]) {
  assert.equal(match('mukkebi', http, other), false);
}
const route = 'https://web.coupangeats.com/share?storeId=123&dishId&key=11111111-2222-3333-4444-555555555555';
const link = route.replace('dishId&', 'dishId=456&');
const menu = {name: 'A', coupangVerifiedRoute: route, links: {coupang: link}};
const current = {externalOrder: {coupangEats: {url: route}}};
const get = (row, android = true, old = route.slice(0, -1) + '6', id = 'a') =>
  ctx.menuLinksForStore(current, {id, name:'A', __sourceIds:['a']}, {coupangStoreUrl:old, menus:{a:row}}, android).coupang;
assert.equal(get(menu), link);
assert.equal(get(menu, false), undefined);
assert.equal(get(menu, true, route.replace('123', '124')), undefined);
assert.equal(get(menu, true, undefined, 'b'), undefined);
assert.equal(get({...menu, name:'B'}), undefined);
assert.equal(get({...menu, coupangVerifiedRoute:''}), undefined);
assert.equal(get({...menu, links:{coupang: link.replace('123', '124')}}), undefined);
assert.equal(get({...menu, links:{coupang: route}}), undefined);
console.log('Menu store binding checks passed');

const start = code.indexOf('    const variantButton = event.target.closest(');
const end = code.indexOf("    if (event.target.closest('[data-menu-variants]')) return;", start);
assert.ok(start > 0 && end > start);
const card = {dataset:{menuId:'family'}};
const button = {dataset:{menuVariantOrder:'large'}, closest:() => card};
const variants = [{id:'small'}, {id:'large'}];
const calls = [];
const select = vm.runInNewContext('(function () {' + code.slice(start, end) + '})', {
  event:{target:{closest:() => button}}, activeMenu:{items:[{id:'family', __variants:variants}]},
  openMenuOrderSheet: (node, id) => calls.push([node, id])
});
select();
assert.deepEqual(calls, [[card, 'large']]);
variants.push({id:'other', __sourceIds:['large']});
select();
button.dataset.menuVariantOrder = 'missing';
select();
assert.equal(calls.length, 1);

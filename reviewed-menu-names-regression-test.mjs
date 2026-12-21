import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = file => fs.readFileSync(new URL(file, import.meta.url), 'utf8');
const code = read('store-menu-preview.js');
const ctx = vm.createContext({URL, window: {}, menuPriceFormatter: new Intl.NumberFormat('ko-KR'),
  menuPriceDateFormatter: new Intl.DateTimeFormat('ko-KR')});
const part = (from, to) => code.slice(code.indexOf('function ' + from + '('), code.indexOf('function ' + to + '('));
vm.runInContext(code.slice(code.indexOf('const MENU_ORDER_LINK_HOSTS ='), code.indexOf('const INITIAL_MENU_RENDER_COUNT')) + part('menuDisplayPriority', 'fetchMenuOrderLinkData').replace(/async\s*$/, '') +
  part('menuOrderLinkName', 'menuLinksForStore') + part('formattedMenuAppPrice', 'knownProductionMenuLinks'), ctx);
const storeId = '3ca0807ea15bebda', id = 'yogiyo-3ca0807ea15bebda-88';
const original = {id, name: '허니머드타드소스', image: 'photo', __sourceIds: [id]};
const show = (item, store = storeId) => ctx.orderedMenu({storeId: store, items: [item]}).items[0];
const item = show(original);
assert.equal(item.name, '허니머스타드소스');
assert.equal(item.image, original.image);
assert.equal(item.__catalogName, original.name);
assert.equal(show(original, 'other').name, original.name);
assert.equal(show({...original, id: 'different'}).name, original.name);
assert.equal(show({...original, name: original.name + ' 2개'}).name, original.name + ' 2개');
assert.equal(show({id: 'family', __variants: [original]}).__variants[0].name, item.name);
const links = JSON.parse(read('data/menu-order-links/' + storeId + '.json'));
const prices = JSON.parse(read('data/menu-order-prices/' + storeId + '.json'));
const url = ctx.selectedMenuOrderLinks(item, links.menus).coupang;
assert.ok(url && new URL(url).searchParams.get('dishId'));
assert.equal(url, ctx.selectedMenuOrderLinks(original, links.menus).coupang);
assert.equal(ctx.selectedMenuOrderLinks({...original, name:'다른 상품'}, links.menus).coupang, undefined);
const channel = {url: links.coupangStoreUrl};
const quote = ctx.menuAppPrice(prices, 'coupang', url, item, channel, true);
assert.ok(quote.amount && quote.checked);
assert.equal(ctx.menuAppPrice(prices, 'coupang', '', item, {url:'other'}, true).amount, undefined);
console.log('Reviewed names retain branch, ID, price, link and photo');

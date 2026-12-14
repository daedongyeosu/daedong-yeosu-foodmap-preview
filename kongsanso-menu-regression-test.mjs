import fs from 'node:fs';
import assert from 'node:assert/strict';
const id = '6df173b638236d49';
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const prices = read('data/menu-order-prices/' + id + '.json');
const conditions = read('data/delivery-store-order-conditions/6.json').stores[id];
const {rows, nonFood} = prices.comparisonMenu;
const apps = ['mukkebi', 'ddangyo', 'baemin', 'coupang', 'yogiyo'];
const first = rows.find(row => row.name === '[해장 추천] 콩나물국밥 얼큰');
assert.ok(first);
const source = fs.readFileSync('store-menu-preview.js', 'utf8');
const start = source.indexOf('function reviewedComparisonMenu(');
const end = source.indexOf('async function loadMenu(', start);
const project = Function('return ' + source.slice(start, end))();
const menu = {storeId: id, items: [...rows.flatMap(row => [row, ...(row.aliases || [])]),
  ...Object.entries(nonFood).map(([id,name]) => ({id,name})), {id:'unseen',name:'신규메뉴'}]};
assert.equal(project(menu,null),menu);
const result = project(menu,prices);
assert.equal(result.items.length, rows.length + 1);
assert.equal(result.items.at(-1).id,'unseen');
assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
assert.equal(project({...menu,storeId:'other'},prices).items.length,menu.items.length);
for (const app of apps) {
  const catalog = prices.catalogPrices[app];
  assert.equal(catalog.storeUrl, conditions[app].storeUrl);
  for (const [key,item] of Object.entries(catalog.items)) {
    assert.equal(rows.find(row => row.id === key)?.name,item.name);
    assert.ok(item.amount > 0 && Number.isFinite(Date.parse(item.checkedAt)));
    assert.ok(!Object.hasOwn(nonFood,key));
  }
}
const complete = rows.filter(row => apps.every(app => prices.catalogPrices[app].items[row.id]));
assert.ok(complete.length >= 31);
console.log('Verified KongSansO menus',rows.length,complete.length);
const alternate = read('data/delivery-store-order-conditions/c.json').stores.cfde2617224f33a0;
assert.equal(prices.catalogPrices.mukkebi.verifiedAlternateUrl, alternate.mukkebi.storeUrl);
assert.equal(conditions.ddangyo.storeUrl,alternate.ddangyo.storeUrl);

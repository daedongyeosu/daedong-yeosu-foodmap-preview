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
assert.equal(complete.length,34);
console.log('Verified KongSansO menus',rows.length,complete.length);
const alternate = read('data/delivery-store-order-conditions/c.json').stores.cfde2617224f33a0;
assert.equal(prices.catalogPrices.mukkebi.verifiedAlternateUrl, alternate.mukkebi.storeUrl);
assert.equal(conditions.ddangyo.storeUrl,alternate.ddangyo.storeUrl);

const links = read('data/menu-order-links/' + id + '.json');
assert.ok(read('data/menu-order-links/index.json').stores.includes(id));
assert.equal(links.storeId,id);
const hosts = {baemin:'www.baemin.com', ddangyo:'fdofd.ddangyo.com', mukkebi:'app.mukkebi.com',
  yogiyo:'ws.yogiyo.co.kr', coupang:'web.coupangeats.com'};
const appSource = fs.readFileSync('app.js','utf8');
const block = (code, from, to) => {
  const a = code.indexOf(from), b = code.indexOf(to,a+1);
  assert.ok(a>=0 && b>a);
  return code.slice(a,b);
};
const direct = Function('DDANGYO_SHORT_HOST','return '+block(appSource,'function ddangyoDirectOrigin(', 'function ddangyoHelpUrl('))('fdofd.ddangyo.com');
const cp = Function('ANDROID_ROUTE_PACKAGES','return '+block(appSource,'function coupangDirectStoreIntent(', 'function mukkebiDirectStoreIntent('))({coupang:'com.coupang.mobile.eats'});
const choose = Function('window','orderChannels','MENU_ORDER_LINK_HOSTS',
  block(source,'function menuOrderLinkName(', 'function phoneHref(')+';return menuLinksForStore;')(
  {navigator:{userAgent:'Android'}},s=>s,Object.fromEntries(Object.entries(hosts).map(([k,h])=>[k,[h]])));
const channels = Object.fromEntries(apps.map(app=>[app,{url:links[app+'StoreUrl']}]));
const store = {primaryOrder:channels,externalOrder:{...channels,coupangEats:channels.coupang}};
for (const [key,record] of Object.entries(links.menus)) {
  const row = rows.find(r=>r.id===key);
  assert.equal(row?.name,record.name);
  const selected = choose(store,row,links);
  assert.deepEqual(choose(store,{...row,name:'다른 구성'},links),{});
  for (const [app,href] of Object.entries(record.links)) {
    const u=new URL(href);
    assert.equal(u.origin,'https://'+hosts[app]);
    assert.equal(selected[app],href);
    assert.equal(prices.catalogPrices[app].items[key].name,row.name);
    assert.deepEqual(choose({primaryOrder:{},externalOrder:{}},row,links),{});
    if (app==='ddangyo') {
      assert.equal(direct(href),u.search.slice(1));
      assert.equal(direct(href+'&ord_tp_cd=02'),'');
      assert.equal(direct(href.replace('1136055','9999999')),'');
    }
    if (app==='coupang') {
      assert.equal(u.searchParams.get('storeId'),'656708');
      assert.ok(cp(u,href).startsWith('intent://MenuDetail?storeId=656708&dishId='+u.searchParams.get('dishId')+'#'));
    }
    if (app==='mukkebi') assert.match(u.pathname,/^\/store\/96830\/menu\/\d+$/);
    if (app==='baemin') {
      assert.equal(u.searchParams.get('shopDetail_shopNo'),'13428827');
      assert.equal(u.searchParams.get('menuDetail_shopNo'),'13428827');
    }
  }
}
const viaMk = url => choose({...store,primaryOrder:{...channels,mukkebi:{url}}},first,links).mukkebi;
assert.ok(viaMk(conditions.mukkebi.storeUrl));
assert.equal(viaMk(conditions.mukkebi.storeUrl),viaMk(alternate.mukkebi.storeUrl));
assert.equal(viaMk('http://mukkebi.com/shop.php?data=96831'),undefined);
assert.equal(apps.reduce((sum,key)=>sum+Object.keys(prices.catalogPrices[key].items).length,0),285);

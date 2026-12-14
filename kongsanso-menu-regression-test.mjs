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
const menu = {storeId: id, items: [...rows.flatMap(row => [{...row,name:row.originalName || row.name}, ...(row.aliases || [])]),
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
assert.equal(complete.length,36);
assert.equal(rows.length,87);
const photos = rows.filter(row => row.photo);
assert.equal(photos.length,28);
assert.equal(new Set(photos.map(row => row.photo)).size,photos.length);
for (const {id:key,photo} of photos) {
  assert.equal(result.items.find(item=>item.id===key).image,photo);
  assert.ok(photo.startsWith('store-menu-content/'+id+'/'));
  assert.ok(fs.statSync(photo).size>1000);
}
for (const row of rows) {
  assert.ok(apps.some(key => prices.catalogPrices[key].items[row.id]?.providerName));
}
const removed = [
  {
    "id": "yogiyo-6df173b638236d49-6",
    "name": "열무비빔국수 (소면,단무지)"
  },
  {
    "id": "yogiyo-6df173b638236d49-14",
    "name": "[산소 콩나물 넣은] 돼지 김치찌개"
  },
  {
    "id": "yogiyo-6df173b638236d49-15",
    "name": "비빔국수(소면,단무지,국물)"
  },
  {
    "id": "yogiyo-6df173b638236d49-16",
    "name": "열무 물국수(소면,깍두기)"
  },
  {
    "id": "yogiyo-6df173b638236d49-23",
    "name": "[고기폭탄 300g] 진국 토종순대국밥"
  },
  {
    "id": "yogiyo-6df173b638236d49-25",
    "name": "토종순대 380g + 양파지+양념순대"
  },
  {
    "id": "yogiyo-6df173b638236d49-26",
    "name": "사태 수육 300g+양파지 +초장"
  },
  {
    "id": "coupang-656708-10",
    "name": "[Best] 콩국수+ 떡갈비 세트"
  },
  {
    "id": "coupang-656708-11",
    "name": "[Best] 냉면+떡갈비 세트"
  },
  {
    "id": "coupang-656708-12",
    "name": "[Best] 쌀국수 + 떡갈비 세트"
  },
  {
    "id": "coupang-656708-13",
    "name": "[Best] 콩나물국밥 + 떡갈비 세트"
  },
  {
    "id": "coupang-656708-14",
    "name": "[Best] 메밀막국수 + 떡갈비 세트"
  },
  {
    "id": "coupang-656708-23",
    "name": "비빔국수(소면,국물)"
  },
  {
    "id": "ddangyo-1136055-10000083",
    "name": "열무비빔국수 (소면,깍두기)"
  },
  {
    "id": "coupang-656708-17",
    "name": "[산소 콩나물] 돼지 김치찌개"
  }
];
const renamed = {...removed[0], name:'새로운 구성'};
for (const payload of [prices, null]) {
  const sample = {...menu,items:[...menu.items,...removed,renamed]};
  const visible = project(sample,payload).items;
  assert.equal(visible.some(item=>removed.some(r=>item.id===r.id && item.name===r.name)),false);
  assert.ok(visible.includes(renamed));
  const other = {...sample,storeId:'other'};
  assert.equal(project(other,payload),other);
}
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
assert.equal(apps.reduce((sum,key)=>sum+Object.keys(prices.catalogPrices[key].items).length,0),284);
const optionParents = Object.entries(prices.comparisonMenu.optionParents).map(([id,name])=>({id,name}));
assert.equal(project({...menu,items:[...menu.items,...optionParents]},prices).items.length,result.items.length);
const all = Object.values(links.menus);
assert.equal(all.filter(r=>Object.keys(r.links).length===5).length,32);
assert.equal(all.reduce((sum,r)=>sum+Object.keys(r.links).length,0),278);
assert.equal(new Set(all.flatMap(r=>Object.values(r.links))).size,275);
const ageChecked = Object.entries(prices.catalogPrices.baemin.items).filter(([,entry])=>entry.ageCheck);
assert.equal(ageChecked.length,4);
const byName = {'잎새주':'1045202045','진로':'1045202049','카스':'1045184224','여수생 막걸리 750ml':'1050893987'};
for(const [key,entry] of ageChecked) {
  assert.equal(new URL(links.menus[key].links.baemin).searchParams.get('menuDetail_menuNo'),byName[entry.name]);
}
assert.ok(source.includes('연령 확인 필요'));
const model = (await import('./menu-family-model.js')).default;
const cards = model.project({...result,items:result.items.slice(0,-1)}, {store:{id,name:'콩산소'}}).items;
assert.equal(cards.length,87);
const getPrice = Function('menuPriceFormatter','menuPriceDateFormatter','channelUrl',
  block(source,'function formattedMenuAppPrice(', 'function knownProductionMenuLinks(')+';return menuAppPrice;')(
  new Intl.NumberFormat('ko-KR'),new Intl.DateTimeFormat('ko-KR'),c=>c.url);
for (const card of cards) {
  assert.ok(card.__providerNames);
  const expected=links.menus[card.id]?.links || {};
  assert.equal(card.__variants.length,1);
  const original=card.__variants[0];
  const selected=choose(store,original,links);
  for(const app of apps) {
    const entry=prices.catalogPrices[app].items[card.id];
    const actual=getPrice(prices,app,selected[app],original,channels[app]).amount;
    assert.equal(actual,entry?entry.amount.toLocaleString('ko-KR')+'원':undefined,card.name+' '+app);
    if(!entry) continue;
    if (!expected[app]) {
      assert.ok(app==='coupang' && /잎새주|진로|카스|참이슬|막걸리|모주/.test(card.name));
    }
    if(entry.photo) assert.ok(fs.statSync(entry.photo).size>1000);
    assert.equal(selected[app],expected[app],card.name+' '+app);
  }
}
for (const [name,app,idText] of [['감자 튀김만두 8알','mukkebi','겨자간장'],['고기 튀김왕만두 5알','mukkebi','겨자간장'],['메밀 튀김전병','baemin','2p']]) {
  const card=cards.find(c=>c.name===name);
  assert.ok(card && card.__providerNames.includes(idText));
  assert.equal(Object.keys(links.menus[card.id].links).length,app==='baemin'?2:5);
}

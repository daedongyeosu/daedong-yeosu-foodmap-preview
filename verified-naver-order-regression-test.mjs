import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const [app, routes, menu, runtime] = await Promise.all(
  ['app.js', 'rc3-fixes.js', 'store-menu-preview.js', 'data-api-runtime.js'].map(file=>readFile(file,'utf8')),
);
const section = (source, start, next) => {
  const head = source.indexOf('function '+start+'(');
  const tail = source.indexOf('function '+next+'(',head+1);
  assert.ok(head>=0&&tail>head);
  return source.slice(head,tail);
};
const empty = () => [];
const canonical = 'https://m.booking.naver.com/order/bizes/858194/items/4912437';
const order = {key:'naver_order',name:'네이버 주문',url:canonical+'?theme=place&lang=ko&area=ple'};
const map = {key:'naver',name:'네이버지도',url:'https://map.naver.com/p/entry/place/1936977085'};
const baemin = {key:'baemin',name:'배달의민족',url:'https://s.baemin.com/example'};
const ID = '390ce768e8c7fb19';
const storefront = {
  id:ID,name:'시먼 본점',address:'전라남도 여수시 좌수영로 1070 1층',naverMap:map.url,
  verifiedNaverPlaceId:'1936977085',routes:[map,baemin,order],
};
const normalize = vm.runInNewContext(section(app,'isPlaceholderAreaLabel','storeText')+'\nnormalizedStore',{
  normalize:value=>String(value||'').trim(),
  APP_META:{naver_order:{label:'네이버 주문'}},
  safeHref:value=>value,
  routeKey:name=>name===baemin.name?'baemin':'brand',
  isCustomerUsableExternalRoute:()=>true,
  parseCoordinate:()=>null,uniquePaths:empty,canonicalSearchAliases:empty,
  neighborhoodsFor:empty,normalizedNeighborhoodNames:empty,
});

test('only the verified merchant Naver order appears alongside its distinct map',()=>{
  const view=normalize(storefront,0);
  assert.equal(view.routes.find(route=>route.key==='naver_order').url,order.url);
  assert.equal(view.routes.find(route=>route.key==='naver').url,map.url);
  assert.equal(view.routes.find(route=>route.key==='baemin').url,baemin.url);
  for (const url of [
    canonical+'?redirect=https://example.org', 'https://m.booking.naver.com/', canonical.replace('https:','http:'),
    canonical.replace('m.booking.naver.com','m.booking.naver.com.example.org'),map.url,
  ]) {
    const altered=normalize({...storefront,routes:[map,baemin,{...order,url}]},0);
    assert.equal(altered.routes.length,2,url);
    assert.equal(altered.routes.some(row=>row.key==='naver_order'||row.key==='brand'),false,url);
  }
  assert.equal(normalize({...storefront,verifiedNaverPlaceId:''},0).routes.some(row=>row.key==='naver_order'),false);
});

test('the Naver order is a primary option and the other-order list stays unchanged',()=>{
  const resolve=vm.runInNewContext(section(routes,'resolveStoreChannels','rc3PopupUtilityLinks')+'\nresolveStoreChannels',{
    routeFor:(store,key)=>store.routes.find(route=>route.key===key),
    rc3VerifiedPhone:()=>'',rc3VerifiedPhysicalMap:()=>map,
    RC3_BLOCKED_PHONE_ROUTE_STORES:new Set(),fxBrandByStore:new Map(),fxHappyByStore:new Map(),
  });
  const render=vm.runInNewContext(section(menu,'orderChannels','menuCardMarkup')+
    '\n({primaryOrderMarkup,otherOrderMarkup,stickyOrderMarkup})',{
    resolveStoreChannels:resolve,channelUrl:channel=>channel?.url||'',phoneHref:()=>'',channelIcon:()=>'<span></span>',
    escapeMenuHtml:value=>String(value).replaceAll('&','&amp;'),
  });
  const normalized=normalize(storefront,0);
  assert.equal(resolve(normalized).primaryOrder.naverOrder.url,order.url);
  assert.match(render.primaryOrderMarkup(normalized),/data-menu-order="naver_order"/);
  assert.match(render.stickyOrderMarkup(normalized),/data-menu-sticky-order="naver_order"/);
  assert.match(render.otherOrderMarkup(normalized),/data-menu-external-key="baemin"/);
  assert.doesNotMatch(render.otherOrderMarkup(normalized),/naver_order|booking\.naver/);
  assert.doesNotMatch(render.primaryOrderMarkup(normalize({...storefront,routes:[map,baemin]},0)),/naver_order/);
});

test('a verified order belonging to a legacy alias cannot replace the canonical order',async()=>{
  const alias='7'.repeat(16);
  const aliasOrder={...order,url:canonical.replace('858194','842199')};
  const window={daedongDataApi:{detail:id=>Promise.resolve(id===ID?storefront:{id:alias,routes:[aliasOrder]})}};
  vm.runInNewContext(runtime,{window,URL});
  const raw = await window.daedongSecureStoreDetail.enrich({id:ID,name:storefront.name,mergedStoreIds:[alias]},item=>item);
  assert.equal(raw.routes.find(route=>route.key==='naver_order').url,order.url);
});

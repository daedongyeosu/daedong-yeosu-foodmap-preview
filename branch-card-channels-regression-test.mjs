import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
function section(src, start, end) {
  const i = src.indexOf(start), j = src.indexOf(end, i + 1);
  assert(i >= 0 && j > i, start);
  return src.slice(i, j);
}
const api = read('data-api.js');
const runtime = read('data-api-runtime.js');
const env = vm.createContext({window: {daedongDataApi: {}}});
vm.runInContext(section(api, 'function excludedAliasRoute(', 'function samePublicDeliveryStore('), env);
env.window.daedongDataApi.excludedAliasRoute = env.excludedAliasRoute;
vm.runInContext(section(runtime, 'function mergeStoreDetails(', 'async function enrichStore('), env);
const branch = (id, number) => ({id, routes: [{key: 'coupang', url: String(number)}]});
const munsu = branch('f400a1ddbb30d59c', 715233);
const yeoseo = branch('450856a6b5fd4846', 887934);
const alias = branch('28485eb47514f1a3', 887934);
alias.routes.push({key:'phone',url:'tel:test'});
const merged = env.mergeStoreDetails(munsu, [alias]);
assert.equal(merged.routes.find(x=>x.key==='coupang').url, '715233');
assert.equal(merged.routes.find(x=>x.key==='phone').url, 'tel:test');
assert.equal(env.mergeStoreDetails(yeoseo,[alias]).routes[0].url,'887934');
assert.equal(env.mergeStoreDetails({...munsu,routes:[]}, [alias]).routes.some(x=>x.key==='coupang'),false);
const builder = read('scripts/build-search-menus.mjs');
const projection = section(builder, 'const routes={};\n    for(const key of [id,...store.aliases])', 'let items=[];');
env.records = new Map([munsu,alias,yeoseo].map(x=>[x.id,{routes:{coupang:x.routes[0].url}}]));
env.forbidden = new Set();
env.cardApps = Object.create(null);
env.idPattern = /^[a-f0-9]{16}$/;
env.assert = assert;
env.ctx = {excludedAliasRoute: env.excludedAliasRoute,safeHref:x=>x,isCustomerUsableExternalRoute:()=>true};
const project = vm.runInContext('(id,store)=>{'+projection+'return routes}',env);
assert.equal(project(munsu.id,{aliases:[alias.id]}).coupang,'715233');
assert.equal(project(yeoseo.id,{aliases:[]}).coupang,'887934');

assert.equal(env.cardApps[munsu.id],2);
assert.match(builder,/schema\(cardApps\)/);
const card = read('rc3-fixes.js');
const apps=['baemin','coupang','yogiyo'];
Object.assign(env,{
  document:{getElementById:()=>({textContent:'{"short":1,"blocked":1,"invalid":0}'})},
  storeRouteIsBlocked:store=>store.id==='blocked',
  RC3_BLOCKED_PHONE_ROUTE_STORES:new Set(),fxPhoneByStore:new Map(),
  APP_META:Object.fromEntries(apps.map(key=>[key,{label:key}])),
  escapeHtml:String,appIcon:key=>'<span>'+key+'</span>',
  storeHasChannel:(store,key)=>store.channelKeys.includes(key),
  resolveStoreChannels:()=>({primaryOrder:{}}),routeFor:()=>null
});
vm.runInContext(section(card,'const RC3_EXTERNAL_ORDER_LOGOS =','const RC3_BONJUK_DELIVERY_DETAILS =')+
  section(card,'const RC3_CARD_PRIMARY_CHANNELS =','miniRoutes = function rc3MiniRoutes'),env);
assert.match(env.rc3PrimaryCardIcons({id:'short',channelKeys:[]}),/alt="baemin"/);
assert.equal(env.rc3PrimaryCardIcons({id:'blocked',channelKeys:[]}), '');
assert.equal(env.rc3PrimaryCardIcons({id:'invalid',channelKeys:['yogiyo']}), '');
assert.equal(env.rc3PrimaryCardIcons({id:'short',channelKeys:[],__secureDetailReady:true}), '');
for (let mask=0;mask<8;mask++) {
  const channelKeys=['mukkebi','ddangyo','phone',...apps.filter((key,i)=>mask&(1<<i))];
  for(const cls of ['miniapp-icon','rail-channel-icon']){
    const html=env.rc3PrimaryCardIcons({channelKeys},cls);
    for(const key of apps)assert.equal(html.split('alt="'+key+'"').length-1,Number(channelKeys.includes(key)));
    assert(!html.includes('href='));
  }
}
assert.match(read('rc5-fixes.js'),/rc3PrimaryCardIcons\(store\)/);
console.log('PASS: branch-specific routes and card app combinations');

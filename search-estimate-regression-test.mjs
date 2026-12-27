import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {landingScript} from './scripts/search-landing.mjs';
import {comparisons} from './scripts/compare-search.mjs';
import {renderMenu} from './scripts/build-search-menus.mjs';
const js=landingScript(fs.readFileSync('app.js','utf8'));
const origin='https://'+fs.readFileSync('CNAME','utf8').trim();
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
const events=[],id='ab12345678901234';
const base={URL,URLSearchParams,window:{addEventListener(){}},navigator:{},localStorage:memory(),sessionStorage:memory(),
 fetch:async(_,options)=>{events.push(JSON.parse(options.body));return {ok:true}}};
function load(url,referrer){
 const listeners={};
 vm.runInNewContext(js,{...base,location:new URL(url,origin),document:{referrer,addEventListener(k,f){listeners[k]=f}}});
 return listeners;
}
const entry=load('/compare/chicken/','https://search.daum.net/');
await new Promise(r=>setImmediate(r));
entry.submit({target:{method:'get',action:origin+'/compare/order/#estimate',matches:()=>true,elements:{namedItem:()=>({value:id})}}});
const estimate=load('/compare/order/?store='+id,origin+'/compare/chicken/');
estimate['daedong:estimate-open']({detail:{storeId:id}});
for(const channel of ['yogiyo','baemin','ddangyo','coupang','mukkebi','not-an-app']){
 estimate.click({target:{closest:()=>({target:'_blank',dataset:{storeId:id,estimateApp:channel}})},button:0});
}
await new Promise(r=>setImmediate(r));
assert.deepEqual(events.map(e=>e.eventType),['visit','store_open',...Array(5).fill('order_click')]);
assert(events.every(e=>e.entrySource==='search_daum'&&e.sessionId===events[0].sessionId));
assert(events.slice(1).every(e=>e.storeId===id));
const shop=(i)=>({store:{id:String(i).padStart(16,'0'),name:'치킨 '+i+'점',district:'미평동',feeDay:'2026-12-27',
 orderFacts:{'배민':{minimum:20000,checked:'2026-12-25'}}},items:['후라이드치킨','크랑이치킨','족발 4인','족발 14인분'].map((name,j)=>({
 name,anchor:String(i*10+j).padStart(14,'0'),offers:[{amount:j?'24,000원':'18,000원',label:'배민',checked:'2026. 12. 26.'}]}))});
const shops=[shop(1),shop(2)],pages=comparisons(shops,false);
const first=shops[0],source='/menus/'+first.store.id+'/#m-'+first.items[1].anchor;
assert(pages.get('chicken').includes('href="'+source+'">미평동 치킨 1점 · 크랑이치킨</a>'));
assert(pages.get('travel-four').includes('족발 4인')&&!pages.get('travel-four').includes('14인분'));
const html=renderMenu(first.store,first.items,'2026-12-27');
assert(html.includes('"@id":"https://daedongmap.com'+source+'"')&&html.includes('최소금액 충족'));
console.log('Estimate attribution, exact dish source and four-person guide passed');

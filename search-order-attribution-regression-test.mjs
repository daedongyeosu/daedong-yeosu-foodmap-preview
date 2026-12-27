import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {landingScript} from './scripts/search-landing.mjs';
const app=fs.readFileSync('app.js','utf8');
const origin='https://'+fs.readFileSync('CNAME','utf8').trim();
const id='b978240417a18e51';
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
for(const [ref,source] of [['search.naver.com','search_naver'],['www.google.com','search_google'],['search.daum.net','search_daum']]){
 const events=[],localStorage=storage(),sessionStorage=storage();
 const js=landingScript(app);
 const ctx={URL,URLSearchParams,navigator:{},localStorage,sessionStorage,window:{addEventListener(){}},
 fetch:async(u,o)=>{events.push(JSON.parse(o.body));return {ok:true}}};
 let click;
 const path='/menus/'+id+'/';
 vm.runInNewContext(js,{...ctx,location:new URL(path,origin),document:{referrer:'https://'+ref+'/',querySelector:()=>({textContent:'가게'}),addEventListener(k,f){if(k==='click')click=f}}});
 await new Promise(r=>setImmediate(r));
 const dest='/?store='+id;
 click({button:0,target:{closest:()=>({href:dest})}});
 class Element{
  constructor(dataset){this.dataset=dataset}
  closest(s){if(s==='[data-store-id]')return {dataset:{storeId:id}};
   if(!s.includes('a['))return null;
   return Object.keys(this.dataset).some(k=>s.includes('[data-'+k.replace(/[A-Z]/g,x=>'-'+x.toLowerCase())+']'))?this:null}
  hasAttribute(){return false}
  getAttribute(){return 'https://example.org/'}
 }
 const page=js.slice(0,js.indexOf('(function start('))+app.slice(app.indexOf('function analyticsStoreForElement('),app.indexOf('function selectedOrderSnapshot('))+
 "sendAnalyticsEvent('visit');window.track=trackAnalyticsRouteClick;})();";
 vm.runInNewContext(page,{...ctx,Element,location:new URL(dest,origin),document:{referrer:origin+path}});
 const routes=[['menuOrder','ddangyo'],['menuStickyOrder','mukkebi'],['menuExternalKey','baemin'],['menuStickyExternal','yogiyo'],['menuExternalKey','coupang-eats'],['routeKey','baemin'],['menuOrder','phone']];
 for(const [k,v] of routes){const ev={target:new Element({[k]:v})};ctx.window.track(ev);ctx.window.track(ev)}
 ctx.window.track({target:new Element({menuStickyOtherToggle:'1'})});
 await new Promise(r=>setImmediate(r));
 assert.deepEqual(events.map(e=>e.channel),['','','ddangyo','mukkebi','baemin','yogiyo','coupang','baemin','phone']);
 assert(events.every(e=>e.entrySource===source&&e.visitorId===events[0].visitorId&&e.sessionId===events[0].sessionId));
 assert(events.slice(2).every(e=>e.eventType==='order_click'&&e.storeId===id));
}
console.log('search → menu → app attribution passed');

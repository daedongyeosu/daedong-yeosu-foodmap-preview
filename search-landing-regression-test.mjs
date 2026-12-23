import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {landingTag,landingScript} from './scripts/search-landing.mjs';
import {renderMenu} from './scripts/build-search-menus.mjs';
import {comparisons} from './scripts/compare-search.mjs';
const app=fs.readFileSync('app.js','utf8');
const js=landingScript(app);
const id='b978240417a18e51',store={id,name:'가게',district:'학동',category:'치킨'};
const menu='/menus/'+id+'/',compare='/compare/chicken/',home='/?store='+id;
assert(renderMenu(store,[],'2026-12-18').includes(landingTag));
assert(!renderMenu(store,[],'2026-12-18',false,true).includes(landingTag));
assert(comparisons([],false).get('').includes(landingTag));
const origin='https://'+fs.readFileSync('CNAME','utf8').trim();
function storage(){
  const m=new Map();
  return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
}
function browser(webdriver=false){
  const events=[],localStorage=storage(),sessionStorage=storage();
  async function load(path,referrer){
    const location=new URL(path,origin);
    const handlers={};
    const ctx=vm.createContext({URL,URLSearchParams,location,navigator:{webdriver},localStorage,sessionStorage,
      window:{addEventListener(){}},document:{referrer,querySelector:()=>({textContent:store.name}),
      addEventListener:(k,v)=>{handlers[k]=v;}},fetch:async(u,o)=>{events.push(JSON.parse(o.body));return {ok:true};}});
    const page=location.pathname==='/'?js.slice(0,js.indexOf('(function start('))+
      "sendAnalyticsEvent('visit');sendAnalyticsEvent('order_click',{channel:'test'});})();":js;
    vm.runInContext(page,ctx);
    await new Promise(resolve=>setImmediate(resolve));
    return dest=>handlers.click({target:{closest:()=>({href:dest})},button:0});
  }
  return {load,events,sessionStorage};
}
for(const [ref,source,tag=''] of [
  ['https://chatgpt.com/c/private','ai_chatgpt'],['','ai_chatgpt','?utm_source=chatgpt.com'],
  ['https://gemini.google.com/','ai_gemini'],['https://claude.ai/','ai_claude'],
  ['https://www.perplexity.ai/','ai_perplexity'],['https://copilot.microsoft.com/','ai_copilot'],
  ['https://m.blog.naver.com/private','blog_naver'],['https://daedongmap.tistory.com/','blog_tistory'],
  ['https://daedongmap.blogspot.com/','blog_blogger'],['https://daedongmap.wordpress.com/','blog_wordpress'],
  ['https://ai4all.kakao.com/','ai_kakao'],['https://all.adot.ai/','ai_skt'],['https://eeumcube.daum.net/','ai_kt'],
  ['','blog_naver','?utm_source=blog_naver'],['https://blog.naver.com.invalid/','external_web'],
  ['https://grok.com/','ai_grok'],['https://m.search.naver.com/','search_naver'],
  ['https://www.google.com/search?q=private','search_google'],['https://search.daum.net/','search_daum'],
  ['','direct'],['https://www.google.com','map_sms','?m'],['','map_qr','?q']
])for(const path of [menu,compare]){
  const {load,events}=browser();
  let click=await load(path+tag,ref);
  if(path===compare){click(menu+'#m-abc');click=await load(menu,origin+compare+tag);}
  click(home);await load(home,origin+menu+(path===menu?tag:''));
  assert.deepEqual(events.map(e=>e.eventType),['visit','store_open','order_click']);
  assert(events.every(e=>e.entrySource===source&&e.visitorId===events[0].visitorId&&e.sessionId===events[0].sessionId));
  assert.equal(events[1].storeId,id);
  assert.equal(events[0].surface,path===menu?'search_menu':'search_compare');
  assert(!JSON.stringify(events).includes('private'));
  await load(menu,'');assert.equal(events.at(-1).entrySource,'direct');
}
for(const bot of [true,false]){
  const b=browser(bot);
  await b.load(menu+(bot?'':'?owner_stats=exclude'),'https://search.daum.net/');
  await b.load(compare,'https://www.google.com/');
  assert.equal(b.events.length,0);
}
for(const ref of ['https://www.google.com/',origin+menu]){
  const b=browser(),click=await b.load(menu,'https://search.daum.net/');
  click(home);
  const k='daedongMenuNextV1',n=JSON.parse(b.sessionStorage.getItem(k));
  b.sessionStorage.setItem(k,JSON.stringify({...n,time:Date.now()-60000}));
  await b.load(home,ref);
  assert.equal(b.events[2].entrySource,ref===origin+menu?'site_info':'search_google');
}
console.log('Menu and comparison entry, handoff, privacy, exclusions PASS');

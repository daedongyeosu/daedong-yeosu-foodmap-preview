import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import {setTimeout as wait} from 'node:timers/promises';
import {createHash} from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const native='https://daedong-yeosu-admin.sisakim.chatgpt.site/api/native/public';
const pattern=/^[a-f0-9]{16}$/;
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
export function config(mode){
 assert(['preview','live'].includes(mode));
 const pre=mode==='preview';
 const hostname=(pre?'preview.':'')+'daedongmap.com';
 const api='https://daedong-yeosu-data-api'+(pre?'-preview':'')+'.sisakim.workers.dev';
 const origin='https://'+hostname;
 const headers={Origin:origin,'X-Daedong-Client':pre?'daedong-preview-web-v1-20260804':'daedong-production-web-v1-20260807'};
 const read=f=>fs.readFileSync(path.join(root,f),'utf8');
 assert.equal(read('CNAME').trim(),hostname);
 const source=read('data-api.js');
 assert.equal(source.match(/^\s*const BASE_URL = IS_GOHEUNG \? '' : '([^']+)';\s*$/m)?.[1],api);
 assert.equal(source.match(/^\s*const CLIENT_HEADER = '([^']+)';\s*$/m)?.[1],headers['X-Daedong-Client']);
 assert.equal(source.match(/^\s*const NATIVE_BASE = '([^']+)';\s*$/m)?.[1],native);
 return {mode,root,api,origin,headers,source,read};
}
function reader(c){
 let next=0,pause=0,blocked=false;
 return async function get(url,optional=false){
  for(let i=0;i<4;i++){
   if(blocked)throw Error('Source temporarily unavailable');
   next=Math.max(next+70,Date.now(),pause);
   await wait(next-Date.now());
   if(pause>Date.now())await wait(pause-Date.now());
   try{
    const target=new URL(url);
    const primary=target.origin===c.api && target.pathname.startsWith('/api/');
    const secondary=target.origin===new URL(native).origin && target.pathname.startsWith('/api/native/public/');
    assert((primary||secondary)&&!target.username&&!target.password);
    const r=await fetch(target,{headers:primary?c.headers:{Origin:c.origin},redirect:'error',signal:AbortSignal.timeout(16000)});
    if(r.status===404&&optional)return null;
    if([401,403].includes(r.status))blocked=true;
    if(r.status===429)pause=Date.now()+1000*Math.max(60,+r.headers.get('retry-after')||0);
    if(!r.ok)throw Error('Public HTTP '+r.status);
    return await r.json();
   }catch(e){if(i===3||blocked)throw e;await wait(1000*(i+1))}
  }
 };
}
async function snapshot(c,get){
 const responses=new Map();
 const pull=async u=>{const r=await get(u);responses.set(u,r);return r};
 const raw=await pull(c.api+'/api/catalog');
 assert(Array.isArray(raw)&&raw.length>2000);
 const patches=new Map();let cursor='';
 for(let n=0;n<100;n++){
  const p=await pull(native+'/catalog'+(cursor?'?cursor='+encodeURIComponent(cursor):''));
  assert(Array.isArray(p.items));
  for(const rec of p.items){assert(pattern.test(rec.id)&&!patches.has(rec.id));patches.set(rec.id,rec)}
  cursor=p.cursor;if(!cursor)break;
 }
 assert(!cursor);
 const listed=new Set(raw.map(s=>s.id||s.store_id));
 assert.equal(listed.size,raw.length);
 for(const r of patches.values())if(r.isNew)listed.add(r.id);
 return {responses,listed,patches,stamp:digest([...responses])};
}
export async function browser(c,source,verify){
 const browser=await chromium.launch({headless:true});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,locale:'ko-KR',serviceWorkers:'block'});
 const seen=new Set();
 await page.route('**/*',async route=>{
  const req=route.request(),u=new URL(req.url());
  if(!['GET','OPTIONS'].includes(req.method()))return route.abort();
  const headers={'access-control-allow-origin':c.origin,'access-control-allow-headers':'*'};
  if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
  if(source.responses.has(u.href)){seen.add(u.href);return route.fulfill({json:source.responses.get(u.href),headers})}
  if(u.origin===c.origin){
   const file=path.resolve(c.root,'.'+decodeURIComponent(u.pathname)+(u.pathname.endsWith('/')?'index.html':''));
   if(file.startsWith(c.root+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile())return route.fulfill({path:file});
  }
  return route.abort();
 });
 await page.addInitScript(()=>{sessionStorage.setItem('daedongCommunityIntroPlayedV4','1');sessionStorage.setItem('daedongMukkebiIslandExpoEventSeenSessionV1','1')});
 await page.goto(c.origin+'/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.__daedongCatalogProgress?.complete,null,{timeout:45000});
 assert.equal(seen.size,source.responses.size,'Client did not use the complete public catalog');
 const stores=await page.evaluate(()=>canonicalStores.map(s=>({id:s.id,name:s.name,district:s.area||'',...(s.verifiedDistrict?{catalogDistrict:s.catalogArea}:{}),category:s.cat,aliases:s.mergedStoreIds||[],hasMenu:!!s.hasMenu,visible:s.customerVisible!==false})));
 assert(stores.length>2000&&new Set(stores.map(s=>s.id)).size===stores.length);
 if(verify)await verify(page,stores);
 return stores;
 }finally{await browser.close()}
}
export async function collect(c,dir){
 fs.mkdirSync(dir,{recursive:true});
 const get=reader(c);
 const start=await snapshot(c,get);
 const stores=await browser(c,start);
 const hidden=new Set([...c.source.match(/const CUSTOMER_HIDDEN_STORE_IDS = new Set\(\[([\s\S]+?)\]\);/u)[1].matchAll(/'([a-f0-9]{16})'/gu)].map(x=>x[1]));
 const staticMenus=new Map([...c.source.match(/const STATIC_MENU_URLS = Object.freeze\(\{([\s\S]+?)\}\);/u)[1].matchAll(/'([a-f0-9]{16})': '([^'?]+)/gu)].map(x=>[x[1],x[2]]));
 const block=c.read('app.js').match(/const BLOCKED_STORE_ROUTE_KEYS = Object.freeze\(\{([\s\S]+?)\}\);/u)[1];
 const blocked=new Map([...block.matchAll(/'([a-f0-9]{16})':\s*new Set\(\[(.*?)\]\)/gu)].map(([,id,v])=>[id,new Set([...v.matchAll(/'([^']+)'/gu)].map(x=>x[1]))]));
 const additions=c.source.includes('data/delivery-store-route-additions.json')?JSON.parse(c.read('data/delivery-store-route-additions.json')).stores:{};
 const main=new Map(stores.map(s=>[s.id,s]));
 const parent=new Map();
 for(const s of stores)for(const key of s.aliases){
  assert(!parent.has(key)||parent.get(key)===s.id,'Ambiguous source store');
  parent.set(key,s.id);
 }
 const targets=[...new Set(stores.flatMap(s=>[s.id,...s.aliases]))];
 assert(stores.every(s=>start.listed.has(s.id)&&s.visible&&s.name.trim()));
 assert(targets.every(id=>pattern.test(id)&&!hidden.has(id)));
 const aliases=targets.filter(id=>!main.has(id));
 const apps=new Set(['coupang','yogiyo','baemin','ddangyo','mukkebi']);
 console.log(c.mode,stores.length,'shops',aliases.length,'linked records');
 let index=0,done=0,fatal=false;
 const errors=[],rows=[];
 async function readOne(id){
  const s=main.get(id),patch=start.patches.has(id)?await get(native+'/store/'+id):null;
  if(patch)assert.equal(patch.id,id);
  const rec=await get(c.api+'/api/store/'+id,!!start.patches.get(id)?.isNew);
  if(rec){
   const received=rec.id||rec.store_id;
   assert(received===id||(!s&&received&&parent.get(id)===received),'Unrelated store response '+id);
  }
  else assert(patch);
  const routes=new Map((rec?.routes||[]).map(r=>[r.key,r]));
  for(const [key,url] of Object.entries(patch?.routes||{})){
   if(url)routes.set(key,{...routes.get(key),key,url});else routes.delete(key);
  }
  for(const r of Object.values(additions[id]||{}))if(!routes.has(r.key))routes.set(r.key,r);
  let items=[];
  if(s?.hasMenu){
   const menu=staticMenus.has(id)?JSON.parse(c.read(staticMenus.get(id))):await get(c.api+'/api/store/'+id+'/menu');
   assert.equal(menu.storeId,id);
   assert(Array.isArray(menu.items)&&menu.items.length>0);
   items=menu.items.filter(r=>r.id&&r.name).map(({id,name,category,description,image,sourceApp})=>({id,name,category,description,image,sourceApp}));
   assert.equal(items.length,menu.items.length);
  }
  return {id,routes:Object.fromEntries([...routes].filter(([k,r])=>apps.has(k)&&r.url&&r.enabled!==false&&!blocked.get(id)?.has(k)).map(([k,r])=>[k,r.url])),items};
 }
 async function worker(){
  while(!fatal&&index<targets.length){
   const id=targets[index++];
   try{rows.push(await readOne(id))}catch(e){errors.push({id,reason:e.message.slice(0,120)});if(errors.length>10)fatal=true}
   if(++done%500===0)console.log(c.mode,done,'errors',errors.length);
  }
 }
 await Promise.all(Array.from({length:8},worker));
 if(errors.length){console.log(errors);throw Error('Incomplete store lookup. Publishing disabled.')}
 const end=await snapshot(c,get);
 assert.equal(start.stamp,end.stamp,'Catalog changed during collection');
 assert.equal(rows.length,targets.length);
 const scope={checkedAt:new Date().toISOString(),ids:[...main.keys()],aliasIds:aliases,nativeError:'',stamp:start.stamp};
 for(const [k,v] of Object.entries({'initial-stores.json':JSON.stringify(stores),'public-store-menu-snapshot.jsonl':rows.map(r=>JSON.stringify(r)).join('\n'),'public-scope.json':JSON.stringify(scope)}))fs.writeFileSync(path.join(dir,k),v);
 console.log(c.mode,'complete',rows.length);
}

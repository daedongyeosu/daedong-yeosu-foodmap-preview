import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from 'playwright';
const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const out = process.env.OUTPUT_DIR || 'browser-reviewed-identity';
fs.mkdirSync(out,{recursive:true});
const expected = {'43384f472418faec':'1042642943','23e36eb3741524aa':'4277888320','c76dbc66a4867b84':'2005576147','3cd502d3432e2118':'1526738731','24f321d28eec1c6a':'2005576147'};
const crossId = {"a93abf2f62c2dd79":{"placeId":"1273918555","hadPhotos":true},"fff5de01a570153c":{"placeId":"36122157","hadPhotos":true},"ec2cdfacfd81dccf":{"placeId":"1456650931","hadPhotos":false},"b89fe40efdb1a364":{"placeId":"1531309409","hadPhotos":false},"cd4a2445681f96ae":{"placeId":"36122157","hadPhotos":false},"f8448e8bb425acd5":{"placeId":"1557373600","hadPhotos":false},"87cc23220d97784d":{"placeId":"1230839526","hadPhotos":false}};
const report = {base,viewport:'390x844',checks:[],errors:[],success:false};
Object.assign(crossId,{"4b8ea4cbc481a3ee":{"placeId":"4263611764","hadPhotos":true},"89cc7771439aed75":{"placeId":"34013665","hadPhotos":true},"cd0c75618679aa6f":{"placeId":"2027081829","hadPhotos":true},"e1f719daeb7e71f6":{"placeId":"1627413284","hadPhotos":true},"b852080328339616":{"placeId":"1745434136","hadPhotos":true},"3cd9b1196d74ca8d":{"placeId":"16944393","hadPhotos":true},"70930337df231ca5":{"placeId":"38543812","hadPhotos":true},"bb61af3c48a4a5cc":{"placeId":"1503909875","hadPhotos":false},"cb7fecc41682d9c1":{"placeId":"2036342495","hadPhotos":false},"01ac329758f8848c":{"placeId":"37531073","hadPhotos":false}});
const browser = await chromium.launch({headless:true,...(process.env.CODEX_BROWSER_EXECUTABLE_PATH ? {executablePath:process.env.CODEX_BROWSER_EXECUTABLE_PATH}:{})});
const context = await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'ko-KR',serviceWorkers:'block'});
const proxy = process.env.PERF_PROXY_API_ORIGIN;
if(proxy) await context.route(proxy+'/api/**',async route=>{
 try {
  const response = await route.fetch({headers:{...route.request().headers(),origin:process.env.PERF_REQUEST_ORIGIN || 'https://daedongmap.com'}});
  await route.fulfill({response,headers:{...response.headers(),'access-control-allow-origin':new URL(base).origin}});
 } catch { await route.abort(); }
});
await context.route('**/api/events',route=>route.fulfill({status:204,body:''}));
await context.route(url=>/(^|\.)(posthog\.com|google-analytics\.com|googletagmanager\.com)$/.test(url.hostname),route=>route.abort());
await context.addInitScript(()=>sessionStorage.setItem('daedongMukkebiYearEnd2026EventSeenSessionV1','1'));
const page = await context.newPage();
page.on('pageerror',e=>report.errors.push(e.message));
async function verify(id,place,entry) {
 await page.goto(base+entry,{waitUntil:'domcontentloaded'});
 // This suite verifies the saved Naver identity for records spread across the
 // full catalog. The bootstrap catalog is intentionally replaced in stages;
 // wait for that replacement to finish before selecting a record so a later
 // stage cannot invalidate the element chosen by this identity-only test.
 const match=await page.waitForFunction(requestedId=>{
  if(window.__daedongCatalogProgress?.complete!==true||typeof allStores==='undefined'||typeof rc3VerifiedPhysicalMap!=='function')return false;
  return allStores.find(store=>String(store.id)===requestedId||store.mergedStoreIds?.includes(requestedId))?.id||false;
 },id,{timeout:45000});
 const storefrontId=String(await match.jsonValue());
 await match.dispose();
 if(storefrontId!==id&&!entry.includes('store=')){
  entry='/?hero='+encodeURIComponent(id)+'&store='+encodeURIComponent(id);
  await page.goto(base+entry,{waitUntil:'domcontentloaded'});
 } else if(!entry.includes('store=')) await page.evaluate(id=>openStore(allStores.find(s=>String(s.id)===id)),storefrontId);
 const detail=page.locator('#modal:not([hidden]) .store-detail[data-store-id="'+storefrontId+'"]:not(.store-detail-loading)');
 await detail.waitFor({timeout:30000});
 const link=detail.locator('a[data-detail-only="naver"]');
 await link.waitFor({timeout:30000});
 await link.scrollIntoViewIfNeeded();
 assert.equal(await link.getAttribute('href'),'https://map.naver.com/p/entry/place/'+place);
 assert(await link.isVisible(),'visible map button');
 const data=await page.evaluate(id=>{
  const s=allStores.find(s=>String(s.id)===id),c=resolveStoreChannels(s);
  return {id:s.id,name:s.name,phone:s.phone||'',naverMap:s.naverMap,orders:[...Object.values(c.primaryOrder),...Object.values(c.externalOrder)].filter(Boolean).map(x=>({key:x.key,url:x.url})),photoCount:document.querySelectorAll('#modal .detail-photo').length};
 },storefrontId);
 assert(data.orders.length>0,'order routes retained');
 if(id==='24f321d28eec1c6a'){
  // This storefront may receive a verified cover independently of the site release.
  const cover=await page.evaluate(async id=>{
   const row=await window.daedongDataApi.detail(id);
   return row?.image||row?.img||'';
  },storefrontId);
  if(cover){
   const image=detail.locator('img.detail-photo').first();
   await image.waitFor({state:'visible'});
   const source=await image.evaluate(img=>img.currentSrc||img.src);
   assert.equal(new URL(source).pathname,new URL(cover,base).pathname,'verified store cover retained');
   assert.equal(await detail.locator('.detail-photo-placeholder').count(),0);
  }else{
   assert.equal(await detail.locator('.detail-photo-placeholder').count(),1,'placeholder retained while the store has no verified cover');
  }
 }else if(crossId[id]?.hadPhotos!==false) assert(data.photoCount>0,'existing store photo retained');
 report.checks.push({...data,requestedId:id,entry,passed:true});
 await page.screenshot({path:path.join(out,id+(entry.includes('hero=')?'-hero':'')+'.png')});
}
try {
 let releaseAudit;
 const auditGate=new Promise(resolve=>{releaseAudit=resolve;});
 const auditMatcher=url=>url.pathname==='/data/naver-map-runtime.json';
 await context.route(auditMatcher,async route=>{await auditGate;await route.continue();});
 try {
  await page.goto(base+'/',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>typeof rc3VerifiedPhysicalMap==='function'&&typeof allStores!=='undefined'&&allStores.some(s=>s.id==='43384f472418faec'));
  await page.evaluate(()=>openStore(allStores.find(s=>s.id==='43384f472418faec')));
  assert.equal(await page.locator('#modal a[data-detail-only="naver"]').count(),0,'not shown before audit is available');
  await page.evaluate(()=>{window.__identityOrderNode=document.querySelector('#modal .local-detail-routes');});
  releaseAudit();
  const lateMap=page.locator('#modal a[data-detail-only="naver"]');
  await lateMap.waitFor({timeout:30000});
  assert.equal(await lateMap.getAttribute('href'),'https://map.naver.com/p/entry/place/1042642943');
  assert.equal(await page.evaluate(()=>window.__identityOrderNode===document.querySelector('#modal .local-detail-routes')),true,'late audit preserves order DOM');
  await page.evaluate(()=>window.daedongLocationRankingReady);
  assert.equal(await lateMap.count(),1,'no duplicate map after initialization');
  report.checks.push({id:'43384f472418faec',entry:'delayed-audit-early-open',passed:true});
 } finally { releaseAudit();await context.unroute(auditMatcher); }
 for(const [id,place] of Object.entries(expected)) await verify(id,place,'/');
 await verify('a8218795099e637e','2033356705','/');
 for(const [id,record] of Object.entries(crossId)) await verify(id,record.placeId,'/');
 // The old Rin China link now opens the single merged storefront.
 await verify('b89fe40efdb1a364','1531309409','/?hero=329f29791a4729cb&store=329f29791a4729cb');
 await verify('43384f472418faec',expected['43384f472418faec'],'/?hero=43384f472418faec&store=43384f472418faec');
 const guards=await page.evaluate(()=>{
  const id='43384f472418faec',wrong=rc3VerifiedPhysicalMap({id,naverMap:'https://map.naver.com/p/entry/place/999',__verifiedPhysicalMapSource:id});
  return {wrong,unresolved:rc3VerifiedPhysicalMap({id:'0e6d7a1000b1c53b',naverMap:'https://naver.me/5qLvAuT5'})};
 });
 assert.equal(guards.wrong,null); assert.equal(guards.unresolved,null);
 report.guards=guards;
 assert.equal(report.errors.length,0,report.errors.join('\n'));
 report.success=true;
} catch(e) {
 report.failure=e.stack||String(e);
 report.debug=await page.evaluate(()=>({active:document.querySelector('#modal .store-detail')?.dataset.storeId,audit:typeof rc2NaverByStore!=='undefined'?rc2NaverByStore.get('a8218795099e637e'):null,store:typeof allStores!=='undefined'?allStores.find(s=>s.id==='a8218795099e637e'):null})).catch(()=>null);
 await page.screenshot({path:path.join(out,'failure.png')}).catch(()=>{});
} finally {
 await browser.close();
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify(report,null,2));
}
if(!report.success) process.exit(1);

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import {writeFeed} from './price-feed.mjs';
import {collect,config} from './read-menu-sources.mjs';
import {sha,summarize,verifyMenuBatch} from './menu-revision.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const mode=fs.readFileSync(path.join(root,'CNAME'),'utf8').trim()==='preview.daedongmap.com'?'preview':'live';
const c=config(mode);
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:32*1024*1024}).trimEnd();
const commit=git('rev-parse','HEAD');
assert(process.env.RUNNER_TEMP && process.env.GITHUB_OUTPUT);
assert.equal(commit,process.env.GITHUB_SHA);
const temp=path.resolve(process.env.RUNNER_TEMP);
assert(!temp.startsWith(root+path.sep)&&temp!==root);
const site=path.join(temp,'menu-site');
const raw=fs.mkdtempSync(path.join(temp,'customer-source-'));
const stampFile='menus/revision.json';
const read=f=>fs.readFileSync(path.join(site,f),'utf8');
const out=(k,v)=>fs.appendFileSync(process.env.GITHUB_OUTPUT,k+'='+v+'\n');
const fresh=async p=>fetch(c.origin+'/'+p+'?refresh='+Date.now(),{redirect:'error',signal:AbortSignal.timeout(25000)});
async function previous(){
  const r=await fresh(stampFile);
  // A missing published manifest must not reset every lastmod or skip the delta checks.
  if(r.status===404 && process.env.GITHUB_REF!=='refs/heads/main')return null;
  assert(r.ok,'Published revision HTTP '+r.status);
  const {revision,...body}=await r.json();
  assert(body.format===1&&body.pages?.index&&body.counts?.stores>2000&&sha(JSON.stringify(body))===revision);
  return {...body,revision};
}
async function checkMobile(ids){
  const browser=await chromium.launch({headless:true});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,javaScriptEnabled:false});
    await page.route('**/*',route=>{
      const u=new URL(route.request().url());
      if(u.origin!==c.origin||!/^\/(?:menus\/(?:[a-f0-9]{16}\/|menu\.css)?|compare\/(?:[a-z0-9-]+\/)?)$/.test(u.pathname))return route.abort();
      return route.fulfill({path:path.join(site,u.pathname+(u.pathname.endsWith('/')?'index.html':''))});
    });
    await page.goto(c.origin+'/menus/');
    assert.equal(await page.locator('ul.directory a').count(),ids.length);
    await page.goto(c.origin+'/compare/');
    await page.locator('a[href="/compare/chicken/"]').click();
    assert(await page.locator('li strong').count()>1);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.locator('li b a').first().click();
    assert.equal(await page.locator('li:target').count(),1);
    for(const id of [ids[0],ids[Math.floor(ids.length/2)],ids.at(-1)]){
      await page.goto(c.origin+'/menus/'+id+'/');
      assert((await page.locator('h1').innerText()).trim());
      assert.equal(await page.locator('.open').first().getAttribute('href'),'/?store='+id);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
  }finally{await browser.close()}
}

assert(!git('status','--porcelain','--untracked-files=no'));
assert(!/^(120000|160000) /m.test(git('ls-files','--stage')));
await collect(c,raw);
const prior=await previous();
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
fs.mkdirSync(site);
const archive=path.join(temp,'checked-code.tar');
git('archive','--format=tar','-o',archive,'HEAD');
execFileSync('tar',['-xf',archive,'-C',site]);
fs.unlinkSync(archive);
// Every input and test report stays outside the published tree.
const initial=prior||summarize(site,null,today,commit,mode==='preview');
const {build}=await import(pathToFileURL(path.join(site,'scripts/build-search-menus.mjs')));
// Prior aggregates only. No private or customer data enters the daily feed.
let days=[];
try{
  const response=await fresh('menus/price-days.json');
  if(response.ok)days=await response.json();
}catch{console.warn('Previous district averages unavailable')}
const generated=build(raw,days);
const additions=new Set();
const next=summarize(site,initial,today,commit,mode==='preview',generated,additions);
const {ids,changed,removed,priceAdditions}=verifyMenuBatch(mode,initial,next,additions);
console.log('Verified menu changes',{changed:changed.length,priceAdditions,other:changed.length-priceAdditions});
execFileSync(process.execPath,['search-menus-regression-test.mjs'],{cwd:site,stdio:'inherit'});
execFileSync(process.execPath,['menu-comparison-regression-test.mjs','--published'],{cwd:site,stdio:'inherit'});
execFileSync(process.execPath,['menu-discovery-regression-test.mjs','--published'],{cwd:site,stdio:'inherit'});
const comparisonCount=Object.keys(next.comparison).length;
if(prior?.comparison)assert(comparisonCount>=Object.keys(prior.comparison).length*0.9,'Comparison directory unexpectedly shrank');
const feed=mode==='live'?writeFeed(site,next,generated.comparison,today):'';
await checkMobile(ids);
fs.writeFileSync(path.join(site,stampFile),JSON.stringify(next)+'\n');
const publish=prior?.revision!==next.revision;
const sample=changed[0]||ids[0];
const summary={mode,commit,publish,changed:changed.length,priceAdditions,removed:removed.length,comparisons:generated.comparison.size,...next.counts,revision:next.revision};
console.log(summary);
for(const [key,val] of Object.entries({publish,origin:c.origin,revision:next.revision,feed,sample,expected:sha(read('menus/'+sample+'/index.html')),map:next.sitemap}))out(key,val);
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'### Search menus\n\n'+Object.entries(summary).map(([k,v])=>'- '+k+' = '+v).join('\n')+'\n');

import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fingerprint,sitemap,verifyRange,countOffers,verifyMenuBatch} from './scripts/menu-revision.mjs';
assert.deepEqual(countOffers('<b>1,000원 · 추가</b><span>땡겨요 7,000원 · 배민 7,000~8,000원</span><span>가격은 주문앱에서 확인</span>'),{priced:1,prices:2});
const input='가게 7,000원 <p>여수맛지도 · 목록 작성 2026-12-18</p></footer>';
const old=fingerprint(input,null,'2026-12-18');
assert.deepEqual(fingerprint(input.replace('12-18','12-19'),old,'2026-12-19'),old);
assert.equal(fingerprint(input.replace('7,000','8,000'),old,'2026-12-19').date,'2026-12-19');
assert.notEqual(fingerprint(input.replace('가게','신규 가게'),old,'2026-12-19').hash,old.hash);
const values={stores:2600,items:170000,priced:150000,prices:250000};
verifyRange(values,{...values,stores:2601});
for(const k of Object.keys(values))assert.throws(()=>verifyRange(values,{...values,[k]:1}));
const page='0123456789abcdef';
const xml='<urlset><url><loc>https://daedongmap.com/</loc></url><url><loc>https://daedongmap.com/menus/</loc></url><url><loc>https://daedongmap.com/menus/'+page+'/</loc></url></urlset>';
const pages={index:old,[page]:{...old,date:'2026-12-19'}};
const mapped=sitemap(xml,pages);
assert(mapped.includes('/menus/'+page+'/</loc><lastmod>2026-12-19</lastmod>'));
assert.equal(sitemap(mapped,pages),mapped);
assert.throws(()=>sitemap(xml,{index:old}));
const workflow=fs.readFileSync(new URL('./.github/workflows/check-menu-sources.yml',import.meta.url),'utf8');
assert(workflow.includes('*/6')&&workflow.includes("github.ref == 'refs/heads/main'")&&workflow.includes('runner.temp }}/menu-site'));
assert(!workflow.includes('contents: write')&&!workflow.includes('pull_request_target'));
assert(workflow.includes('actions/deploy-pages')&&workflow.includes('Verify published menu'));
console.log('PASS menu refresh date, volume guards, sitemap and publication boundary');

// Run the actual inline job with a fake API, token and clock. Never contact GitHub here.
const renewal=workflow.replaceAll('\r\n','\n').split('\n  renew-menu-schedule:\n')[1]?.split('\n  build-menu-pages:')[0];
assert(renewal,'Missing independent schedule renewal');
const repo='daedongyeosu/daedong-yeosu-foodmap'+(fs.readFileSync(new URL('./CNAME',import.meta.url),'utf8').trim().startsWith('preview.')?'-preview':'');
assert(renewal.includes("if: github.repository == '"+repo+"' && github.ref == 'refs/heads/main' && (github.event_name == 'schedule' || github.event_name == 'push')"));
assert.equal(workflow.match(/actions: write/g)?.length,1);
assert.match(renewal,/permissions:\n      actions: write\n    steps:/);
assert.doesNotMatch(renewal,/uses:|needs:|contents:|pages:|checkout/);
const script=renewal.split("node --input-type=module <<'NODE'\n")[1].split('\n          NODE')[0];
const simulate=new (async()=>{}).constructor('process','fetch','Date','console',script);
const api='https://api.github.com/repos/'+repo+'/actions/workflows/check-menu-sources.yml';
async function check(event,hour,states,expected,fail=false){
  const calls=[];
  const fetch=async(url,options)=>{
    const method=options.method;
    calls.push(method);
    assert.equal(url,api+(method==='PUT'?'/enable':''));
    assert.equal(options.redirect,'error');
    const state=states.shift();
    if(typeof state==='number')return new Response(null,{status:state});
    return Response.json({path:'.github/workflows/check-menu-sources.yml',state});
  };
  const env={GITHUB_EVENT_NAME:event,GITHUB_REPOSITORY:repo,GH_TOKEN:'fake'};
  const task=simulate({env},fetch,class {getUTCHours(){return hour}}, {log(){}});
  if(fail)await assert.rejects(task,/HTTP|inactive/);else await task;
  assert.deepEqual(calls,expected);
}
const renew=['GET','PUT','GET'];
await check('push',14,['active',204,'active'],renew);
await check('schedule',0,['active',204,'active'],renew);
await check('schedule',6,[],[]);
await check('schedule',5,['disabled_manually'],['GET']);
await check('schedule',1,['active',403],['GET','PUT'],true);
await check('schedule',1,['active',204,'disabled_manually'],renew,true);
console.log('PASS isolated renewal, daily window, manual stop and API failure');

// Arbitrary large changes and removals still fail, even with the same count.
{
  const keys=Array.from({length:420},(_,i)=>i.toString(16).padStart(16,'0'));
  const pages=Object.fromEntries(keys.map(k=>[k,{hash:'a'}]));
  const prior={pages};
  const test=n=>({pages,sources:Object.fromEntries(keys.map((k,i)=>[k,i<n?'b':'a']))});
  assert.equal(verifyMenuBatch('preview',prior,test(300)).changed.length,300);
  for(const count of [301,410,411,412])for(const mode of ['preview','live'])
    assert.throws(()=>verifyMenuBatch(mode,prior,test(count)),/Unexpected/);
  const partial=test(411);
  partial.pages={...pages};delete partial.pages[keys.at(-1)];
  assert.throws(()=>verifyMenuBatch('preview',prior,partial),/Unexpected/);
  const deleted=test(1);
  deleted.pages=Object.fromEntries(Object.entries(pages).slice(0,-26));
  assert.throws(()=>verifyMenuBatch('live',prior,deleted),/Unexpected/);
  console.log('PASS ordinary 300-store limit and strict approved price backfill');
}

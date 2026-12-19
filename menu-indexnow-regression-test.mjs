import assert from 'node:assert/strict';
import {changedPaths,scope,send} from './scripts/notify-menu-search.mjs';
const env={GITHUB_REPOSITORY:'daedongyeosu/daedong-yeosu-foodmap',GITHUB_REF:'refs/heads/main',GITHUB_EVENT_NAME:'schedule'};
assert(scope(env));
assert(!scope({...env,GITHUB_REPOSITORY:env.GITHUB_REPOSITORY+'-preview'}));
assert(!scope({...env,GITHUB_REF:'refs/heads/agent/test'}));
assert(!scope({...env,GITHUB_EVENT_NAME:'pull_request'}));
const a='a'.repeat(64),b='b'.repeat(64),key='f'.repeat(32);
const old={'/':a,'/menus/':a,'/menus/450856a6b5fd4846/':a};
const next={'/':a,'/menus/':b,'/compare/chicken/':a};
assert.deepEqual(changedPaths(old,old),[]);
const delta=changedPaths(old,next);
assert.deepEqual(delta,['/compare/chicken/','/menus/','/menus/450856a6b5fd4846/']);
for(const bad of ['//wrong.host/','/menus/../','/?store=abc','/admin/','/menus/revision.json','/compare/chicken/?token=test']){
  assert.throws(()=>changedPaths({[bad]:a},next));
}
assert.equal(await send([],key,assert.fail),0);
for(const code of [200,202,403,429]){
  const attempt=send(delta,key,async(url,options)=>{
    assert.equal(url,'https://api.indexnow.org/indexnow');
    assert.equal(options.redirect,'error');
    assert.deepEqual(JSON.parse(options.body).urlList,delta.map(p=>'https://daedongmap.com'+p));
    return {status:code};
  });
  if(code>=400)await assert.rejects(attempt);
  else assert.equal(await attempt,code);
}
console.log('PASS public URL boundary, preview exclusion, additions, changes, removals and acceptance');

const large=Array.from({length:10001},(_,i)=>"/compare/dish-"+i+"/");
const batches=[];
assert.equal(await send(large,key,async (_,options)=>{
  const urls=JSON.parse(options.body).urlList;
  assert(urls.length<=10000);
  batches.push(...urls);
  return {status:urls.length===1?200:202};
}),202);
assert.deepEqual(batches,large.map(p=>"https://daedongmap.com"+p));
await assert.rejects(send([...large,"/admin/"],key,()=>{throw Error("sent unsafe request")}), /assertion|falsy/i);

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomBytes} from 'node:crypto';
import {sha} from './menu-revision.mjs';

const host='daedongmap.com', origin='https://'+host;
const endpoint='https://api.indexnow.org/indexnow';
const validPath=/^(?:\/|\/guide\/|\/menus\/(?:[0-9a-f]{16}\/)?|\/compare\/(?:[a-z0-9-]+\/)?)$/;
const digest=/^[0-9a-f]{64}$/;
export function scope(env){
  return env.GITHUB_REPOSITORY==='daedongyeosu/daedong-yeosu-foodmap'&&env.GITHUB_REF==='refs/heads/main'&&
    ['push','schedule','workflow_dispatch'].includes(env.GITHUB_EVENT_NAME);
}
export function changedPaths(previous,current){
  const paths=new Set([...Object.keys(current),...Object.keys(previous)]);
  for(const entries of [previous,current])for(const [p,h] of Object.entries(entries)){
    assert(validPath.test(p)&&digest.test(h),'Unexpected search URL or digest');
  }
  return [...paths].filter(p=>current[p]!==previous[p]).sort();
}
export async function send(paths,key,request){
  if(!paths.length)return 0;
  assert(paths.every(p=>validPath.test(p))&&/^[a-f0-9]{32}$/.test(key));
  let status=200;
  // Validate the entire delta first. Save the checkpoint only after every batch succeeds.
  for(let i=0;i<paths.length;i+=10000){
    const urlList=paths.slice(i,i+10000).map(p=>origin+p);
    const r=await request(endpoint,{method:'POST',headers:{'content-type':'application/json; charset=utf-8'},
      body:JSON.stringify({host,key,urlList}),redirect:'error',signal:AbortSignal.timeout(30000)});
    assert(r.status===200||r.status===202,'IndexNow HTTP '+r.status);
    if(r.status===202)status=202;
  }
  return status;
}
async function notify(dir,key,env){
  const get=async p=>{
    const r=await fetch(origin+p,{redirect:'error',signal:AbortSignal.timeout(30000)});
    assert(r.ok,'Public verification HTTP '+r.status);
    return r.text();
  };
  const {revision,...report}=JSON.parse(await get('/menus/revision.json'));
  assert(revision===env.EXPECTED_REVISION&&report.commit===env.GITHUB_SHA&&sha(JSON.stringify(report))===revision);
  const xml=await get('/sitemap.xml');
  assert.equal(sha(xml),report.sitemap);
  const locs=new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
  const current={'/':sha(await get('/')),'/guide/':sha(await get('/guide/'))};
  for(const [id,entry] of Object.entries(report.pages)){
    assert(id==='index'||/^[a-f0-9]{16}$/.test(id));
    current[id==='index'?'/menus/':'/menus/'+id+'/']=entry.hash;
  }
  for(const [name,entry] of Object.entries(report.comparison)){
    assert(name.startsWith('compare/'));
    current['/'+name]=entry.hash;
  }
  for(const p of Object.keys(current))assert(locs.has(origin+p),'Missing sitemap entry');
  assert(Object.keys(report.pages).length>2000&&current['/compare/']);
  const file=path.join(dir,'last-accepted.json');
  const previous=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{};
  const paths=changedPaths(previous,current);
  if(!paths.length){console.log('No changed search URLs');return}
  assert(paths.filter(p=>!current[p]).length<=100,'Unexpected removals');
  assert((await get('/'+key+'.txt')).trim()===key,'Public proof mismatch');
  const status=await send(paths,key,fetch);
  const msg='IndexNow HTTP '+status+' · '+paths.length+' URL(s) submitted. Indexing is separate.';
  console.log(msg);
  fs.appendFileSync(env.GITHUB_STEP_SUMMARY,msg+'\n');
  fs.writeFileSync(file,JSON.stringify(current));
  fs.appendFileSync(env.GITHUB_OUTPUT,'accepted=true\n');
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const env=process.env;
  assert(scope(env)&&env.RUNNER_TEMP&&env.GITHUB_OUTPUT);
  const dir=env.RUNNER_TEMP, proof=path.join(dir,'indexnow-proof');
  if(process.argv[2]==='prepare'){
    // The public ownership file belongs only to the Pages artifact, never to the repository.
    if(!fs.existsSync(proof)){
      fs.writeFileSync(proof,randomBytes(16).toString('hex'),{flag:'wx'});
      fs.appendFileSync(env.GITHUB_OUTPUT,'newproof=true\n');
    }
    const key=fs.readFileSync(proof,'utf8');
    assert(/^[a-f0-9]{32}$/.test(key));
    fs.writeFileSync(path.join(dir,'menu-site',key+'.txt'),key,{flag:'wx'});
  }else{
    assert.equal(process.argv[2],'notify');
    const key=fs.readFileSync(proof,'utf8');
    assert(/^[a-f0-9]{32}$/.test(key));
    await notify(dir,key,env);
  }
}

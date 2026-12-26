import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';

export const sha=s=>createHash('sha256').update(s.replace(/\r\n/g,'\n')).digest('hex');
const time=/(여수맛지도 · 목록 작성 )\d{4}-\d\d-\d\d(?=<\/p><\/footer>)/;
const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s);
export function fingerprint(html,previous,today) {
  assert(validDate(today));
  const hash=sha(html.replace(time,'$1'));
  const date=previous?.hash===hash && validDate(previous.date) && previous.date<=today ? previous.date : today;
  return {hash,date};
}

export function verifyRange(old,next,projected) {
  if(projected){
    for(const key of ['stores','items','priced','prices'])
      assert.equal(next[key],projected[key],'Published total differs from source: '+key);
    assert(next.priced<=next.items&&next.prices>=next.priced&&next.prices<=next.priced*providers.length);
  }
  for(const key of ['stores','items','priced','prices']){
    assert(Number.isSafeInteger(next[key])&&next[key]>0);
    const priceGrowth=projected&&(key==='priced'||key==='prices');
    assert(next[key]>=old[key]*0.97&&(priceGrowth||next[key]<=old[key]*1.1),'Unexpected change in '+key);
  }
}
export function sitemap(xml,pages) {
  const ids=new Set();
  const updated=xml.replace(/(<url><loc>https:\/\/daedongmap\.com\/menus\/(?:([a-f0-9]{16})\/)?<\/loc>)(?:<lastmod>[^<]+<\/lastmod>)?<\/url>/g,
    (_,open,id='index')=>{
      assert(!ids.has(id)&&validDate(pages[id]?.date));
      ids.add(id);
      return open+'<lastmod>'+pages[id].date+'</lastmod></url>';
    });
  assert.equal(ids.size,Object.keys(pages).length);
  return updated;
}
export function countOffers(html){
  let priced=0,prices=0;
  for(const [,text] of html.matchAll(/<span>([^<]*)<\/span>/g)){
    if(!text.endsWith('원'))continue;
    priced++;
    prices+=text.split(' · ').length;
  }
  return {priced,prices};
}
// Keep only public menu anchors, one five-app mask per menu and digests.
// Reconstruct the OLD offers from new rows before exempting any additions.
const providers=['먹깨비','땡겨요','배민','쿠팡이츠','요기요'];
const maskOf=offer=>1<<providers.indexOf(offer.split(' ')[0]);
export const offerDigest=rows=>sha(JSON.stringify(rows));
export function storeIdentity(html){
  const header=html.match(/<header><p>[^<]*<\/p><h1>[^<]+<\/h1>/)?.[0];
  assert(header,'Missing store identity');
  return sha(header);
}
export function checkOffers(html,expected,previous){
  const rows=[],anchors=new Map();
  let keys='',prices=0,priced=0;
  for(const [,anchor,name,text] of html.matchAll(/<li id="m-([a-f0-9]{14})"><b>([^<]+)<\/b> ?<span>([^<]+)<\/span><\/li>/g)){
    assert(!anchors.has(anchor)&&name.trim(),'Duplicate or empty menu');
    const offers=text==='가격은 주문앱에서 확인'?[]:text.split(' · ');
    let mask=0;
    for(const offer of offers){
      const [label,amount]=offer.split(' ');
      assert(providers.includes(label)&&offer===label+' '+amount&&/^[1-9]\d{0,2}(?:,\d{3})*(?:~[1-9]\d{0,2}(?:,\d{3})*)?원$/.test(amount),'Invalid menu price');
      const bit=maskOf(offer);
      assert(!(mask&bit),'Duplicate provider price');
      mask|=bit;
    }
    const row=[anchor,name,offers];
    rows.push(row);
    anchors.set(anchor,row);
    keys+=anchor+mask.toString(32);
    prices+=offers.length;
    if(mask)priced++;
  }
  assert.equal(rows.length,(html.match(/<li id="m-/g)||[]).length,'Unparsed menu');
  const digest=offerDigest(rows);
  if(expected)assert.equal(digest,expected.digest,'Menu offers differ from source');
  // Compare catalog identities, not reviewed display districts on the public page.
  const proof={store:expected?.store??storeIdentity(html),keys,digest,prices};
  let additive=false;
  if(previous?.store===proof.store&&prices>previous.prices){
    const retained=[];
    for(let i=0;i<previous.keys.length;i+=15){
      const row=anchors.get(previous.keys.slice(i,i+14));
      if(!row)break;
      const mask=parseInt(previous.keys[i+14],32);
      retained.push([row[0],row[1],row[2].filter(o=>mask&maskOf(o))]);
    }
    additive=offerDigest(retained)===previous.digest;
  }
  return {proof,additive,priced,prices,items:rows.length};
}
// Only recover previously published URLs with a verified equivalent in this build.
// No guessed fallback to the home page, alias chains, or retired fee entries.
export function comparisonMoves(generated,prior,preview){
  const known=new Set(['local-d3158a703c48','local-87edfc4bfa40','local-6c00c9eb220f',
    'local-d051e9a12ea2','dish-2e8290229135','dish-221fa0c2f722']);
  const result=new Map();
  for(const [from,to] of generated.moves||[]){
    if(!to||generated.comparison.has(from))continue;
    assert(/^(local|dish)-[a-f0-9]{12}$/.test(from)&&/^(local|dish)-[a-f0-9]{12}(#g-[a-f0-9]{12})?$/.test(to));
    if(!known.has(from)&&!prior?.comparison?.['compare/'+from+'/']&&!prior?.moves?.[from])continue;
    const [slug,anchor]=to.split('#');
    const target=generated.comparison.get(slug);
    if(!target||(anchor&&!target.includes('id="'+anchor+'"')))continue;
    const path='/compare/'+slug+'/';
    const link=path+(anchor?'#'+anchor:'');
    const html='<!doctype html><html lang="ko"><head><meta charset="utf-8">'+
      '<meta name="viewport" content="width=device-width,initial-scale=1">'+
      (preview?'<meta name="robots" content="noindex,follow">':'')+
      '<link rel="canonical" href="https://daedongmap.com'+path+'">'+
      '<meta http-equiv="refresh" content="0;url='+link+'">'+
      '<title>가격 비교 주소 변경 | 여수맛지도</title></head><body><a href="'+link+'">현재 메뉴 가격 보기</a></body></html>';
    result.set(from,{to,html});
  }
  return result;
}

export function summarize(root,prior,today,commit,preview,generated,additions=new Set()) {
  const read=f=>fs.readFileSync(path.join(root,f),'utf8');
  const write=(f,s)=>fs.writeFileSync(path.join(root,f),s);
  const ids=fs.readdirSync(path.join(root,'menus')).filter(id=>/^[0-9a-f]{16}$/.test(id)).sort();
  const pages={},offerProofs={},counts={stores:ids.length,items:0,priced:0,prices:0};
  for(const id of ['index',...ids]){
    const f=id==='index'?'menus/index.html':'menus/'+id+'/index.html';
    const html=read(f);
    if(id!=='index'){
      assert(time.test(html));
      if(generated)assert(generated.expectedOffers[id],'Missing projected offers for '+id);
      const offers=checkOffers(html,generated?.expectedOffers[id],prior?.offerProofs?.[id]);
      offerProofs[id]=offers.proof;
      if(offers.additive)additions.add(id);
      counts.items+=offers.items;
      counts.priced+=offers.priced;
      counts.prices+=offers.prices;
    }
    const entry=fingerprint(html,prior?.pages?.[id],today);
    const stable=html.replace(time,(_,prefix)=>prefix+entry.date);
    if(stable!==html)write(f,stable);
    pages[id]=entry;
  }
  if(prior) verifyRange(prior.counts,counts,generated?.stats);
  if(!preview)write('sitemap.xml',sitemap(read('sitemap.xml'),pages));
  const result={format:1,commit,counts,pages,offerProofs};
  if(generated){
    const {sources,comparison}=generated;
    assert.deepEqual(Object.keys(sources).sort(),ids);
    assert(comparison.size>=10&&comparison.has('')&&comparison.has('chicken')&&comparison.has('under-10000'));
    result.sources=sources;
    result.comparison={};
    const locations=[];
    for(const [from,{to,html}] of comparisonMoves(generated,prior,preview)){
      const folder='compare/'+from+'/';
      fs.mkdirSync(path.join(root,folder),{recursive:true});
      write(folder+'index.html',html);
      (result.moves??={})[from]={to,hash:sha(html)};
    }
    for(const [slug,html] of comparison){
      assert(/^[a-z0-9-]*$/.test(slug));
      const relative='compare/'+(slug?slug+'/':'');
      const hash=sha(html),old=prior?.comparison?.[relative];
      const date=old?.hash===hash&&validDate(old.date)&&old.date<=today?old.date:today;
      result.comparison[relative]={hash,date};
      fs.mkdirSync(path.join(root,relative),{recursive:true});
      write(relative+'index.html',html);
      locations.push('  <url><loc>https://daedongmap.com/'+relative+'</loc><lastmod>'+date+'</lastmod></url>');
    }
    if(!preview){
      const xml=read('sitemap.xml').replace(/^ *<url><loc>https:\/\/daedongmap\.com\/compare\/[^<]*<\/loc>.*<\/url>\r?\n/gm,'');
      assert(xml.includes('</urlset>'));
      write('sitemap.xml',xml.replace('</urlset>',locations.join('\n')+'\n</urlset>'));
    }
  }
  result.sitemap=sha(read('sitemap.xml'));
  result.revision=sha(JSON.stringify(result));
  return result;
}

// Only the exact 2026-12-19 price backfill may exceed the ordinary size limit.
// Verify all menu source fingerprints, including stores outside the approved delta.
const reviewedPriceBackfill = {
  "preview": {
    "delta": "97058f7985e1f93e60890f8470290f1820fd29962007a2c4a552aa572ea7f059",
    "before": "e0d74e33c292533bc65c6e6caeead5a80f10d092fcee0172160e82037c7f7543",
    "after": "e5dbd1ea923a853a5421501d3386f383acecb9a3fa99a6bd261ab1322aa9f485"
  },
  "live": {
    "delta": "bd73afbd22079777ffaad99604f52ad0a963bf0d66ec51905cbd0d3dd67788da",
    "before": "79c012d69e779bd0bb98b86e546e448d15c029a7804a3b4eb0216368670e6cd5",
    "after": "6294a0724a0097a0b9ef2818c389c3057e639bfa888e15f7afd7e29ff6eb19f4"
  }
};
export function verifyMenuBatch(mode,initial,next,additions=new Set()) {
  const ids=Object.keys(next.pages).filter(k=>k!=='index');
  const prior=id=>initial.sources?.[id]??initial.pages[id]?.hash;
  const changed=ids.filter(id=>prior(id)!==next.sources[id]);
  const removed=Object.keys(initial.pages).filter(id=>!next.pages[id]);
  assert(removed.length<=25,'Unexpected batch size');
  const ordinary=changed.filter(id=>!additions.has(id));
  if(ordinary.length>300) {
    const approved=reviewedPriceBackfill[mode];
    assert(approved&&changed.length===411&&removed.length===0,'Unexpected batch size');
    const beforeIds=Object.keys(initial.pages).filter(k=>k!=='index').sort();
    const ordered=[...ids].sort();
    assert.deepEqual(beforeIds,ordered,'Unexpected store roster');
    const digest=rows=>sha(JSON.stringify(rows));
    assert.equal(digest(ordered.map(id=>[id,prior(id)])),approved.before,'Unexpected previous menu sources');
    assert.equal(digest(ordered.map(id=>[id,next.sources[id]])),approved.after,'Unexpected new menu sources');
    assert.equal(digest([...changed].sort().map(id=>[id,prior(id),next.sources[id]])),approved.delta,'Unreviewed changes');
    assert.equal(next.counts.items,initial.counts.items);
    assert.equal(next.counts.stores,initial.counts.stores);
    assert.equal(next.counts.priced-initial.counts.priced,4871);
    assert.equal(next.counts.prices-initial.counts.prices,5499);
  }
  return {ids,changed,removed,priceAdditions:changed.length-ordinary.length};
}

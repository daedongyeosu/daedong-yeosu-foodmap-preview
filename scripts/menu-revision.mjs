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

export function verifyRange(old,next) {
  for(const key of ['stores','items','priced','prices']){
    assert(Number.isSafeInteger(next[key])&&next[key]>0);
    assert(next[key]>=old[key]*0.97&&next[key]<=old[key]*1.1,'Unexpected change in '+key);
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
export function summarize(root,prior,today,commit,preview,generated) {
  const read=f=>fs.readFileSync(path.join(root,f),'utf8');
  const write=(f,s)=>fs.writeFileSync(path.join(root,f),s);
  const ids=fs.readdirSync(path.join(root,'menus')).filter(id=>/^[0-9a-f]{16}$/.test(id)).sort();
  const pages={},counts={stores:ids.length,items:0,priced:0,prices:0};
  for(const id of ['index',...ids]){
    const f=id==='index'?'menus/index.html':'menus/'+id+'/index.html';
    const html=read(f);
    if(id!=='index'){
      assert(time.test(html));
      counts.items+=(html.match(/<li id="m-/g)||[]).length;
      const offers=countOffers(html);
      counts.priced+=offers.priced;
      counts.prices+=offers.prices;
    }
    const entry=fingerprint(html,prior?.pages?.[id],today);
    const stable=html.replace(time,(_,prefix)=>prefix+entry.date);
    if(stable!==html)write(f,stable);
    pages[id]=entry;
  }
  if(prior) verifyRange(prior.counts,counts);
  if(!preview)write('sitemap.xml',sitemap(read('sitemap.xml'),pages));
  const result={format:1,commit,counts,pages};
  if(generated){
    const {sources,comparison}=generated;
    assert.deepEqual(Object.keys(sources).sort(),ids);
    assert(comparison.size>=10&&comparison.has('')&&comparison.has('chicken')&&comparison.has('under-10000'));
    result.sources=sources;
    result.comparison={};
    const locations=[];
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
export function verifyMenuBatch(mode,initial,next) {
  const ids=Object.keys(next.pages).filter(k=>k!=='index');
  const prior=id=>initial.sources?.[id]??initial.pages[id]?.hash;
  const changed=ids.filter(id=>prior(id)!==next.sources[id]);
  const removed=Object.keys(initial.pages).filter(id=>!next.pages[id]);
  assert(removed.length<=25,'Unexpected batch size');
  if(changed.length>300) {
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
  return {ids,changed,removed};
}

import fs from 'node:fs';
import assert from 'node:assert/strict';
import {renderMenu} from './scripts/build-search-menus.mjs';

const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const preview=read('CNAME').trim()==='preview.daedongmap.com';
const index=read('menus/index.html');
const ids=[...index.matchAll(/href="\/menus\/([a-f0-9]{16})\/"/g)].map(m=>m[1]);
const disk=fs.readdirSync(new URL('./menus/',import.meta.url),{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name);
assert(ids.length>2000);
assert.equal(new Set(ids).size,ids.length);
assert.deepEqual([...ids].sort(),disk.sort());
const forbidden=new Set([...read('data-api.js').split('const CUSTOMER_HIDDEN_STORE_IDS = new Set([')[1].split(']);')[0].matchAll(/'([0-9a-f]{16})'/g)].map(m=>m[1]));
const map=read('sitemap.xml');
const locs=new Set([...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
const base='https://daedongmap.com/menus/';
assert.equal(locs.has(base),!preview);
assert.equal([...locs].filter(l=>l.startsWith(base)).length,preview?0:ids.length+1);
const flags=preview?'noindex,follow':'index,follow,max-snippet:-1';
assert(index.includes('name="robots" content="'+flags+'"'));
let menus=0,prices=0,priced=0;
for(const id of ids){
  assert(!forbidden.has(id),id);
  const url=base+id+'/';
  const s=read('menus/'+id+'/index.html');
  assert.equal(locs.has(url),!preview);
  assert(s.includes('name="robots" content="'+flags+'"')&&s.includes('rel="canonical" href="'+url+'"'));
  assert(s.includes('href="/?store='+id+'"'));
  const info=JSON.parse(s.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
  assert.equal(info.url,url);
  assert.equal(info['@type'],'Restaurant');
  assert(info.name.trim());
  const anchorsInPage=new Set([...s.matchAll(/<li id="(m-[a-f0-9]{14})">/g)].map(m=>m[1]));
  // Accept only the verified homepage item of a generated menu breadcrumb.
  // Older checked-in HTML can lack a trail. Retain the URL guard everywhere else.
  const trail=info.mainEntityOfPage?.breadcrumb?.itemListElement;
  if(trail)assert.deepEqual(trail.map(row=>row.item),['https://daedongmap.com/',base,url]);
  const guarded=trail?s.replace('"item":"https://daedongmap.com/"','"item":"/"'):s;
  // MenuItem IDs use the canonical store URL and the same validated hash as the visible row.
  // Strip only this exact ID after checking it, since hexadecimal hashes can contain long digit sequences.
  for(const item of info.hasMenu?.hasMenuItem||[]){
    if(item['@id']!==undefined)assert.equal(item['@id'],url+item.url);
  }
  const checked=guarded.replace(/"@id":"(https:\/\/daedongmap\.com\/menus\/[0-9a-f]{16}\/)#(m-[a-f0-9]{14})"/g,(_,page,anchor)=>{
    assert.equal(page,url);
    assert(anchorsInPage.has(anchor));
    return '';
  }).replace(/"url":"#(m-[a-f0-9]{14})"/g,(_,anchor)=>{
    assert(anchorsInPage.has(anchor));
    return '';
  });
  assert.doesNotMatch(checked.replace(/id="m-[a-f0-9]{14}"|[0-9a-f]{16}/g,""),/https?:\/\/(?!daedongmap\.com\/menus\/|schema\.org")|<script src|<iframe|tel:|한집배달|알뜰배달|와우\s*회원|(?:^|\D)01[016789][- ]?\d{3,4}[- ]?\d{4}(?!\d)/iu);
  const anchors=new Set();
  for(const [,anchor,menu,pricesText] of s.matchAll(/<li id="m-([a-f0-9]{14})"><b>([^<]+)<\/b> ?<span>([^<]+)<\/span><\/li>/g)){
    assert(!anchors.has(anchor)&&menu.trim());
    anchors.add(anchor);
    if(pricesText==='가격은 주문앱에서 확인')continue;
    priced++;
    const seen=new Set();
    for(const label of pricesText.split(' · ')){
      assert.match(label,/^(먹깨비|땡겨요|배민|쿠팡이츠|요기요) [1-9]\d{0,2}(?:,\d{3})*(?:~[1-9]\d{0,2}(?:,\d{3})*)?원$/);
      const key=label.split(' ')[0];
      assert(!seen.has(key));seen.add(key);
      prices++;
    }
  }
  assert.equal(anchors.size,(s.match(/<li /g)||[]).length);
  if(anchors.size)assert.equal(info.hasMenu.url,url+'#menu');
  else assert(s.includes('아직 등록된 메뉴가 없습니다.'));
  menus+=anchors.size;
}
const unsafe={id:'0123456789abcdef',name:'<script>alert(1)</script>',district:'A&B',category:'치킨',phone:'010-1234-5678'};
const sample=renderMenu(unsafe,[{anchor:'0123456789abcd',name:'<test>',offers:[]}],'2026-12-18');
assert(!sample.includes('<script>')&&!sample.includes('010-1234')&&!sample.includes('0원'));
assert(sample.includes('&lt;test&gt;')&&sample.includes('가격은 주문앱에서 확인'));
assert(menus>100000&&priced>100000&&prices>150000);
console.log({stores:ids.length,menus,priced,prices});

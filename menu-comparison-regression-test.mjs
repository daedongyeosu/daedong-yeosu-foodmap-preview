import assert from 'node:assert/strict';
import fs from 'node:fs';
import {renderMenu} from './scripts/build-search-menus.mjs';
import {area,comparisons,food,price} from './scripts/compare-search.mjs';

const store={id:'0123456789abcdef',district:'학동',name:'한식 <가게>',category:'한식'};
const offers=[{label:'배민',amount:'12,000원'},{label:'땡겨요',amount:'9,900원',checked:'2026. 12. 1.'}];
const item={name:'김치찌개',anchor:'11223344556677',offers};
const html=renderMenu(store,[item,{name:'미등록',anchor:'11223344556678',offers:[]}],'2026-12-18');
const menu=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]).hasMenu;
assert.equal(menu.hasMenuItem[0].offers[1].price,9900);
assert.equal(menu.hasMenuItem[0].offers[1].priceCurrency,'KRW');
assert.equal(menu.hasMenuItem[1].offers,undefined);
assert(!html.includes('<가게>'));
assert.equal(price('12,000~15,000원').maxPrice,15000);
assert.throws(()=>price('0원'));
assert.equal(area('웅천'),'웅천동');
assert.equal(area('상가동'),'');
assert.equal(area('여서/ 문수'),'여서·문수권');
assert.equal(food('후라이드 치킨'),'치킨');
assert.equal(food('치킨무'),'');
assert.equal(food('짜장면 곱빼기 + 탕수육'),'');
const shops=[0,1,2].map(i=>({store:{...store,id:String(i).padStart(16,'0')},items:[item]}));
const pages=comparisons(shops,true);
const all=[...pages.values()].join('');
assert(all.includes('학동')&&all.includes('1만 원 이하')&&all.includes('9,900원'));
assert(!all.includes('12,000원부터')&&!all.includes('<가게>'));
assert([...pages.values()].every(s=>s.includes('noindex,follow')));
assert(![...comparisons(shops,false).values()].join('').includes('noindex'));
console.log('PASS comparison groups, budget, safety, offer ranges, missing prices and robots');

if(process.argv.includes('--published')){
  const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
  const ld=s=>JSON.parse(s.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
  const preview=read('CNAME').trim()==='preview.daedongmap.com';
  const xml=read('sitemap.xml');
  const source=new Map();
  let count=0,priced=0;
  for(const [,id] of read('menus/index.html').matchAll(/href="\/menus\/([a-f0-9]{16})\/"/g)){
    const s=read('menus/'+id+'/index.html');
    const data=ld(s);
    const items=data.hasMenu?.hasMenuItem||[];
    const rows=[...s.matchAll(/<li id="(m-[a-f0-9]+)"><b>([^<]+)<\/b> ?<span>([^<]*)<\/span>/g)];
    assert.equal(items.length,rows.length);
    for(const [i,r] of rows.entries()){
      const item=items[i];
      assert.equal(item.url,'#'+r[1]);
      assert.equal(item['@type'],'MenuItem');
      const values=r[3].endsWith('원')?r[3].split(' · '):[];
      assert.equal(values.length,item.offers?.length||0);
      const exact=[];
      for(const [k,v] of values.entries()){
        const [app,text]=v.split(' ');
        const offer=item.offers[k];
        assert.equal(offer.name,app);
        assert.equal(offer.priceCurrency,'KRW');
        const {price:p,minPrice,maxPrice}=price(text);
        if(p){assert.equal(offer.price,p);exact.push(p)}
        else{
          assert.equal(offer.priceSpecification.minPrice,minPrice);
          assert.equal(offer.priceSpecification.maxPrice,maxPrice);
          assert(!('price' in offer));
        }
        priced++;
      }
      source.set(data.url+item.url,exact);
      count++;
    }
  }
  const home=ld(read('compare/index.html'));
  assert(home.numberOfItems>=10);
  for(const url of [home.url,...home.itemListElement.map(x=>x.url)]){
    assert.equal(xml.includes('<loc>'+url+'</loc>'),!preview);
    const s=read(new URL(url).pathname.slice(1)+'index.html');
    assert(s.includes('name="robots" content="'+(preview?'noindex,follow':'index,follow,max-snippet:-1')+'"'));
    const data=ld(s);
    assert.equal(data.url,url);
    if(url===home.url)continue;
    const rows=[...s.matchAll(/<b><a href="([^"]+)">[^<]+<\/a><\/b> ?<strong>([\d,]+)원부터/g)];
    assert(rows.length>1&&rows.length===data.numberOfItems);
    for(const [i,[,link,amount]] of rows.entries()){
      const value=Number(amount.replaceAll(',',''));
      const full='https://daedongmap.com'+link;
      assert.equal(data.itemListElement[i].url,full);
      assert.equal(Math.min(...source.get(full)),value);
      if(url.endsWith('/under-10000/'))assert(value<=10000);
      if(url.endsWith('/10000-20000/'))assert(value>10000&&value<=20000);
      if(url.endsWith('/over-20000/'))assert(value>20000);
    }
  }
  console.log('PASS published data',{count,priced,comparisonPages:home.numberOfItems+1});
}

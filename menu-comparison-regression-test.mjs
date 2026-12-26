import assert from 'node:assert/strict';
import fs from 'node:fs';
import {renderMenu,saveStoreIndex,build} from './scripts/build-search-menus.mjs';
import {mock as fsMock} from 'node:test';
import path from 'node:path';
import os from 'node:os';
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
for(const district of ['돌산읍','소라면','율촌면','화양면','남면','화정면','삼산면','학용동','묘도동'])assert.equal(area(district),district);
assert.equal(area('여서/ 문수'),'여서·문수권');
assert.equal(food('후라이드 치킨'),'치킨');
assert.equal(food('치킨무'),'');
assert.equal(food('짜장면 곱빼기 + 탕수육'),'');
const shops=[0,1,2].map(i=>({store:{...store,id:String(i).padStart(16,'0')},items:[item]}));
const pages=comparisons(shops,true);
const policy=fs.readFileSync(new URL('./privacy/index.html',import.meta.url),'utf8');
for(const text of ['Google AdSense','쿠키','웹 비콘','myadcenter.google.com','policies.google.com/technologies/partner-sites','optout.aboutads.info']) assert(policy.includes(text),text);
for(const doc of [html,...pages.values(),policy]){
  if(doc!==policy) assert.equal(doc.split('<a href="/privacy/">개인정보처리방침</a>').length,2);
  assert(!/adsbygoogle|pagead2\.googlesyndication|data-ad-client|ca-pub-\d+/.test(doc));
}
assert(!renderMenu(store,[item],'2026-12-18',false,true).includes('/privacy/'));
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
  const source=new Map(),originals=new Map();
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
      originals.set(data.url+item.url,[r[2],values]);
      count++;
    }
  }
  const home=ld(read('compare/index.html'));
  assert(home.numberOfItems>=10);
  const urls=new Set([home.url,...home.itemListElement.map(x=>x.url)]);
  const sitemap=new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]));
  for(const url of urls){
    assert.equal(sitemap.has(url),!preview);
    const s=read(new URL(url).pathname.slice(1)+'index.html');
    assert(s.includes('name="robots" content="'+(preview?'noindex,follow':'index,follow,max-snippet:-1')+'"'));
    const data=ld(s);
    assert.equal(data.url,url);
    if(url===home.url)continue;
    if(/\/compare\/travel(?:-[a-z]+)?\/$/.test(url)){
      assert(data.numberOfItems>0&&data.numberOfItems===data.itemListElement.length);
      for(const entry of data.itemListElement){
        const target=new URL(entry.url);
        assert(s.includes('href="'+target.pathname+target.hash+'"'));
        if(source.has(entry.url))continue;
        assert.match(target.pathname,/^\/compare\/(?:area-[0-9a-f]{12}|travel-[a-z]+)\/$/);
        if(target.hash)assert(read(target.pathname.slice(1)+'index.html').includes('id="'+target.hash.slice(1)+'"'));
        urls.add(entry.url.split('#')[0]);
      }
      continue;
    }
    if(!url.includes('/compare/list-'))assert(s.includes('<section class="price-qa"><h2>')&&s.includes('?</h2>'),url);
    if(url.includes('/compare/area-')){
      assert(data.numberOfItems>0&&data.numberOfItems===data.itemListElement.length);
      for(const entry of data.itemListElement){
        if(source.has(entry.url)||/^https:\/\/daedongmap\.com\/menus\/[a-f0-9]{16}\/$/.test(entry.url)&&sitemap.has(entry.url)===!preview&&indexHasStore(entry.url))continue;
        assert.match(entry.url,/^https:\/\/daedongmap\.com\/compare\/local-[a-f0-9]{12}\/$/);
        assert(s.includes('href="'+new URL(entry.url).pathname+'"'));
        urls.add(entry.url);
      }
      continue;
    }
    if(url.includes('/compare/list-')){
      assert(data.numberOfItems>0&&data.itemListElement.every(x=>x.url.includes('/compare/dish-')));
      for(const entry of data.itemListElement)urls.add(entry.url);
      continue;
    }
    if(s.includes('<ul class="source-prices">')){
      assert.match(url,/\/compare\/dish-(?:1602878a4c1a|0e219ddeb916)\/$/);
      const rows=[...s.matchAll(/<li><b><a href="([^"]+)">([^<]+)<\/a><\/b> <span>([^<]*)<\/span><\/li>/g)];
      assert(rows.length>1&&rows.length===data.numberOfItems);
      for(const [i,[,link,name,prices]] of rows.entries()){
        const full='https://daedongmap.com'+link;
        assert.equal(data.itemListElement[i].url,full);
        const [original,values]=originals.get(full);
        assert(name.endsWith(' · '+original)&&values.length>0);
        assert.deepEqual(prices.replace(/ \(\d{4}-\d{2}-\d{2} 확인\)/g,'').split(' · '),values);
      }
      continue;
    }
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
  // Non-canonical legacy paths must resolve in one step to a real, indexed page.
  for(const dir of fs.readdirSync(new URL('compare/',import.meta.url),{withFileTypes:true})){
    if(!dir.isDirectory())continue;
    const base='https://daedongmap.com/compare/'+dir.name+'/';
    if(urls.has(base))continue;
    assert.match(dir.name,/^(?:dish|local)-[a-f0-9]{12}$/);
    assert(!sitemap.has(base));
    const page=read('compare/'+dir.name+'/index.html');
    const dest=page.match(/<meta http-equiv="refresh" content="0;url=(\/compare\/(?:dish|local)-[a-f0-9]{12}\/)(#g-[a-f0-9]{12})?">/);
    assert(dest,base);
    const canonical='https://daedongmap.com'+dest[1];
    assert(urls.has(canonical)&&page.includes('rel="canonical" href="'+canonical+'"'));
    assert.equal(page.includes('noindex,follow'),preview);
    if(dest[2])assert(read(dest[1].slice(1)+'index.html').includes('id="'+dest[2].slice(1)+'"'));
  }
  const localIndex=JSON.parse(read('menus/compare-local.json'));
  function indexHasStore(url){return read('menus/index.html').includes('href="'+new URL(url).pathname+'"')}
  assert.deepEqual(new Set(localIndex.map(([,p])=>'https://daedongmap.com'+p)),new Set([...urls].filter(u=>u.includes('/compare/local-'))));
  assert(localIndex.every(([name,,n])=>name.length>2&&n>=2));
  console.log('PASS published data',{count,priced,comparisonPages:urls.size});
}
const exactShops=shops.map(({store},i)=>({store:{...store,name:'상호 '+i+'점'},items:[
  {...item,name:i===2?'황금올리브 치킨':'황금올리브치킨™',anchor:'aa112233445566',offers:[{label:'먹깨비',amount:'25,000원'},{label:'땡겨요',amount:'23,000원',checked:'2026. 12. 1.'}]},
  {...item,name:'후라이드치킨',anchor:'aa112233445567',offers:[{label:'배민',amount:'18,000원'}]},
  {...item,name:'황금올리브치킨 핫크리스피',anchor:'aa112233445568'},
  {...item,name:'양념치킨',anchor:'aa112233445569',offers:[{label:'배민',amount:'12,000~14,000원'}]}
]}));
const linked=new Map();
const expanded=comparisons(exactShops,false,linked);
const exactPage=[...expanded].find(([slug,s])=>slug.startsWith('dish-')&&s.includes('황금올리브치킨'));
assert(exactPage,'Exact dish comparison missing for a non-cheapest menu');
assert(!exactPage[1].includes('핫크리스피')&&!exactPage[1].includes('후라이드치킨'));
assert(exactPage[1].includes('땡겨요 23,000원')&&exactPage[1].includes('먹깨비 25,000원'));
assert(![...expanded.keys()].some(k=>k.startsWith('dish-')&&expanded.get(k).includes('양념치킨')));
const localPage=[...expanded].find(([slug,s])=>slug.startsWith('local-')&&s.includes('학동 치킨'));
assert(localPage&&localPage[1].includes('18,000원')&&!localPage[1].includes('황금올리브치킨'));
assert(![...comparisons(exactShops.slice(0,1),true)].some(([k])=>k.startsWith('dish-')||k.startsWith('local-')));
const first=exactShops[0],links=linked.get(first.store.id);
const page=renderMenu(first.store,first.items,'2026-12-19',false,false,links);
assert(page.includes('href="/compare/'+exactPage[0]+'/"'));
assert(page.includes('href="/compare/'+localPage[0]+'/"'));
assert(page.match(/<title>([^<]+)<\/title>/)[1].includes('상호 0점 황금올리브치킨'));
assert(page.includes('상호 0점 황금올리브치킨™')&&page.includes('땡겨요 23,000원 (2026-12-01 확인)'));
assert(!page.includes('먹깨비 25,000원 (2026-12-01 확인)'));
console.log('PASS exact dish, district, branch context, price dates and menu links');
for(const name of ['한마리통닭','1마리 통닭','바싹옛날통닭','찹쌀통닭(전기구이)','가마솥치킨'])assert.equal(food(name),'치킨',name);
for(const name of ['반마리통닭','바싹옛날통닭+떡볶이','치킨텐더','후라이드윙(3조각)','찹쌀통닭 세트'])assert.equal(food(name),'',name);
const birds=exactShops.map(({store,items},i)=>({store,items:[...items,
 {...item,anchor:'aa11223344556b',name:i?'바싹옛날통닭':'한마리통닭',offers:[
   {label:'배민',amount:i?'12,000~23,000원':'12,000원'},{label:'쿠팡이츠',amount:i?'12,000원':'11,500원'}
 ]}
]}));
const town=[...comparisons(birds,true)].find(([slug])=>slug.startsWith('local-'))[1];
assert(town.indexOf('한마리통닭')<town.indexOf('바싹옛날통닭')&&town.includes('쿠팡이츠 11,500원'));
assert(town.includes('배민 12,000~23,000원')&&!town.includes('18,000원'));

// All catalog entries, not only legacy food topics. Two independent shops suffice.
const mock=(n,...names)=>({store:{...store,id:n.toString(16).padStart(16,'0'),name:'가게'+n},
  items:names.map((x,i)=>({...item,anchor:(n*100+i).toString(16).padStart(14,'0'),...(typeof x==='string'?{name:x}:x)}))});
const pair=(a,b)=>[...comparisons([mock(1,a),mock(2,b)],false)].filter(([s])=>s.startsWith('dish-'));
for(const [district,name,slug] of [['둔덕동','아메리카노','local-231417715788'],['안산동','비빔밥','local-a35211185140']]){
  const shops=[1,2].map(i=>{const s=mock(i,name);s.store.district=district;return s});
  assert(comparisons(shops,false).has(slug),'existing local URL for '+district+' '+name);
}
const cake='우유퐁당생크림케이크(시즌과일)2호(18cm)';
const [[cakePage]]=pair(cake,cake);
assert.match(cakePage,/^dish-[a-f0-9]{12}$/);
assert.doesNotMatch(cakePage,/\d{10}/);
assert.equal(pair(cake,cake)[0][0],cakePage);
for(const [a,b] of [['김치볶음밥','김치 볶음밥'],['떡볶이(1인분)','떡볶이 1 인분'],['탕수육（소）','탕수육 소'],
  ['고기 250g','고기(250 g)'],['치즈버거+콜라','치즈버거 + 콜라'],['콜라 500ml','콜라 500mL'],
  ['육개장','육개장'],['치즈피자(L)','치즈피자 L'],['돼지국밥 2인분','돼지국밥 2인분']]){
  assert.equal(pair(a,b).length,1,a+' ↔ '+b);
}
for(const [a,b] of [['떡볶이 1인분','떡볶이 2인분'],['떡볶이','떡볶이 1인분'],['탕수육(소)','탕수육(대)'],
 ['고기 250g','고기 250kg'],['콜라 1.25L','콜라 125L'],['피자 L','피자 M'],['피자 1 L','피자 1 XL'],
 ['햄버거 단품','햄버거 세트'],['햄버거','햄버거 세트'],['탕수육+짜장','탕수육+짬뽕'],['모둠 2~3인','모둠 3인'],
 ['2인 세트','2인세트'],['A세트','A세트'],['추가','추가'],['김치찌개 1 2인','김치찌개 12인'],
 [{name:'족발',category:'세트'},'족발'],[{name:'족발',description:'2인분'},{name:'족발',description:'3인분'}],
 [{name:'떡볶이',description:'300g'},'떡볶이'],[{name:'돈까스',offers:[]},'돈까스'],
 [{name:'보쌈',offers:[{label:'배민',amount:'10,000~20,000원'}]},'보쌈']]){
  assert.equal(pair(a,b).length,0,JSON.stringify([a,b]));
}
const twoShops=[...comparisons([mock(1,'떡볶이','떡볶이'),mock(2,'떡볶이')],true)];
assert(!twoShops.some(([slug])=>slug.startsWith('dish-')));
const sizes=['떡볶이','떡볶이 1인분','떡볶이 2인분','떡볶이 단품','떡볶이+주먹밥','떡볶이 대'];
const varied=comparisons([mock(1,...sizes),mock(2,...sizes)],false);
assert.equal([...varied.keys()].filter(s=>s.startsWith('dish-')).length,sizes.length);
for(const [slug,doc] of varied)if(slug.startsWith('dish-')){
  assert.equal(new Set([...doc.matchAll(/가게\d · ([^<]+)<\/a>/g)].map(m=>m[1])).size,1);
}
console.log('PASS full catalog matching, variant isolation, uncertain offers and store uniqueness');
const indexFiles=new Map();
saveStoreIndex([{store:{...store,district:'여서,문수'},items:[{...item,name:'왕족발',description:'DO-NOT-EXPORT'}]}],
  (key,value)=>indexFiles.set(key,JSON.parse(value)));
const [[,,appMenuCount,locationLabel,areaKey]]=indexFiles.get('compare-stores.json');
assert.equal(appMenuCount,1);
assert.equal(locationLabel,'여서·문수권');
assert.deepEqual(indexFiles.get('compare-area-'+areaKey+'.json')[store.id],[['왕족발',item.anchor]]);
console.log('PASS local menu search index and links');
{
  const data=[mock(1,'왕족발 (국내산 앞다리)','족발소스','왕족발+보쌈','연근들깨찜','김치볶음밥'),
    mock(2,'마늘족발','족발소스','족발 세트','연근들깨찜','김치볶음밥'),
    mock(3,'족발','연근들깨찜'),mock(4,'족발','보쌈')];
  data[0].store.district=data[1].store.district='여서동';
  data[2].store.district='여서,문수';
  data[3].store.district='여수시';
  const index=[],pages=comparisons(data,false,new Map(),[],index);
  const find=name=>index.find(r=>r[0]===name);
  const [,url,n]=find('여서동 족발');
  assert.equal(n,2);
  assert(find('여서동 연근들깨찜')&&find('여서동 김치볶음밥'));
  const local=pages.get(url.split('/')[2]);
  assert(local.includes('마늘족발')&&local.includes('왕족발'));
  assert(!/가게[34]|족발소스|족발 세트|왕족발\+보쌈/.test(local));
  assert(!find('여수시 족발')&&!find('여서·문수권 족발'));
  assert([...pages.values()].some(s=>s.includes('여서동 음식별')&&s.includes('href="'+url+'"')));
  console.log('PASS town food families, unseen dishes, regional and single-store boundaries');
}
{
  const data=['여서동','여서동','문수동','학동','국동'].map((district,i)=>{
    const row=mock(i+1,i===0?'간단족발':i===1?'왕족발 (중)':i===2?'마늘족발':i===3?'족발소스':'족발+보쌈');
    row.store.district=district;
    return row;
  });
  data[0].items[0].offers=[{label:'먹깨비',amount:'13,000원',checked:'2026. 12. 10.'}];
  const pages=comparisons(data,false);
  const city=pages.get('jokbal'),town=[...pages.values()].find(s=>s.includes('<h1>여수 여서동 족발 가격 비교'));
  assert(city?.includes('<h1>여수 족발 가격 비교')&&city.includes('여서동 족발 가격 비교'));
  assert(town.includes('href="/compare/jokbal/"')&&pages.get('').includes('href="/compare/jokbal/"'));
  assert(!/족발소스|족발\+보쌈/.test(city));
  for(const [s,n] of [[city,3],[town,2]]){
    const graph=JSON.parse(s.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(graph.numberOfItems,n);
    const item=graph.itemListElement.find(e=>e.item.name==='간단족발').item;
    assert.equal(item.offers[0].price,13000);assert.equal(item.offers[0].seller.name,'가게1');
    assert(s.includes('13,000원')&&s.includes('2026-12-10')&&s.includes('배달비'));
  }
  assert(!comparisons(data.slice(0,2),false).has('jokbal'));
  console.log('PASS city food guides, source prices, regional navigation and bundle exclusion');
}

// Exercise build() itself. Feed a synthetic catalog in memory, never touch the published tree.
{
  const dir=path.join(os.tmpdir(),'comparison-catalog-fixture');
  const shops=Array.from({length:2001},(_,i)=>({...store,id:i.toString(16).padStart(16,'0'),visible:true,aliases:[],hasMenu:false}));
  const input=new Map([
    ['initial-stores.json',JSON.stringify(shops)],
    ['public-scope.json',JSON.stringify({ids:shops.map(x=>x.id),aliasIds:[],checkedAt:'2026-12-19T00:00:00Z'})],
    ['public-store-menu-snapshot.jsonl',shops.map(({id})=>JSON.stringify({id,routes:{}})).join('\n')]
  ]);
  const read=fs.readFileSync,output=new Map();
  try{
    fsMock.method(fs,'readFileSync',(file,...args)=>typeof file==='string'&&path.dirname(file)===dir?input.get(path.basename(file)):read(file,...args));
    fsMock.method(fs,'mkdirSync',()=>{});
    fsMock.method(fs,'readdirSync',()=>[]);
    fsMock.method(fs,'writeFileSync',(file,s)=>output.set(file.split(path.sep).slice(-2).join('/'),s));
    fsMock.method(fs,'unlinkSync',()=>assert.fail('unexpected deletion in catalog test'));
    fsMock.method(fs,'rmdirSync',()=>assert.fail('unexpected removal in catalog test'));
    build(dir);
  }finally{fsMock.restoreAll()}
  assert(output.get('menus/index.html').includes('/menus/'+shops[0].id+'/'));
  assert.equal(JSON.parse(output.get('menus/compare-stores.json')).length,shops.length);
  assert.deepEqual(JSON.parse(output.get('menus/compare-list.json')),[]);
  console.log('PASS full build creates store directory and comparison indexes together');
}

// A new source snapshot must replace every previous amount, even in the
// answer, metadata and the per-app comparison. Never persist a guessed total.
{
  const dated=(amount,label='먹깨비')=>({label,amount,checked:'2026. 12. 17.'});
  const catalog=[0,1,2].map(i=>({
    store:{id:String(i+1).padStart(16,'0'),name:'예시점'+i,district:i===2?'미평동':'학동'},
    items:[{name:'물냉면',anchor:'0123456789abcd',offers:i?[dated('11,000원')]:[
      dated('9,800원'),dated('12,000원','배민'),dated('9,000~13,000원','땡겨요')]}]
  }));
  catalog[1].items.push({name:'연근들깨찜',anchor:'0123456789abce',offers:[dated('13,500원')]});
  const before=comparisons(catalog,false), row=catalog[0].items[0];
  row.offers[0]=dated('10,200원');
  const after=comparisons(catalog,false);
  for(const prefix of ['noodles','local-','dish-']){
    const key=[...before.keys()].find(k=>k.startsWith(prefix));

    assert(key);
    const a=before.get(key),b=after.get(key);
    assert(a.includes('9,800원')&&!b.includes('9,800원'));
    assert(b.includes('먹깨비 10,200원')&&b.includes('배민 12,000원')&&b.includes('땡겨요 9,000~13,000원'));
    assert(b.includes('2026-12-17 확인')&&b.includes('주문앱별 가격은 어떻게 되나요?'));
    assert(!b.includes('9,000원부터'));
    assert.equal(b,comparisons(catalog,false).get(key));
  }
  assert(!before.get('10000-20000').includes('예시점0')&&after.get('10000-20000').includes('예시점0'));
  const region=[...after].find(([k,v])=>k.startsWith('area-')&&v.includes('연근들깨찜'))[1];
  assert(region.includes('13,500원')&&region.includes('가격은 얼마인가요?'));
  const shop=renderMenu(catalog[0].store,[row],'2026-12-17',false);
  assert(shop.includes('메뉴별 배달 가격은 얼마인가요?')&&shop.includes('10,200원')&&!shop.includes('9,800원'));
  row.offers=[];
  assert(!comparisons(catalog,true).get('noodles').includes('10,200원'));
  assert(!renderMenu(catalog[0].store,[row],'2026-12-17',false).includes('10,200원'));
  console.log('PASS generated answers, snapshot changes, range and missing price, budget moves and single-store links');
}

// Region pages must reach real, matching portions, including menus outside the family list.
{
  const catalog=['여서동','여서동','학동','문수동'].map((district,i)=>{
    const s=mock(i+1,'탕수육 소','탕수육 대','비빔밥+만두',i<2?'연근들깨찜':'연근들깨찜 3인분',
      i<2?'혼밥족발(소)':'순살선택반+선택반');
    s.store.district=district;
    return s;
  });
  const local=[],pages=comparisons(catalog,false,new Map(),[],local);
  for(const name of ['탕수육(소)','탕수육(대)','비빔밥+만두']){
    const [,url,n]=local.find(([label])=>label==='여서동 '+name);
    const section=pages.get(url.split('/')[2]);
    assert.equal(n,2);
    assert(section.includes('여수 전체 같은 메뉴 비교')&&section.includes('배민')&&section.includes('땡겨요'));
    assert(!section.includes('가게3')&&!section.includes('가게4'));
    const city=pages.get(section.match(/href="\/compare\/(dish-[a-f0-9]+)\/">여수 전체/)[1]);
    assert(city.includes('여서동 '+name+' 가격 비교')&&city.includes('문수동 '+name+' 가격 비교'));
    assert(!city.includes('세부 지역 미확인'));
  }
  assert(!local.some(([s])=>s.includes('선택반')));
  const regional=[...pages.values()].find(s=>s.includes('<h1>여수 여서동 음식별'));
  const linked=regional.match(/href="\/compare\/(dish-[a-f0-9]+)\/#(g-[a-f0-9]+)">혼밥족발\(소\)/);
  assert(linked&&pages.get(linked[1]).includes('id="'+linked[2]+'"'));
  const other=mock(8,'족발');other.store.district='학동';
  const two=comparisons([catalog[0],other],false);
  assert(two.get('jokbal')?.includes('학동')&&two.get('jokbal').includes('여서동'));
  console.log('PASS precise district offerings, sizes, bundles, two-shop city coverage and shared anchors');
}

{
  const {runInNewContext}=await import('node:vm');
  const js=fs.readFileSync(new URL('./menus/compare-filter.js',import.meta.url),'utf8');
  const parser=js.slice(js.indexOf('const terms = raw.'),js.indexOf('const query = normalize(typed'));
  assert(parser.includes('const typed ='));
  for(const [raw,expected] of [
    ['여수 족발 배민 쿠팡이츠 먹깨비 땡겨요 가격 비교해줘','|족발'],
    ['여수맛지도초밥','|초밥'],['여수시 여서동 탕수육 소 가격 비교','여서동|탕수육 소'],
    ['여서동 족발가격 비교','여서동|족발'],['여수 치킨 배달앱별 가격 비교','|치킨']
  ]){
    assert.equal(runInNewContext(parser+"[place,typed].join('|')",{raw,stores:[[0,0,0,'여서동']],locations:x=>[x]}),expected);
  }
  console.log('PASS multi-word district, brand, app and price search terms');
}

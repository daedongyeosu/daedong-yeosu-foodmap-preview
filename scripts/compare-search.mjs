import {identity} from './menu-identity.mjs';
import {localFoods,eligibleLocal,isFoodFamily} from './local-food.mjs';
import assert from 'node:assert/strict';
import {landingTag} from './search-landing.mjs';
import {createHash} from 'node:crypto';

const origin='https://daedongmap.com';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const key=s=>createHash('sha256').update(s).digest('hex').slice(0,12);
// Keep generated dish URLs free of long digit sequences resembling contact numbers.
function dishKey(name){
  let id=key(name);
  for(let i=1;/\d{10}/.test(id);i++)id=key(JSON.stringify(['dish',i,name]));
  return id;
}
const local=new Map();
for(const name of '문수 고소 봉강 여서 충무 교 국 미평 봉계 소호 덕충 학 선원 신기 신월 봉산 웅천 안산 관문 화장 서교 공화 중앙 여천 연등 광무 수정 오림 종화 둔덕 우두 시전 주삼 월하 남산 상암'.split(' ')){
  local.set(name+'동',name+'동');
  if(name.length>1||name==='학')local.set(name,name+'동');
}
for(const name of ['돌산읍','소라면','율촌면','화양면','남면','화정면','삼산면','죽림','무선','시청동',
  '동문동','한려동','서강동','대교동','쌍봉동','삼일동','묘도동','월내동','중흥동','화치동','적량동',
  '신덕동','낙포동','호명동','평여동','해산동','오천동','만흥동','덕양','경호동','군자동','동산동',
  '월호동','광림동','학용동'])local.set(name,name);
local.set('교','교동');
local.set('여수학','학동');
local.set('소라','소라면');
local.set('돌산','돌산읍');
local.set('여수국동','국동');
for(const [names,label] of [[['여서/문수','여서,문수'],'여서·문수권'],[['미평/둔덕','미평,둔덕동','미평,둔덕'],'미평·둔덕권'],[['교동,중앙동'],'교동·중앙권']]){
  for(const name of names)local.set(name,label);
}
export const area=s=>local.get(String(s).replace(/\s/g,''))||'';

// Only match complete dish names. Do not rank add-ons, sauces or meal bundles as a whole dish.
const groups=[
 ['chicken','치킨',/^(?:후라이드|프라이드|양념|반반|간장|황금올리브|순살|순살양념|순살후라이드|매운양념|마늘|옛날)(?:치킨|통닭)?(?:한마리|1마리)?$/],
 ['pizza','피자',/^(?:고르곤졸라|콤비네이션|페퍼로니|치즈|불고기|포테이토|고구마|하와이안|슈퍼슈프림|베이컨포테이토)피자(?:\(?[RMLS]\)?)?$/i],
 ['jjajang','짜장면',/^[짜자]장면$/],
 ['jjambbong','짬뽕',/^(?:삼선|해물|고추)?짬뽕$/],
 ['gimbap','김밥',/^(?:야채|원조|참치|치즈|일반|고추|기본|돈까스|소고기)?김밥$/],
 ['soup','국밥',/^(?:돼지|순대|내장|모듬|모둠|소고기|콩나물|소머리)?국밥$/],
 ['rice','비빔밥',/^(?:돌솥|산채|야채|육회)?비빔밥$/],
 ['stew','찌개',/^(?:김치|순두부|부대|된장)찌개$/],
 ['cutlet','돈까스',/^(?:등심|치즈|수제|왕|안심)?돈[까가][스츠]$/],
 ['noodles','냉면',/^(?:물|비빔|회)?냉면$/],
 ['burger','햄버거',/^(?:햄|불고기|새우|치즈|치킨|더블치즈|한우불고기)버거$/],
 ['coffee','아메리카노',/^(?:아이스|핫|ice|hot)?아메리카노(?:\(?(?:아이스|핫|ice|hot)\)?)?$/i]
];
export function food(name){
  const n=name.replace(/[\s™®]/gu,'');
  if(/^(?:(?:한|1)마리통닭|바싹옛날통닭(?:\(기름에튀긴닭\))?|찹쌀통닭(?:구이)?(?:\(전기구이\)|\(전기로구운닭\))?|(?:가마솥|크리스피|반반순살)치킨)$/.test(n))return '치킨';
  if(!/치킨|통닭/.test(n)&&groups[0][2].test(n))return '';
  return groups.find(([,label,re])=>re.test(n))?.[1]||'';
}
export function price(text){
  const parts=text.replaceAll(',','').replace(/원$/,'').split('~').map(Number);
  assert(parts.length<=2&&parts.every(n=>Number.isSafeInteger(n)&&n>0)&&parts[0]<=parts.at(-1));
  return parts.length===1?{price:parts[0]}:{minPrice:parts[0],maxPrice:parts[1]};
}
export function when(checked){
  const m=checked?.match(/(\d{4})\.\s*(\d+)\.\s*(\d+)\./);
  return m?m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0'):'';
}
export function structuredItem({name,anchor,offers}){
  const result={'@type':'MenuItem',name,url:'#m-'+anchor};
  if(offers.length)result.offers=offers.map(({label,amount,checked})=>{
    const p=price(amount),date=when(checked);
    return {'@type':'Offer',name:label,priceCurrency:'KRW',...(p.price?p:{priceSpecification:{'@type':'PriceSpecification',...p,priceCurrency:'KRW'}}),
      ...(date?{description:'가격 확인 '+date}:{})};
  });
  return result;
}

export function comparisons(catalog,preview,related=new Map(),directory=[],localIndex=[]){
  // Exact menu names can be useful even when they aren't the cheapest dish in a shop.
  const sameName=new Map(),nearby=new Map(),city=new Map();
  const pages=new Map(),regions=new Map(),topics=new Map(),budget=[],mid=[],upper=[];
  const add=(map,k,row)=>{if(!map.has(k))map.set(k,[]);map.get(k).push(row)};
  const order=(a,b)=>a.low-b.low||a.store.name.localeCompare(b.store.name,'ko')||a.item.anchor.localeCompare(b.item.anchor);
  for(const {store,items} of catalog){
    const district=area(store.district),best=new Map(),placeBest=new Map();
    for(const item of items){
      const dish=food(item.name);
      if(!item.offers.length)continue;
      const variant=identity(item);
      if(!variant)continue;
      const prices=item.offers.map(o=>({...o,...price(o.amount)}));
      const low=Math.min(...prices.filter(p=>p.price).map(p=>p.price));
      // Compare a single, unambiguous amount only. Retain all ranges on the original menu.
      if(!Number.isFinite(low))continue;
      const row={store,item,district,dish,low,prices,variant};
      add(sameName,variant.match,row);
      if(district)for(const type of localFoods(item,store,dish)){
        if(area(type)||!eligibleLocal(type,low))continue;
        if(!placeBest.has(type)||order(row,placeBest.get(type))<0)placeBest.set(type,row);
      }
      // The original topic pages remain as browsing shortcuts, never eligibility gates.
      if(!dish||low<1000||(dish==='치킨'&&low<8000)||(dish==='피자'&&low<5000))continue;
      if(!best.has(dish)||order(row,best.get(dish))<0)best.set(dish,row);
    }
    for(const [type,row] of placeBest){
      add(nearby,district+' '+type,row);
      if(isFoodFamily(type))add(city,type,row);
    }
    for(const row of best.values()){
      add(topics,row.dish,row);
      if(row.dish!=='아메리카노'){
        if(row.low<=10000)budget.push(row);
        else if(row.low<=20000)mid.push(row);
        else upper.push(row);
      }
    }
  }
  // One stable destination per food across the city. Preserve the original topic URLs.
  const familiar=new Map(groups.map(([slug,label])=>[label,slug]));
  const readable=new Map([['족발','jokbal'],['보쌈','bossam'],['중국집','chinese'],['탕수육','tangsuyuk'],['떡볶이','tteokbokki']]);
  const guides=new Map(),localSlug=(kind,name)=>'local-'+(familiar.has(kind)?key(name):dishKey(name));
  for(const [kind,slug] of familiar){
    const distinct=new Map((topics.get(kind)||[]).map(r=>[r.store.id,r]));
    for(const row of city.get(kind)||[])distinct.set(row.store.id,row);
    if(distinct.size>=2)guides.set(kind,{slug,rows:[...distinct.values()]});
  }
  for(const [kind,rows] of city){
    if(familiar.has(kind)||new Set(rows.map(r=>r.district)).size<2||rows.length<3)continue;
    guides.set(kind,{slug:readable.get(kind)||'food-'+dishKey(kind),rows});
  }
  const links={region:[],topic:[],budget:[],local:[],dish:[]};
  const href=slug=>'/compare/'+(slug?slug+'/':'');
  function render(slug,title,description,body,rows=[]){
    const url=origin+href(slug),exact=slug.startsWith('dish-');
    const list={'@context':'https://schema.org','@type':'ItemList',name:title,url,numberOfItems:rows.length,
      itemListElement:rows.map((r,i)=>({'@type':'ListItem',position:i+1,name:exact?undefined:r.name,url:origin+r.url,item:r.item}))};
    const html='<!doctype html>\n<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
      '<title>'+esc(title)+' | 여수맛지도</title><meta name="description" content="'+esc(description)+'">'+
      '<meta name="robots" content="'+(preview?'noindex,follow':'index,follow,max-snippet:-1')+'">'+
      '<link rel="canonical" href="'+url+'"><link rel="stylesheet" href="/menus/menu.css">'+
      landingTag+
      (exact?'':'<meta property="og:title" content="'+esc(title)+' | 여수맛지도"><meta property="og:description" content="'+esc(description)+'">')+'</head><body>'+
      '<nav id="top"><a href="/">여수맛지도</a> / <a href="/menus/">가게 목록</a>'+(slug?' / <a href="/compare/">가격 비교</a>':'')+'</nav>'+
      '<header><p>여수맛지도 · 주문앱별 메뉴 가격</p><h1>'+esc(title)+'</h1></header><main>'+body+
      '</main><footer><p>배달비·쿠폰·추가 옵션은 제외했습니다. 주문 전 앱에서 현재 가격과 최소 주문금액을 확인하세요.</p><a href="#top">위로 ↑</a> · <a href="/privacy/">개인정보처리방침</a></footer>'+
      '<script type="application/ld+json">'+JSON.stringify(list).replaceAll('<','\\u003c')+'</script></body></html>\n';
    assert(!pages.has(slug)&&/^[a-z0-9-]*$/.test(slug));
    pages.set(slug,html);
  }
  function listing(type,slug,title,rows,groupBy,kind=''){
    const shops=new Set(rows.map(r=>r.store.id));
    const focused=type==='local'||type==='dish';
    if(shops.size<2)return;
    if(focused){
      for(const id of shops)add(related,id,{title:type==='dish'?rows[0].variant.title:title,url:href(slug)});
    }
    const sorted=rows.slice().sort(order);
    const buckets=Map.groupBy(sorted,r=>{const area=groupBy(r)||'여수시 · 세부 지역 미확인';
      if(type==='topic')return area;
      return type==='dish'?(shops.size<=12?'가격 낮은 순':area):area+' · '+r.variant.title;
    });
    const entries=[...buckets].sort(([a],[b])=>a.localeCompare(b,'ko'));
    // Prefer the named dish to small portions and specials in the answer snippet.
    // Every example still names the actual item, app and price shown in the list.
    const relevance=({item})=>{
      const name=item.name.replace(/\s/g,'');
      if(name===kind)return 0;
      if(/미니|반마리|사이드|안주|슬라이스|한조각|1인|혼술|간단|꼬리/.test(name))return 3;
      return name.endsWith(kind)||name.startsWith(kind+'(')?1:2;
    };
    const featured=kind?sorted.slice().sort((a,b)=>relevance(a)-relevance(b)||a.item.name.length-b.item.name.length||order(a,b)):sorted;
    const second=type==='topic'?featured.find(r=>r.district&&r.district!==featured[0].district&&relevance(r)<3):null;
    const examples=[featured[0],second||featured[1]].map(({store,item,low,prices,district})=>{
      const offer=prices.find(o=>o.price===low);
      return (type==='topic'&&district?district+' · ':'')+store.name+' '+item.name+' '+offer.label+' '+offer.amount+(kind&&when(offer.checked)?' ('+when(offer.checked)+' 확인)':'');
    });
    const desc=type==='dish'?shops.size+'곳 · '+examples.join(', ')+'. 배달비 별도.':kind?title+' · '+shops.size+'곳. '+examples.join(', ')+'. 배달비 별도.':title+' · 가게별 대표 메뉴와 주문앱 가격을 비교하고 메뉴판에서 확인하세요.';
    const note=type==='dish'?'<p class="note">메뉴명과 표시 조건이 일치하는 '+shops.size+'곳입니다. 미표기된 양·구성은 다를 수 있습니다. 단일 가격 기준이며 범위는 참고용입니다.</p>':'<p class="note">가게마다 음식 종류별로 비교 가능한 메뉴 중 표시 가격이 가장 낮은 한 가지를 골랐습니다. 서로 다른 상품을 포함한 목록입니다. 같은 메뉴 비교는 가게 메뉴판에서 확인하세요.</p>';
    const chips=type==='local'||entries.length<2?'':'<div class="chips">'+entries.map(([label])=>'<a href="#g-'+key(label)+'">'+esc(label)+'</a>').join('')+'</div>';
    const lead=kind?'<p class="note"><strong>'+esc(title.replace(/ 비교$/u,''))+' · '+shops.size+'곳의 배달 메뉴 중 두 가지 예시</strong></p>'+
      examples.map(s=>'<p class="note">'+esc(s)+'</p>').join(''):'';
    const items=[];
    const sections=entries.map(([label,values])=>{
      const lis=values.map(({store,item,low,prices,district})=>{
        const url='/menus/'+store.id+'/#m-'+item.anchor;
        const name=store.name+' · '+item.name;
        const entry={name,url};
        if(kind){
          const meal=structuredItem(item);
          meal.url=origin+url;
          for(const o of meal.offers)o.seller={'@type':'Restaurant',name:store.name,url:meal.url.split('#')[0]};
          entry.item=meal;
        }
        items.push(entry);
        const apps=prices.slice().sort((a,b)=>(a.price??a.minPrice)-(b.price??b.minPrice)).map(o=>esc(o.label+' '+o.amount)+(when(o.checked)?' <small>('+when(o.checked)+' 확인)</small>':'')).join('<br>');
        return '<li><small>'+esc(district||'여수시')+'</small> <b><a href="'+url+'">'+esc(name)+'</a></b> <strong>'+low.toLocaleString('ko-KR')+'원부터</strong> <span>'+apps+'</span></li>';
      }).join('\n');
      if(type==='dish'&&entries.length===1)return '<ul>'+lis+'</ul>';
      const regionLink=type==='topic'&&nearby.get(label+' '+kind)?.length>=2?
        '<a href="'+href(localSlug(kind,label+' '+kind))+'">'+esc(label+' '+kind)+' 가격 비교</a>':'';
      return '<section id="g-'+key(label)+'"><h2>'+(regionLink||esc(label))+' <small>'+values.length+(type==='topic'?'곳':'개')+'</small></h2><ul>'+lis+'</ul><a href="#top">위로 ↑</a></section>';
    }).join('');
    const cityLink=guides.has(kind)?'<a href="'+href(guides.get(kind).slug)+'">여수 '+esc(kind)+' 가격 비교</a>':'';
    const back=type==='local'?'<div class="chips">'+cityLink+'<a href="'+href('area-'+key(rows[0].district))+'">'+esc(rows[0].district)+' 다른 음식 보기</a></div>':'';
    render(slug,title,desc,back+lead+chips+(kind?'<p class="note">가게마다 가격이 한 가지로 표시된 메뉴 중 가장 저렴한 메뉴를 골랐습니다. 양과 구성이 다를 수 있고 배달비는 별도입니다. 메뉴명을 누르면 해당 가게의 메뉴판이 열립니다.</p>':note)+sections,items);
    links[type].push({name:type==='dish'?rows[0].variant.title:title,url:href(slug),count:items.length,kind});
  }
  for(const [kind,{slug,rows}] of guides)listing('topic',slug,'여수 '+kind+' 가격 비교',rows,r=>r.district,kind);
  links.topic.sort((a,b)=>a.kind.localeCompare(b.kind,'ko'));
  listing('budget','under-10000','여수 1만 원 이하 식사 메뉴',budget,r=>r.district);
  listing('budget','10000-20000','여수 1만 원 초과 2만 원 이하 식사 메뉴',mid,r=>r.district);
  listing('budget','over-20000','여수 2만 원 초과 식사 메뉴',upper,r=>r.district);
  const byName=([a],[b])=>a.localeCompare(b,'ko');
  for(const [name,rows] of [...nearby].sort(byName)){
    const district=rows[0].district,kind=name.slice(district.length+1);
    // Keep URLs already published for the original topics, including numeric hash prefixes.
    const slug=localSlug(kind,name);
    if(rows.length<2){
      const {store,item}=rows[0];
      add(regions,district,{name:kind,url:'/menus/'+store.id+'/#m-'+item.anchor,shop:store.name});
      continue;
    }
    listing('local',slug,'여수 '+name+' 가격 비교',rows,()=>name,kind);
    add(regions,district,{name:kind,url:href(slug),count:rows.length});
    localIndex.push([name,href(slug),rows.length]);
  }
  for(const [district,all] of [...regions].sort(byName)){
    const slug='area-'+key(district),title='여수 '+district+' 음식별 메뉴와 가격';
    const multi=all.filter(x=>x.count);
    const single=[...Map.groupBy(all.filter(x=>!x.count),x=>x.url.split('#')[0])].map(([path,items])=>({
      name:items.map(r=>r.name).join(' · '),url:items.length===1?items[0].url:path,shop:items[0].shop
    }));
    const guides=multi.length?'<h2>음식별 가격 비교</h2><ul class="directory">'+multi.map(r=>
      '<li><a href="'+r.url+'">'+esc(r.name)+'</a><small>'+r.count+'곳</small></li>').join('')+'</ul>':'';
    const stores=single.length?'<details'+(multi.length?'':' open')+'><summary>한 가게에서 확인된 메뉴 '+(all.length-multi.length)+'개</summary><ul class="directory">'+single.map(r=>
      '<li><a href="'+r.url+'">'+esc(r.name)+'</a><small>'+esc(r.shop)+'</small></li>').join('')+'</ul></details>':'';
    render(slug,title,district+' 가게별 메뉴와 주문앱 가격을 살펴보세요.',
      '<p class="note">음식 이름을 누르면 가게별 메뉴와 주문앱 가격을 볼 수 있습니다.</p>'+guides+stores,multi.length?multi:single.map(r=>({name:r.shop,url:r.url})));
    links.region.push({name:district,url:href(slug),count:all.length});
  }
  for(const [name,rows] of [...sameName].sort(byName)){
    // Keep distinct variants out of the comparison when their labels collide in one store.
    const unique=[...Map.groupBy(rows,r=>r.store.id).values()].filter(items=>items.length===1).flat();
    if(unique.length<2)continue;
    const title=unique[0].variant.title;
    listing('dish','dish-'+dishKey(name),'여수 '+title+' 가게별 배달앱 가격 비교',unique,r=>r.district);
  }
  // Keep the landing page small. Every exact comparison remains reachable without JS.
  const rows=links.dish.sort((a,b)=>a.name.localeCompare(b.name,'ko')||a.url.localeCompare(b.url));
  const list=values=>'<ul class="directory">'+values.map(r=>'<li><a href="'+r.url+'">'+esc(r.name)+'</a><small>'+r.count+(r.url.includes('/list-')?'개':r.url.includes('/area-')?'종':'곳')+'</small></li>').join('')+'</ul>';
  const browse=[];
  for(const r of rows)directory.push([r.name,r.url,r.count]);
  const perPage=180;
  for(let i=0;i<rows.length;i+=perPage){
    const batch=rows.slice(i,i+perPage),slug='list-'+(1+i/perPage);
    const label=batch[0].name+' ~ '+batch.at(-1).name;
    const nav='<div class="chips">'+(i?'<a href="'+href('list-'+i/perPage)+'">← 이전</a>':'')+
      '<a href="/compare/#catalog">전체 목록</a>'+(i+perPage<rows.length?'<a href="'+href('list-'+(2+i/perPage))+'">다음 →</a>':'')+'</div>';
    render(slug,'여수 메뉴 가격 비교 · '+label,'메뉴와 표시 조건별로 가게 가격을 확인하세요.',nav+list(batch)+nav,batch);
    browse.push({name:label,url:href(slug),count:batch.length});
  }
  const sections=[['region','동네별 음식 찾기'],['topic','여수 전체 음식별 가격 비교'],['budget','가격별']];
  const form='<section class="shop-finder" id="menu-finder" hidden><h2><label for="find-menu">동네와 음식으로 찾기</label></h2>'+
    '<input id="find-menu" type="search" placeholder="여서동 족발, 탕수육 소, 가게 이름" autocomplete="off">'+
    '<p id="matches" aria-live="polite"></p><div id="shop-search" hidden><h3>가게별 주문앱 가격</h3><ul class="directory"></ul><button type="button" hidden>가게 더 보기</button></div>'+
    '<div id="dish-search" hidden><h3>여러 가게의 같은 메뉴 비교</h3><ul class="directory" id="match-list"></ul><button type="button" hidden>메뉴 더 보기</button></div></section>'+
    '<script defer src="/menus/compare-filter.js?v=4"></script>';
  const body=form+'<p class="note"><a href="/menus/">전체 가게 메뉴판 보기 →</a><br>가게 두 곳 이상에서 확인한 메뉴 '+rows.length.toLocaleString('ko-KR')+'종입니다. 인분·크기·세트 등 표시 조건별로 나눴습니다.</p>'+
    '<div class="chips"><a href="#catalog">가나다순 전체 목록</a>'+sections.filter(([k])=>links[k].length).map(([k,label])=>'<a href="#'+k+'">'+label+'</a>').join('')+'</div>'+
    sections.filter(([k])=>links[k].length).map(([k,label])=>'<h2 id="'+k+'">'+label+'</h2>'+list(links[k])).join('')+
    '<h2 id="catalog">가나다순 전체 목록</h2>'+list(browse);
  render('','여수 메뉴 가격 비교','가게별 주문앱 가격을 확인하거나 여러 가게의 같은 메뉴를 비교하세요.',body,[...sections.flatMap(([k])=>links[k]),...browse]);
  return pages;
}

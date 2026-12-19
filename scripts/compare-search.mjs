import assert from 'node:assert/strict';
import {landingTag} from './search-landing.mjs';
import {createHash} from 'node:crypto';

const origin='https://daedongmap.com';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const key=s=>createHash('sha256').update(s).digest('hex').slice(0,12);
const local=new Map();
for(const name of '문수 고소 봉강 여서 충무 교 국 미평 봉계 소호 덕충 학 선원 신기 신월 봉산 웅천 안산 관문 화장 서교 공화 중앙 여천 연등 광무 수정 오림 종화 둔덕 우두 시전 주삼 월하 남산 상암'.split(' ')){
  local.set(name+'동',name+'동');
  if(name.length>1||name==='학')local.set(name,name+'동');
}
for(const name of ['돌산읍','소라면','율촌면','화양면','화정면','죽림','무선'])local.set(name,name);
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

export function comparisons(catalog,preview,related=new Map()){
  // Exact menu names can be useful even when they aren't the cheapest dish in a shop.
  const sameName=new Map(),nearby=new Map();
  const pages=new Map(),regions=new Map(),topics=new Map(),budget=[],mid=[],upper=[];
  const add=(map,k,row)=>{if(!map.has(k))map.set(k,[]);map.get(k).push(row)};
  const order=(a,b)=>a.low-b.low||a.store.name.localeCompare(b.store.name,'ko')||a.item.anchor.localeCompare(b.item.anchor);
  for(const {store,items} of catalog){
    const district=area(store.district),best=new Map();
    for(const item of items){
      const dish=food(item.name);
      if(!dish||!item.offers.length)continue;
      const prices=item.offers.map(o=>({...o,...price(o.amount)}));
      const low=Math.min(...prices.map(p=>p.price??p.minPrice));
      // Compare a single, unambiguous amount only. Retain all ranges on the original menu.
      if(!prices.some(o=>o.price===low)||low<1000||(dish==='치킨'&&low<8000)||(dish==='피자'&&low<5000))continue;
      const row={store,item,district,dish,low,prices};
      const label=item.name.replace(/[\s™®]/gu,'');
      add(sameName,label,row);
      if(!best.has(dish)||order(row,best.get(dish))<0)best.set(dish,row);
    }
    for(const row of best.values()){
      if(district){
        add(regions,district,row);
        add(nearby,district+' '+row.dish,row);
      }
      add(topics,row.dish,row);
      if(row.dish!=='아메리카노'){
        if(row.low<=10000)budget.push(row);
        else if(row.low<=20000)mid.push(row);
        else upper.push(row);
      }
    }
  }
  const links={region:[],topic:[],budget:[],local:[],dish:[]};
  const href=slug=>'/compare/'+(slug?slug+'/':'');
  function render(slug,title,description,body,rows=[]){
    const url=origin+href(slug);
    const list={'@context':'https://schema.org','@type':'ItemList',name:title,url,numberOfItems:rows.length,
      itemListElement:rows.map((r,i)=>({'@type':'ListItem',position:i+1,name:r.name,url:origin+r.url}))};
    const html='<!doctype html>\n<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
      '<title>'+esc(title)+' | 여수맛지도</title><meta name="description" content="'+esc(description)+'">'+
      '<meta name="robots" content="'+(preview?'noindex,follow':'index,follow,max-snippet:-1')+'">'+
      '<link rel="canonical" href="'+url+'"><link rel="stylesheet" href="/menus/menu.css">'+
      landingTag+
      '<meta property="og:title" content="'+esc(title)+' | 여수맛지도"><meta property="og:description" content="'+esc(description)+'"></head><body>'+
      '<nav id="top"><a href="/">여수맛지도</a> / <a href="/menus/">가게 목록</a>'+(slug?' / <a href="/compare/">가격 비교</a>':'')+'</nav>'+
      '<header><p>여수맛지도 · 주문앱별 메뉴 가격</p><h1>'+esc(title)+'</h1></header><main>'+body+
      '</main><footer><p>배달비·쿠폰·추가 옵션은 제외했습니다. 주문 전 앱에서 현재 가격과 최소 주문금액을 확인하세요.</p><a href="#top">위로 ↑</a> · <a href="/privacy/">개인정보처리방침</a></footer>'+
      '<script type="application/ld+json">'+JSON.stringify(list).replaceAll('<','\\u003c')+'</script></body></html>\n';
    assert(!pages.has(slug)&&/^[a-z0-9-]*$/.test(slug));
    pages.set(slug,html);
  }
  function listing(type,slug,title,rows,groupBy){
    const shops=new Set(rows.map(r=>r.store.id));
    const focused=type==='local'||type==='dish';
    if(shops.size<(focused?3:2))return;
    if(focused){
      for(const id of shops)add(related,id,{title,url:href(slug)});
    }
    const sorted=rows.slice().sort(order);
    const buckets=Map.groupBy(sorted,r=>groupBy(r)||'여수시 · 세부 지역 미확인');
    const entries=[...buckets].sort(([a],[b])=>a.localeCompare(b,'ko'));
    const examples=sorted.slice(0,2).map(({store,item,low,prices})=>{
      const offer=prices.find(o=>o.price===low);
      return store.name+' '+item.name+' '+offer.label+' '+offer.amount;
    });
    const desc=focused?title+' · '+shops.size+'곳. '+examples.join(', ')+'. 배달비 별도.':title+' · 가게별 대표 메뉴와 주문앱 가격을 비교하고 메뉴판에서 확인하세요.';
    const note=type==='dish'?'<p class="note">같은 메뉴 이름을 쓰는 가게 '+shops.size+'곳의 앱별 표시 가격입니다. 지점별로 양과 구성, 가격 확인일이 다를 수 있습니다. 배달비는 별도입니다.</p>':'<p class="note">가게마다 음식 종류별로 비교 가능한 메뉴 중 표시 가격이 가장 낮은 한 가지를 골랐습니다. 같은 묶음 안에서 낮은 가격순입니다. 양과 구성이 다를 수 있으며 배달비는 별도입니다.</p>';
    const chips=type==='local'?'':'<div class="chips">'+entries.map(([label])=>'<a href="#g-'+key(label)+'">'+esc(label)+'</a>').join('')+'</div>';
    const items=[];
    const sections=entries.map(([label,values])=>{
      const lis=values.map(({store,item,low,prices,district})=>{
        const url='/menus/'+store.id+'/#m-'+item.anchor;
        const name=store.name+' · '+item.name;
        items.push({name,url});
        const apps=prices.sort((a,b)=>(a.price??a.minPrice)-(b.price??b.minPrice)).map(o=>esc(o.label+' '+o.amount)+(when(o.checked)?' <small>('+when(o.checked)+' 확인)</small>':'')).join('<br>');
        return '<li><small>'+esc(district||'여수시')+'</small> <b><a href="'+url+'">'+esc(name)+'</a></b> <strong>'+low.toLocaleString('ko-KR')+'원부터</strong> <span>'+apps+'</span></li>';
      }).join('\n');
      return '<section id="g-'+key(label)+'"><h2>'+esc(label)+' <small>'+values.length+'개</small></h2><ul>'+lis+'</ul><a href="#top">위로 ↑</a></section>';
    }).join('');
    render(slug,title,desc,chips+note+sections,items);
    links[type].push({name:title,url:href(slug),count:items.length});
  }
  for(const [region,rows] of [...regions].sort(([a],[b])=>a.localeCompare(b,'ko'))){
    listing('region','area-'+key(region),'여수 '+region+' 음식별 가격 비교',rows,r=>r.dish);
  }
  for(const [slug,dish] of groups)listing('topic',slug,'여수 '+dish+' 가격 비교',topics.get(dish)||[],r=>r.district);
  listing('budget','under-10000','여수 1만 원 이하 식사 메뉴',budget,r=>r.district);
  listing('budget','10000-20000','여수 1만 원 초과 2만 원 이하 식사 메뉴',mid,r=>r.district);
  listing('budget','over-20000','여수 2만 원 초과 식사 메뉴',upper,r=>r.district);
  const byName=([a],[b])=>a.localeCompare(b,'ko');
  for(const [name,rows] of [...nearby].sort(byName)){
    listing('local','local-'+key(name),'여수 '+name+' 가격 비교',rows,()=>name);
  }
  for(const [name,rows] of [...sameName].sort(byName)){
    // Keep distinct variants out of the comparison when their labels collide in one store.
    const unique=[...Map.groupBy(rows,r=>r.store.id).values()].filter(items=>items.length===1).flat();
    listing('dish','dish-'+key(name),'여수 '+name+' 가게별 배달앱 가격 비교',unique,r=>r.district);
  }
  const sections=[['dish','같은 메뉴로 비교'],['local','동네와 음식별'],['budget','가격별'],['topic','음식별'],['region','동네별']];
  const body=sections.filter(([k])=>links[k].length).map(([k,label])=>'<h2>'+label+'</h2><ul class="directory">'+links[k].map(r=>'<li><a href="'+r.url+'">'+esc(r.name)+'</a><small>'+r.count+'개</small></li>').join('')+'</ul>').join('');
  render('','여수 동네별 메뉴 가격 비교','여수 지역의 치킨, 피자, 짜장면 등 대표 메뉴를 동네와 가격에 따라 비교하세요.',body,sections.flatMap(([k])=>links[k]));
  return pages;
}

import {portionGuide} from './price-study.mjs';
import {menuFooterAd} from './menu-ad.mjs';
import {insightIndex} from './price-sample.mjs';
import {mealExamples} from './meal-examples.mjs';
import {foodPage} from './food-source.mjs';
import {travelFood} from './travel-food.mjs';
import {demandIndex} from './food-demand.mjs';
import {identity} from './menu-identity.mjs';
import {orderGuide} from './order-guide.mjs';
import {budgetAnswer,mealLabel,orderExample} from './order-evidence.mjs';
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
// Prices from one menu row only. Never subtract prices across shops, variants or dates.
export function evidence(store,item,date){
  if(!date||!item.offers.length||item.name.length>38||!identity(item)||
    /추가|선택|옵션|택일|쿠폰|할인|증정|사리|변경|토핑|소스|배달비|포장전용|행사|리뷰|이벤트|세트|콤보|[+＋]/u.test(item.name))return null;
  const offers=item.offers.map(o=>({...o,day:when(o.checked),value:price(o.amount).price})).filter(o=>{
    const age=(Date.parse(date)-Date.parse(o.day))/86400000;
    return o.value>=3000&&o.value<=150000&&age>=0&&age<=30&&new Date(o.day).toISOString().slice(0,10)===o.day;
  }).sort((a,b)=>b.day.localeCompare(a.day)||a.value-b.value);
  if(!offers.length)return null;
  const first=offers[0],last=offers.find(o=>o.day===first.day&&o.label!==first.label&&o.value>first.value&&o.value<=first.value*1.3);
  const gap=last?last.value-first.value:0;
  const quote=first.label+' '+first.amount+(gap?' · '+last.label+' '+last.amount+' · 음식값 '+gap.toLocaleString('ko-KR')+'원 절약 가능':'');
  return {item,gap,day:first.day,url:'/menus/'+store.id+'/#m-'+item.anchor,
    text:store.name+' '+item.name+' · '+quote+' ('+first.day+' 확인). 배달비·쿠폰·옵션 제외.'};
}
export function chooseEvidence(candidates){
  return candidates.filter(Boolean).sort((a,b)=>Number(!!b.gap)-Number(!!a.gap)||b.day.localeCompare(a.day))[0];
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

// Use the same projected offers as the menu. No live availability, delivery fee
// or savings claims can be inferred from prices checked on different days.
const asOf=o=>when(o.checked)?when(o.checked)+' 확인':'확인일 미상';
const lowest=row=>row.prices.find(p=>p.price===row.low);
function answerLine(row,showArea){
  const {item,store,district}=row,o=lowest(row);
  const place=showArea&&district?district+' · ':'';
  return '<p class="quote"><a href="/menus/'+store.id+'/#m-'+item.anchor+'">'+esc(place+store.name)+'</a>'+
    '<span>'+esc(mealLabel(row))+'</span><strong>'+esc(o.label+' '+o.amount)+'</strong> <small>'+esc(asOf(o))+'</small></p>';
}
function answers(type,title,kind,sorted,count,demand,portions){
  const local=type==='local',dish=type==='dish',budget=type==='budget';
  const subject=budget?title:dish?'여수 '+sorted[0].variant.title:title.replace(/ 가격 비교$/u,'');
  const q=subject+(budget?' 중 어떤 메뉴가 있나요?':' 배달 가격은 얼마인가요?');
  // Keep small portions and bundles labelled. Never use an unlike item to
  // calculate a price gap or a city-wide minimum.
  const rank=r=>{
    if(dish)return 0;
    const n=mealLabel(r).replace(/\s/g,'');
    if(/국물|공기밥|사리|소스|추가|단무지|맛보기|토핑|육수|치킨무|사이드|반찬|드레싱|곁들임/.test(n))return 5;
    if(kind==='중국집'&&/만두|꽃빵|튀김/.test(n))return 4;
    if(/미니|반마리|사이드|안주|슬라이스|한조각|1인|혼술|간단|꼬리|세트|콤보|추가|소량|곱빼기|구성|반쪽|소자|소형|스몰|맛보기|조각|소스/.test(n))return 3;
    return n===kind?0:n.startsWith(kind)||n.endsWith(kind)?1:2;
  };
  const newest=(a,b)=>(when(lowest(b).checked)||'').localeCompare(when(lowest(a).checked)||'');
  const candidates=sorted.slice().sort((a,b)=>rank(a)-rank(b)||newest(a,b));
  const first=candidates[0],picks=[first];
  if(type==='topic'){
    for(const row of candidates){
      if(picks.length===3)break;
      if(row.district&&rank(row)<3&&!picks.some(p=>p.district===row.district))picks.push(row);
    }
  }
  for(const row of candidates){
    if(picks.length===3)break;
    if(rank(row)<5&&!picks.some(p=>p.store.id===row.store.id))picks.push(row);
  }
  const examples=picks.slice(0,2).map(r=>{
    const o=lowest(r);
    return (!local&&r.district?r.district+' ':'')+r.store.name+' '+mealLabel(r)+' '+o.label+' '+o.amount+' ('+asOf(o)+')';
  });
  const desc=q+' '+count+'곳 중 '+examples.join(', ')+'. 배달비 별도.';
  const summary='확인한 '+count+'곳'+(count===picks.length?'입니다.':' 중 '+picks.length+'곳의 예시입니다.')+' 배달비 별도.';
  // For short comparisons the complete price list is already immediately below.
  const compact=(local||dish)&&count===picks.length;
  const lines=compact?'':picks.map(r=>answerLine(r,!local)).join('');
  const detail=(question,answer)=>'<details><summary>'+esc(question)+'</summary>'+answer+'</details>';
  // Only compare apps within one actual store/menu. Preserve optional ranges.
  const multi=candidates.find(r=>rank(r)<5&&new Set(r.prices.filter(o=>o.price).map(o=>o.label)).size>=2);
  const labels=[...new Set(sorted.flatMap(r=>r.prices.filter(o=>o.price).map(o=>o.label)))].sort((a,b)=>a.localeCompare(b,'ko'));
  const scope=labels.length>1?'<p>'+esc(subject)+' · '+esc(labels.join('·'))+'에서 확인한 배달 메뉴 가격입니다. 가게마다 확인된 앱이 다릅니다.</p>':'';
  const byApp=multi?multi.prices.slice().sort((a,b)=>(a.price??Infinity)-(b.price??Infinity)):[];
  const apps=multi&&!portions?detail('주문앱별 가격은 어떻게 되나요?',
    '<p>'+esc(multi.store.name+' · '+mealLabel(multi))+'</p>'+
    byApp.map(o=>'<p><strong>'+esc(o.label+' '+o.amount)+'</strong> <small>'+esc(asOf(o))+'</small></p>').join('')+
    '<p>가격 확인일과 옵션에 따라 결제 금액은 달라질 수 있습니다.</p>'):'';
  const small=kind&&candidates.find(r=>rank(r)<5&&
    /(?:^|[^\d])1\s*인(?:분|용)?(?!치|기|증)|혼밥|혼술/u.test(r.item.name)&&
    !/[~～\-]\s*\d|세트|콤보|[+＋]|[2-9]\s*인/u.test(r.item.name));
  const solo=small?detail('1인·혼밥·혼술 표시가 있는 메뉴는요?',answerLine(small,!local)):'';
  const order=dish||compact?'':detail('여수에서 주문앱 가격을 비교하고 어디서 주문하나요?',
    '<p>여수맛지도에서 가게 이름을 누르면 해당 메뉴판으로 이동합니다. 같은 지점의 앱별 가격과 확인일을 비교하고 ‘맛지도에서 가게 보기’를 눌러 주문앱을 선택하세요. 배달비와 할인은 주소에 따라 달라집니다.</p>');
  const intent=demand.priorities(local?sorted[0].district:'',kind||(dish?sorted[0].variant.title:''));
  const details=[[apps,intent.apps],[solo,intent.solo],[order,intent.delivery]]
    .sort((a,b)=>b[1]-a[1]).map(([html])=>html).join('');
  const appInfo=intent.apps>0&&labels.length&&!budget?
    '<p><strong>배달앱별 가격 확인</strong> · '+labels.map(label=>{
      const n=new Set(sorted.filter(r=>r.prices.some(o=>o.price&&o.label===label)).map(r=>r.store.id)).size;
      return esc(label)+' '+n+'곳';
    }).join(' · ')+'</p>'+(labels.length>1?'<p>같은 가게가 여러 앱에 포함될 수 있습니다.</p>':''):scope;
  const lead='<section class="price-qa"><h2>'+esc(q)+'</h2><p>'+summary+'</p>'+appInfo+lines+details+'</section>';
  return {lead,desc:multi?desc+' '+byApp.filter(o=>o.price).map(o=>o.label).join('·')+' 가격 비교.':desc};
}


export function comparisons(catalog,preview,related=new Map(),directory=[],localIndex=[],guide,demand=demandIndex(),travelLinks=new Map(),homeLinks=null,moves=new Map(),districtPaths=new Map()){
  function shortcuts(place,entries){
    const picks=demand.picks(place,entries);
    if(!picks.length)return '';
    return '<div class="chips" role="navigation" aria-label="음식 가격 바로가기">'+picks.map(x=>
      '<a href="'+x.url+'">'+esc(x.kind||x.name)+' 가격</a>').join('')+'</div>';
  }
  // Exact menu names can be useful even when they aren't the cheapest dish in a shop.
  const alternativesByShop=new Map();
  const sameName=new Map(),nearby=new Map(),city=new Map();
  const pages=new Map(),regions=new Map(),topics=new Map(),budget=[],mid=[],upper=[];
  const areaMeals=new Map(),districtShops=new Map();
  const meals=guide?.date&&guide.chosen.length>=2?mealExamples(when,guide.date):null;
  // These two published subjects now have mixed spellings or range-only prices.
  // Keep each public source separate, never rank these as equivalent fixed prices.
  const variants=[
    ['어니언소스닭겁질튀김','어니언소스닭껍질튀김','표기가 다른 메뉴입니다. 각 가게의 원문과 구성을 확인하세요.'],
    ['생딸기쥬스','생딸기쥬스','가격 범위는 선택한 크기나 옵션에 따라 달라질 수 있습니다.']
  ].map(([original,name,note])=>({original,name,note,rows:[]}));
  const trip=travelFood({esc,key,when,render,regions,travelLinks});
  const add=(map,k,row)=>{if(!map.has(k))map.set(k,[]);map.get(k).push(row)};
  const order=(a,b)=>a.low-b.low||a.store.name.localeCompare(b.store.name,'ko')||a.item.anchor.localeCompare(b.item.anchor);
  for(const {store,items} of catalog){
    const district=area(store.district),best=new Map(),placeBest=new Map();
    if(district&&items.length)add(districtShops,district,{store,count:items.length,priced:items.filter(i=>i.offers.length).length});
    for(const item of items){
      const dish=food(item.name);
      if(!item.offers.length)continue;
      const variant=identity(item);
      if(!variant)continue;
      for(const entry of variants){
        if(variant.match===entry.original||variant.match===entry.name)entry.rows.push({store,item});
      }
      const prices=item.offers.map(o=>({...o,...price(o.amount)}));
      const low=Math.min(...prices.filter(p=>p.price).map(p=>p.price));
      // Compare a single, unambiguous amount only. Retain all ranges on the original menu.
      if(!Number.isFinite(low)){
        trip.visitRange({store,item,district,prices,variant});
        continue;
      }
      const row={store,item,district,dish,low,prices,variant};
      trip.visit(row);
      meals?.visit(row);
      add(sameName,variant.match,row);
      const kinds=localFoods(item,store,dish);
      row.kinds=kinds.filter(k=>eligibleLocal(k,low));
      if(district&&dish&&dish!=='아메리카노'&&eligibleLocal(dish,low))add(areaMeals,district,row);
      row.localDish=kinds.some(t=>!area(t)&&eligibleLocal(t,low))||
        (/[가-힣]{2}/u.test(item.name)&&/세트|셋트|콤보|[+＋]/u.test(item.name)&&low>=1000&&
        !/선택|택일|추가|변경|토핑|옵션|서비스|공지|사리|소스|쿠폰|주류|맥주|소주|배달비|할증/.test(item.name));
      for(const type of kinds){
        if(area(type)||!eligibleLocal(type,low))continue;
        if(!placeBest.has(type)||order(row,placeBest.get(type))<0)placeBest.set(type,row);
      }
      if(district&&prices.some(p=>p.price&&when(p.checked))){
        const families=new Set(row.kinds);
        if(dish)families.add(dish);
        if(low>=8000&&/^[가-힣a-zA-Z0-9 ]{1,22}치킨$/.test(item.name)&&!/추가|증정|토핑|소스|반마리/.test(item.name))families.add('치킨');
        for(const family of families)add(alternativesByShop,store.id+'|'+family,row);
      }
      // The original topic pages remain as browsing shortcuts, never eligibility gates.
      if(!dish||low<1000||(dish==='치킨'&&low<8000)||(dish==='피자'&&low<5000))continue;
      if(!best.has(dish)||order(row,best.get(dish))<0)best.set(dish,row);
    }
    for(const [type,row] of placeBest){
      if(district)add(nearby,district+' '+type,row);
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
    if(familiar.has(kind)||new Set(rows.map(r=>r.district).filter(Boolean)).size<2)continue;
    guides.set(kind,{slug:readable.get(kind)||'food-'+dishKey(kind),rows});
  }
  const groupsByMenu=new Map();
  for(const [name,rows] of sameName){
    const unique=[...Map.groupBy(rows,r=>r.store.id).values()].filter(items=>items.length===1).flat();
    if(unique.length<2)continue;
    const title=unique[0].variant.title,slug='dish-'+dishKey(name);
    groupsByMenu.set(name,{unique,title,slug});
  }
  const insights=insightIndex(groupsByMenu,guides,guide?.asOf||guide?.date,when,esc);
  const links={region:[],topic:[],budget:[],local:[],dish:[]};
  const href=slug=>'/compare/'+(slug?slug+'/':'');
  function render(slug,title,description,body,rows=[],parent=null){
    const url=origin+href(slug),exact=slug.startsWith('dish-');
    const list={'@context':'https://schema.org','@type':'ItemList',name:title,url,numberOfItems:rows.length,
      itemListElement:rows.map((r,i)=>({'@type':'ListItem',position:i+1,name:exact?undefined:r.name,url:origin+r.url,item:r.item}))};
    if(parent||!slug||slug.startsWith('travel')||slug==='order'||body.includes('가격 출처 보기')||body.includes('id="meal-examples"')){
      const trail=slug?[['가격 비교','/compare/']]:[];
      if(slug.startsWith('travel-'))trail.push(['여수 여행 음식','/compare/travel/']);
      if(parent?.city)trail.push([parent.city.name,parent.city.url]);
      list.mainEntityOfPage=foodPage(url,title,description,trail);
      if(parent)list.mainEntityOfPage.about={'@type':'Thing',name:parent.subject};
    }
    const html='<!doctype html>\n<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
      '<title>'+esc(title)+' | 여수맛지도</title><meta name="description" content="'+esc(description)+'">'+
      '<meta name="robots" content="'+(preview?'noindex,follow':'index,follow,max-snippet:-1')+'">'+
      '<link rel="canonical" href="'+url+'"><link rel="stylesheet" href="/menus/menu.css?v=district2">'+
      (!slug&&guide?.brief?'<link rel="stylesheet" id="price-actions-style" href="/menus/price-actions.css?v=2">':'')+
      landingTag+
      (exact?'':'<meta property="og:title" content="'+esc(title)+' | 여수맛지도"><meta property="og:description" content="'+esc(description)+'">')+'</head><body>'+
      '<nav id="top"><a href="/">여수맛지도</a> / <a href="/menus/">가게 목록</a>'+(slug?' / <a href="/compare/">가격 비교</a>':'')+'</nav>'+
      '<header><p>여수맛지도 · 주문앱별 메뉴 가격</p><h1>'+esc(title)+'</h1></header><main>'+body+
      '</main>'+menuFooterAd({url,preview,count:rows.length})+
      '<footer><p>메뉴 가격표는 배달비·쿠폰·추가 옵션을 제외한 금액입니다. 주문 전 앱에서 현재 가격과 최소 주문금액을 확인하세요.</p><a href="#top">위로 ↑</a> · <a href="/privacy/">개인정보처리방침</a></footer>'+
      '<script type="application/ld+json">'+JSON.stringify(list).replaceAll('<','\\u003c')+'</script></body></html>\n';
    assert(!pages.has(slug)&&/^[a-z0-9-]*$/.test(slug));
    pages.set(slug,html);
  }
  // Cross-link only when at least two of these exact branches also list the
  // other menu in this district. Never imply a match by name alone.
  const alternatives=new Map();
  function listing(type,slug,title,rows,groupBy,kind='',exactCity=''){
    const shops=new Set(rows.map(r=>r.store.id));
    const focused=type==='local'||type==='dish';
    if(shops.size<2)return;
    if(focused){
      for(const id of shops)add(related,id,{title:type==='dish'?rows[0].variant.title:title,url:href(slug)});
    }
    const sorted=rows.slice().sort(order);
    const buckets=Map.groupBy(sorted,r=>{const area=groupBy(r)||'여수시 · 세부 지역 미확인';
      if(type==='topic')return area;
      return type==='dish'?area:area+' · '+r.variant.title;
    });
    const entries=[...buckets].sort(([a],[b])=>a.localeCompare(b,'ko'));
    const example=type==='local'||type==='topic'?meals?.section(kind,type==='local'?sorted[0].district:''):null;
    const portions=focused&&!example&&guide?.chosen?.length>=2?portionGuide(sorted,when,guide.date):'';
    const answer=answers(type,title,kind,sorted,shops.size,demand,portions);
    const extra=(type==='local'||type==='topic')?
      budgetAnswer(sorted,title.replace(/ 가격 비교$/u,''),when):'';
    const cited=focused||type==='topic'?chooseEvidence(sorted.map(r=>evidence(r.store,r.item,guide?.date))):null;
    const proof=cited?'<p class="note">'+esc(cited.text)+' <a href="'+cited.url+'">가격 출처 보기</a></p>':'';
    // Set the subject only from the actual group. Never attach itinerary or unrelated food terms.
    const focus=kind&&(type==='topic'||type==='local')?{
      subject:title.replace(/ 가격 비교$/u,''),
      city:type==='local'&&!exactCity&&guides.has(kind)?{name:'여수 '+kind+' 가격 비교',url:href(guides.get(kind).slug)}:null
    }:null;
    const delivery=portions||(focused&&guide?.chosen?.length>=2?orderExample(sorted,when,guide.asOf,guide.date):'');
    const lead=insights(type,kind,sorted,exactCity)+proof+(example?.html||'')+answer.lead+delivery+extra;
    const desc=cited?title+' · '+shops.size+'곳 중 한 예. '+cited.text:example?.desc||answer.desc;
    const note=type==='dish'?'<p class="note">메뉴명과 표시 조건이 일치하는 '+shops.size+'곳입니다. 미표기된 양·구성은 다를 수 있습니다. 단일 가격 기준이며 범위는 참고용입니다.</p>':'<p class="note">가게마다 음식 종류별로 비교 가능한 메뉴 중 표시 가격이 가장 낮은 한 가지를 골랐습니다. 서로 다른 상품을 포함한 목록입니다. 같은 메뉴 비교는 가게 메뉴판에서 확인하세요.</p>';
    const chips=type==='local'||entries.length<2?'':'<div class="chips">'+entries.map(([label])=>'<a href="#g-'+key(label)+'">'+esc(label)+'</a>').join('')+'</div>';
    const items=[];
    const sections=entries.map(([label,values])=>{
      const lis=values.map(({store,item,low,prices,district})=>{
        const url='/menus/'+store.id+'/#m-'+item.anchor;
        const name=store.name+' · '+item.name;
        const entry={name,url};
        if(kind){
          const meal=structuredItem(item);
          meal.url=origin+url;
          meal['@id']=meal.url;
          for(const o of meal.offers)o.seller={'@type':'Restaurant',name:store.name,url:meal.url.split('#')[0]};
          entry.item=meal;
        }
        items.push(entry);
        const apps=prices.slice().sort((a,b)=>(a.price??a.minPrice)-(b.price??b.minPrice)).map(o=>esc(o.label+' '+o.amount)+(when(o.checked)?' <small>('+when(o.checked)+' 확인)</small>':'')).join('<br>');
        // Do not present a shop's cheapest dish as evidence for another product.
        const variants=type==='topic'?
          (alternativesByShop.get(store.id+'|'+kind)||[]).filter(r=>r.item.anchor!==item.anchor):[];
        const more=variants.length?'<details><summary>같은 가게의 다른 '+esc(kind)+' 메뉴 '+variants.length+'개</summary><div class="chips">'+
          variants.map(r=>'<a href="/menus/'+store.id+'/#m-'+r.item.anchor+'">'+esc((district?district+' ':'')+store.name+' · '+r.item.name)+'</a>').join('')+
          '</div></details>':'';
        return '<li><small>'+esc(district||'여수시')+'</small> <b><a href="'+url+'">'+esc(name)+'</a></b> <strong>'+low.toLocaleString('ko-KR')+'원부터</strong> <span>'+apps+'</span>'+more+'</li>';
      }).join('\n');
      if(type==='dish'&&entries.length===1&&!values[0].district)return '<ul>'+lis+'</ul>';
      const regionLink=type==='topic'&&nearby.get(label+' '+kind)?.length>=2?
        '<a href="'+href(localSlug(kind,label+' '+kind))+'">'+esc(label+' '+kind)+' 가격 비교</a>':'';
      return '<section id="g-'+key(label)+'"><h2>'+(regionLink||esc(type==='dish'&&values[0].district?label+' '+values[0].variant.title+' 가격 비교':label))+' <small>'+values.length+(type==='topic'||type==='dish'?'곳':'개')+'</small></h2><ul>'+lis+'</ul><a href="#top">위로 ↑</a></section>';
    }).join('');
    const cityLink=exactCity?'<a href="'+href(exactCity)+'">여수 전체 같은 메뉴 비교</a>':guides.has(kind)?'<a href="'+href(guides.get(kind).slug)+'">여수 '+esc(kind)+' 가격 비교</a>':'';
    const back=type==='local'?'<div class="chips">'+cityLink+'<a href="'+href('area-'+key(rows[0].district))+'">'+esc(rows[0].district)+' 다른 음식 보기</a></div>':'';
    render(slug,title,desc,lead+back+(alternatives.get(slug)||'')+chips+(exactCity?'<p class="note">메뉴 이름과 표시 조건이 같은 가게끼리 비교했습니다. 실제 양과 구성은 가게마다 다를 수 있습니다.</p>':kind?'<p class="note">가게마다 가격이 한 가지로 표시된 메뉴 중 가장 저렴한 메뉴를 골랐습니다. 양과 구성이 다를 수 있고 배달비 별도. 메뉴명을 누르면 해당 가게의 메뉴판이 열립니다.</p>':note)+sections,items,focus);
    links[type].push({name:type==='dish'?rows[0].variant.title:title,url:href(slug),count:items.length,kind});
  }
  for(const [kind,{slug,rows}] of guides)listing('topic',slug,'여수 '+kind+' 가격 비교',rows,r=>r.district,kind);
  links.topic.sort((a,b)=>a.kind.localeCompare(b.kind,'ko'));
  listing('budget','under-10000','여수 1만 원 이하 식사 메뉴',budget,r=>r.district);
  listing('budget','10000-20000','여수 1만 원 초과 2만 원 이하 식사 메뉴',mid,r=>r.district);
  listing('budget','over-20000','여수 2만 원 초과 식사 메뉴',upper,r=>r.district);
  const byName=([a],[b])=>a.localeCompare(b,'ko');
  // Reuse the exact city page when the town is the whole sample. Otherwise
  // give an exact portion/size its own local page, with a link to its city group.
  const exactByArea=new Map(),exactNames=new Map(),exactLocal=new Map();
  for(const {unique,title,slug} of groupsByMenu.values()){
    listing('dish',slug,'여수 '+title+' 가게별 배달앱 가격 비교',unique,r=>r.district);
    for(const [district,group] of Map.groupBy(unique,r=>r.district)){
      if(district&&group.every(r=>r.variant.match===title)){
        const from=localSlug(title,district+' '+title);
        const to=slug+'#g-'+key(district);
        moves.set(from,moves.has(from)&&moves.get(from)!==to?null:to);
      }
      if(!district||group.length<2)continue;
      const label=district+' '+title;
      const family=nearby.get(label);
        // A newly located single shop must not hide an existing exact-dish page.
        const singleNew=family?.length===1&&family[0].store.catalogDistrict!==undefined;
        if((family&&!singleNew)||!group.every(r=>r.localDish))continue;
      // Different bundle compositions can share a title. Never combine them.
      // Preserve the local URL if adding previously unclassified stores
        // turns a local comparison into the entire citywide result.
        const previousCount=group.filter(r=>r.store.catalogDistrict===undefined).length;
        const hadLocal=previousCount>=2&&previousCount<group.length;
        add(exactNames,label,{district,group,title,slug,only:group.length===unique.length&&!hadLocal});
    }
  }
  for(const [label,options] of exactNames){
    if(options.length!==1)continue;
    const {district,group,title,slug,only}=options[0];
    if(only){
      add(exactByArea,district,{name:title,url:href(slug)+'#g-'+key(district),count:group.length});
    }else{
      nearby.set(label,group);
      exactLocal.set(label,slug);
    }
  }
  const localGroups=[...nearby].sort(byName);
  const byBranch=new Map();
  const subjects=[];
  for(const [name,rows] of localGroups){
    if(rows.length<2||!exactLocal.has(name))continue;
    const district=rows[0].district,kind=name.slice(district.length+1);
    const entry={district,kind,slug:localSlug(kind,name),rows,anchors:new Set(rows.map(r=>r.item.anchor))};
    subjects.push(entry);
    for(const {store} of rows)add(byBranch,store.id,entry);
  }
  for(const entry of subjects){
    const overlap=new Map();
    for(const {store} of entry.rows){
      for(const other of byBranch.get(store.id)){
        if(other===entry||other.district!==entry.district)continue;
        overlap.set(other,(overlap.get(other)||0)+1);
      }
    }
    const picks=[...overlap].filter(([other,n])=>n>=2&&!other.rows.some(r=>entry.anchors.has(r.item.anchor)))
      .sort((a,b)=>b[1]-a[1]).slice(0,3);
    if(picks.length)alternatives.set(entry.slug,'<details><summary>'+esc(entry.district)+'에서 이 가게들이 함께 파는 다른 메뉴</summary><div class="chips">'+
      picks.map(([other,n])=>'<a href="'+href(other.slug)+'">'+esc(other.kind)+' · 공통 '+n+'곳</a>').join('')+'</div></details>');
  }
  for(const [name,rows] of localGroups){
    const district=rows[0].district,kind=name.slice(district.length+1);
    // Keep URLs already published for the original topics, including numeric hash prefixes.
    const slug=localSlug(kind,name);
    if(rows.length<2){
      const {store,item}=rows[0];
      add(regions,district,{name:kind,url:'/menus/'+store.id+'/#m-'+item.anchor,shop:store.name,row:rows[0]});
      continue;
    }
    listing('local',slug,'여수 '+name+' 가격 비교',rows,()=>name,kind,exactLocal.get(name));
    add(regions,district,{name:kind,url:href(slug),count:rows.length});
    localIndex.push([name,href(slug),rows.length]);
  }
  const travel=trip.finish();
  for(const [district,all] of [...regions].sort(byName)){
    const slug='area-'+key(district),title='여수 '+district+' 음식별 메뉴와 가격';
    const shops=(districtShops.get(district)||[]).sort((a,b)=>a.store.name.localeCompare(b.store.name,'ko'));
    if(shops.length)districtPaths.set(district,href(slug));
    const shopList=shops.length?'<section id="district-shops"><h2>'+esc(district)+' 가게별 메뉴판 <small>'+shops.length+'곳</small></h2>'+
      '<ul class="directory">'+shops.map(({store,count,priced})=>'<li><a href="/menus/'+store.id+'/">'+esc(store.name)+
        '</a><small>메뉴 '+count+'개 · 가격 확인 '+priced+'개</small></li>').join('')+'</ul><a href="#top">위로 ↑</a></section>':'';
    const multi=all.filter(x=>x.count);
    const more=(exactByArea.get(district)||[]).sort((a,b)=>a.name.localeCompare(b.name,'ko'));
    const exact=more.length?'<details><summary>같은 메뉴로 비교하기 '+more.length+'개</summary><ul class="directory">'+
      more.map(r=>'<li><a href="'+r.url+'">'+esc(r.name)+'</a><small>'+r.count+'곳</small></li>').join('')+'</ul></details>':'';
    const single=[...Map.groupBy(all.filter(x=>!x.count),x=>x.url.split('#')[0])].map(([path,items])=>({
      name:items.map(r=>r.name).join(' · '),url:items.length===1?items[0].url:path,shop:items[0].shop,items
    }));
    const guides=multi.length?'<h2>음식별 가격 비교</h2><ul class="directory">'+multi.map(r=>
      '<li><a href="'+r.url+'">'+esc(r.name)+'</a><small>'+r.count+'곳</small></li>').join('')+'</ul>':'';
    const stores=single.length?'<details'+(multi.length?'':' open')+'><summary>한 가게에서 확인된 메뉴 '+(all.length-multi.length)+'개</summary>'+
      single.map(r=>'<details class="solo"><summary>'+esc(r.shop)+' 메뉴 가격은 얼마인가요?</summary>'+
        [...new Map(r.items.map(x=>[x.url,x])).values()].map(x=>answerLine(x.row,false)).join('')+'</details>').join('')+'</details>':'';
    const budgetGuide=budgetAnswer(areaMeals.get(district)||[],'여수 '+district,when);
    render(slug,title,district+' 가게별 메뉴와 주문앱 가격을 살펴보세요.',
      '<section class="price-qa"><h2>'+esc(district)+'에서 어떤 음식의 가격을 확인할 수 있나요?</h2><p>'+esc(all.slice(0,3).map(x=>x.name).join(', '))+' 등 '+all.length+'종의 메뉴가 있습니다. '+(multi.length?'이 중 '+multi.length+'종은 두 곳 이상에서 가격을 확인했습니다.':'가게 이름을 누르면 메뉴와 가격이 보입니다.')+'</p>'+(shopList?'<p><a href="#district-shops">'+esc(district)+' 가게별 메뉴판 '+shops.length+'곳 바로가기</a></p>':'')+'</section>'+shortcuts(district,[...multi,...more])+(travel.sections.get(district)||'')+budgetGuide+guides+exact+stores+shopList,multi.length?multi:single.map(r=>({name:r.shop,url:r.url})));
    links.region.push({name:district,url:href(slug),count:all.length});
  }
  if(homeLinks){
    homeLinks.districts=links.region;
    homeLinks.foods=links.topic.filter(row=>familiar.has(row.kind)||readable.has(row.kind));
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
    '<script defer src="/menus/compare-filter.js?v=5"></script>';
  const cityIntent=demand.priorities('','');
  const intro=cityIntent.delivery&&cityIntent.apps?
    '<p>여수 배달음식은 동네와 메뉴를 고르면 배달앱별 가격과 확인일을 볼 수 있습니다. 배달비와 할인은 주문할 때 확인하세요.</p>':'';
  const families=new Set(links.topic.map(x=>x.kind));
  // Real text links for no-script visitors and crawlers, independent of the live filter.
  const localPicks=new Map();
  for(const [name,url,n] of localIndex){
    const [town,kind]=name.split(' ');
    if(!families.has(kind)||name!==town+' '+kind)continue;
    if(!localPicks.has(town)||localPicks.get(town).n<n)localPicks.set(town,{name,url,n});
  }
  const nearbyLinks=localPicks.size?'<section><h2>동네별로 비교할 가게가 많은 음식</h2><div class="chips">'+
    [...localPicks.values()].map(p=>'<a href="'+esc(p.url)+'">'+esc(p.name)+' '+p.n+'곳</a>').join('')+'</div></section>':'';
  // A previous long numeric slug was re-keyed. The former city dish for
  // 볶짬 is now covered by its sole district. Never redirect to an absent page.
  moves.set('dish-'+key('매운양념치킨'),'dish-'+dishKey('매운양념치킨'));
  if((sameName.get('볶짬')||[]).every(r=>r.district==='학동'))
    moves.set('dish-'+key('볶짬'),localSlug('볶짬','학동 볶짬'));
  const sourceLinks=[];
  for(const {original,name,note,rows:entries} of variants){
    const slug='dish-'+dishKey(original);
    if(pages.has(slug)||new Set(entries.map(r=>r.store.id)).size<2)continue;
    const title='여수 '+name+' 가게별 메뉴와 가격';
    const items=entries.map(({store,item})=>({name:store.name+' · '+item.name,url:'/menus/'+store.id+'/#m-'+item.anchor}));
    const lis=entries.map(({item},i)=>{
      const offers=item.offers.map(o=>esc(o.label+' '+o.amount)+(when(o.checked)?' ('+when(o.checked)+' 확인)':'')).join(' · ');
      return '<li><b><a href="'+items[i].url+'">'+esc(items[i].name)+'</a></b> <span>'+offers+'</span></li>';
    }).join('');
    render(slug,title,title+'. '+note,'<section class="price-qa"><h2>'+esc(name)+' 가격은 어디서 확인할 수 있나요?</h2><p>'+esc(note)+' 가게 이름을 누르면 메뉴판의 해당 항목으로 이동합니다.</p></section><ul class="source-prices">'+lis+'</ul>',items);
    sourceLinks.push('<a href="'+href(slug)+'">'+esc(name)+'</a>');
    browse.push({name:title,url:href(slug)});
  }
  const sources=sourceLinks.length?'<section><h2>가게별 메뉴 원문과 가격 범위</h2><div class="chips">'+sourceLinks.join('')+'</div></section>':'';
  const body=form+intro+sources+nearbyLinks+shortcuts('',[...links.topic,...rows.filter(r=>!families.has(r.name))])+'<p class="note"><a href="/menus/">전체 가게 메뉴판 보기 →</a><br>가게 두 곳 이상에서 확인한 메뉴 '+rows.length.toLocaleString('ko-KR')+'종입니다. 인분·크기·세트 등 표시 조건별로 나눴습니다.</p>'+
    '<div class="chips"><a href="#catalog">가나다순 전체 목록</a>'+sections.filter(([k])=>links[k].length).map(([k,label])=>'<a href="#'+k+'">'+label+'</a>').join('')+'</div>'+
    sections.filter(([k])=>links[k].length).map(([k,label])=>'<h2 id="'+k+'">'+label+'</h2>'+list(links[k])).join('')+
    '<h2 id="catalog">가나다순 전체 목록</h2>'+list(browse);
  let tools='';
  if(guide?.chosen.length>=2){
    const page=orderGuide(guide);
    if(homeLinks)homeLinks.study=guide.study;
    render('order',page.title,page.description,page.body,page.rows);
    tools='<p>여수맛지도에서 같은 가게의 같은 메뉴를 선택하면 배달앱별 메뉴값과 확인일을 비교하고 주문앱으로 이동할 수 있습니다. 배달비·할인 적용 전 가격입니다.</p><p class="note"><a href="/compare/order/">여수맛지도 배달앱 가격 차이와 예상 결제금액 계산 →</a></p>';
    if(guide.study)tools+='<p><a href="/compare/order/#field-report">같은 날 조사한 메뉴값과 배달비 비교 사례</a> · '+esc(guide.study.intro)+'</p>';
    browse.push({name:page.title,url:'/compare/order/'});
  }
  if(travel.link)browse.push(travel.link);
  render('','여수 메뉴 가격 비교','가게별 주문앱 가격을 확인하거나 여러 가게의 같은 메뉴를 비교하세요.',tools+(guide?.brief||'')+travel.cta+body,[...sections.flatMap(([k])=>links[k]),...browse]);
  return pages;
}

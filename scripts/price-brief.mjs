import {identity} from './menu-identity.mjs';

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const mean=a=>a.reduce((s,n)=>s+n,0)/a.length;
const day=s=>Date.parse(s)/86400000;
const group=(map,key,create)=>{
  if(!map.has(key))map.set(key,create());
  return map.get(key);
};
const valid=(s,t)=>/^\d{4}-\d\d-\d\d$/.test(s)&&day(t)>=day(s)&&day(t)-day(s)<30;
const enough=a=>a.size>=3;
const line=(name,value)=>'<div class="pb-row"><div>'+esc(name)+'</div><strong>'+esc(value)+'</strong></div>';

// Each outlet contributes once per matched menu and app, then once to its district.
export function priceBrief(today,history=[]){
  const baskets=new Map(),districts=new Map(),pool=[];
  function add(store,items,menus,district){
    if(!district)return;
    const {name,id}=store;
    const region=group(districts,district,()=>({minimum:new Map(),gaps:new Map(),ratios:new Map(),dishes:new Map()}));
    for(const [app,f] of Object.entries(store.orderFacts||{})){
      if(valid(f.checked,today)&&Number.isSafeInteger(f.minimum)&&f.minimum>0)
        group(region.minimum,app,()=>new Map()).set(id,f.minimum);
    }
    const unique=new Map();
    for(const [i,item] of items.entries()){
      if(/추가|사리|토핑|소스|쿠폰|배달비|변경|증정|선택|품절|서비스|리뷰|음료|주류|맥주|소주/.test(item.name))continue;
      const offers=menus[i].offers.filter(o=>valid(o.checked,today)&&Number.isSafeInteger(o.price)&&o.price>0);
      if(!offers.length||new Set(offers.map(o=>o.app)).size!==offers.length)continue;
      const key=identity(item);
      if(!key)continue;
      unique.set(key.match,unique.has(key.match)?null:{item,key,offers});
    }
    for(const entry of unique.values()){
      if(!entry)continue;
      const {item,key,offers}=entry;
      offers.sort((a,b)=>a.price-b.price);
      for(const {app,price} of offers){
        const bucket=group(baskets,JSON.stringify([key.match,app]),()=>({title:key.title,app,rows:[]}));
        bucket.rows.push({id,region,price});
      }
      if(offers.length<2)continue;
      const dates=offers.map(o=>o.checked).sort();
      if(day(dates.at(-1))-day(dates[0])>7)continue;
      const gap=offers.at(-1).price-offers[0].price;
      group(region.gaps,id,()=>[]).push(gap);
      if(gap>0&&gap<=5000&&offers[0].price>=4000&&offers.at(-1).price<=50000&&
         name.length<=23&&item.name.length<=26&&offers.length===item.offers.length&&
         /한식|국밥|덮밥|김밥|치킨|탕수육|피자|족발|보쌈|떡볶이|게장|돈까스|돈가스|버거|국수|짜장|짬뽕|초밥|찌개|냉면|후라이드/.test(item.name)){
        pool.push({id,name,district,anchor:item.anchor,menu:item.name,offers:offers.map(({app,price,checked})=>({app,price,checked})),gap});
      }
    }
  }
  function finish(save){
    const stamp=day(today),areas=[],values={};
    for(const {title,app,rows} of baskets.values()){
      if(rows.length<3)continue;
      const city=mean(rows.map(r=>r.price)),local=new Map();
      for(const {region,price,id} of rows){
        group(region.ratios,id,()=>[]).push(price/city);
        group(local,region,()=>[]).push(price);
      }
      for(const [region,prices] of local)if(prices.length>=3)
        region.dishes.set(title+' · '+app,{price:mean(prices),n:prices.length});
    }
    const prior=(Array.isArray(history)?history:[]).filter(h=>h&&valid(h.date,today)&&h.date<today).slice(-29);
    for(const [district,r] of [...districts].sort(([a],[b])=>a.localeCompare(b,'ko'))){
      if(!enough(r.ratios))continue;
      const index=Number((mean([...r.ratios.values()].map(mean))*100).toFixed(1));
      values[district]=index;
      const yesterday=prior.find(h=>day(h.date)===stamp-1)?.values?.[district];
      const change=Number.isFinite(yesterday)?' · 전날 대비 '+(index>yesterday?'+':'')+(index-yesterday).toFixed(1)+'p':'';
      const gap=enough(r.gaps)?line('앱별 최고·최저 차이 평균 · '+r.gaps.size+'곳',won(mean([...r.gaps.values()].map(mean)))):'';
      const minimum=[...r.minimum].filter(([,v])=>enough(v)).map(([app,v])=>line(app+' 최소주문 평균 · '+v.size+'곳',won(mean([...v.values()])))).join('');
      const dishes=[...r.dishes].sort((a,b)=>b[1].n-a[1].n).map(([label,v])=>line(label+' · '+v.n+'곳',won(v.price))).join('');
      areas.push('<details><summary>'+esc(district)+' · '+index.toFixed(1)+' <small>'+r.ratios.size+'곳'+change+'</small></summary>'+
        gap+minimum+(dishes?'<h4>메뉴별 평균 가격</h4>'+dishes:'')+'</details>');
    }
    const earlier=prior.map(h=>({date:h.date,values:Object.fromEntries(Object.keys(values)
      .filter(k=>Number.isFinite(h.values?.[k])).map(k=>[k,h.values[k]]))}));
    save('price-days.json',JSON.stringify([...earlier,{date:today,values}]));
    // Rotate a stable ordering once per Korean calendar day.
    pool.sort((a,b)=>a.id.localeCompare(b.id)||a.anchor.localeCompare(b.anchor));
    const c=pool[stamp%pool.length];
    const card=c?'<article class="pb-card" data-card="'+esc(JSON.stringify(c))+'"><div class="pb-kicker">'+esc(c.district)+' · '+esc(c.name)+'</div>'+
      '<h3>'+esc(c.menu)+'</h3><div class="pb-gap">앱마다 최대 '+won(c.gap)+' 차이</div>'+
      c.offers.map(o=>line(o.app+' · '+o.checked.slice(5).replace('-','/')+' 확인',won(o.price))).join('')+
      '<p>메뉴 1개 기준입니다. 배달비·옵션·할인은 제외했어요. 주문 전 앱에서 확인하세요.</p>'+
      '<a class="pb-open" href="/compare/order/?store='+c.id+'&amp;menu='+c.anchor.slice(0,7)+'_'+c.anchor.slice(7)+'#estimate">배달비까지 비교하기 →</a>'+
      '<div id="daily-actions"></div></article>':'<p>최근 비교할 수 있는 메뉴가 없습니다.</p>';
    return '<section class="pb" id="today"><div class="pb-top"><a href="#prices">동네 물가지수</a><a href="#saved">찜한 메뉴</a></div>'+
      '<h2>오늘의 가격 차이 <small>'+today+'</small></h2>'+card+
      '<details id="saved"><summary>찜한 메뉴와 가격 변동</summary><p>이 브라우저에 최대 20개까지 저장됩니다. 열면 찜한 날과 같은 앱의 메뉴값을 비교합니다.</p><div id="favorites"></div></details>'+
      '<details id="prices"><summary>동네별 메뉴 물가지수 · 여수 평균 100 기준</summary>'+
      '<p>최근 30일 동안 확인한 단일 메뉴값으로 계산한 여수맛지도 자체 지수입니다. 공공 물가지수와 다르며 표본 변화에도 영향을 받습니다.</p>'+
      '<p>여수 3곳 이상에서 메뉴명·표시 규격과 앱이 일치한 가격을 여수 평균과 비교해 가게별로 먼저 평균을 냈습니다. 105면 비교한 메뉴가 평균보다 5% 높다는 뜻입니다. 실제 양과 구성은 다를 수 있습니다.</p>'+
      '<p>각 항목은 3곳 이상일 때만 표시합니다. 앱 간 차이는 확인일이 7일 이내인 같은 가게의 같은 메뉴 기준이며 차이가 없는 메뉴도 포함합니다. 배달비와 할인은 제외합니다.</p>'+
      (areas.join('')||'<p>비교할 가게가 부족합니다.</p>')+'</details></section><script type="module" src="/menus/price-actions.js?v=1"></script>';
  }
  return {add,finish};
}

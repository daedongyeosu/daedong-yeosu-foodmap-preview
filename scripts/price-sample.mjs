// Count one unambiguous, dated menu price per store, menu signature and app.
// Explicit dates let a cached page describe the sample without claiming a live price.
const won=n=>n.toLocaleString('ko-KR')+'원';
const day=86400000;
function instant(s){
  const t=Date.parse(s);
  return /^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s?t:NaN;
}
const suitable=title=>title.length<=34&&!/^(치즈|데리야끼|페퍼로니|콜라|사이다|물|얼음|공기밥|카스|테라|잎새주|참이슬.*)$/.test(title)&&!/추가|쿠폰|택일|변경|선택|옵션|사리|토핑|소스|세트|셋트|콤보|사이드|증정|이벤트|리뷰|포장전용|품절|할인|배달비|[+＋]|set\b/i.test(title);

export function sample(rows,asOf,when){
  const end=instant(asOf);
  if(!Number.isFinite(end)||rows.length<3||!suitable(rows[0].variant.title))return;
  const byApp=new Map();
  for(const r of rows){
    if(r.variant.match!==rows[0].variant.match)return;
    if(/추가|변경|옵션|토핑|사리|소스|사이드|주류|맥주|소주|주문안내|할인|세트|콤보/.test(r.item.category||''))continue;
    if(new Set(r.prices.map(o=>o.label)).size!==r.prices.length)continue;
    for(const {label,price,checked} of r.prices){
      const date=when(checked),age=end-instant(date);
      if(!Number.isSafeInteger(price)||price<1000||price>150000||!(age>=0&&age<30*day))continue;
      if(!byApp.has(label))byApp.set(label,[]);
      byApp.get(label).push({price,date,r});
    }
  }
  const best=[...byApp].filter(([,a])=>a.length>=3).sort(([a,x],[b,y])=>y.length-x.length||a.localeCompare(b,'ko'))[0];
  if(!best)return;
  const [app,points]=best,n=points.length;
  if(new Set(points.map(p=>p.r.store.id)).size!==n)return;
  points.sort((a,b)=>a.price-b.price||a.r.store.id.localeCompare(b.r.store.id));
  // An unlabelled topping, size or misplaced zero can look like a bargain.
  // Withhold the whole summary instead of trimming prices to fit a claim.
  if(points.at(-1).price>points[0].price*2)return;
  const dates=points.map(p=>p.date).sort();
  const median=(points[Math.floor((n-1)/2)].price+points[Math.floor(n/2)].price)/2;
  return {app,n,median,points,from:dates[0],to:dates.at(-1),title:rows[0].variant.title};
}

export function insightIndex(groups,guides,asOf,when,esc){
  const byFood=new Map(),byPlace=new Map(),parents=new Map();
  const add=(map,key,g)=>{
    if(!map.has(key))map.set(key,[]);
    map.get(key).push(g);
  };
  for(const g of groups.values()){
    if(!suitable(g.title))continue;
    const foods=new Map();
    for(const r of g.unique){
      for(const kind of r.kinds)if(guides.has(kind))add(foods,kind,r);
    }
    for(const [kind,matched] of foods){
      if(matched.length!==g.unique.length)continue;
      add(byFood,kind,g);
      add(parents,g.slug,kind);
      for(const district of new Set(matched.map(r=>r.district).filter(Boolean)))add(byPlace,district+' '+kind,g);
    }
  }
  const order=(a,b)=>b.unique.length-a.unique.length||a.title.localeCompare(b.title,'ko');
  for(const list of [...byFood.values(),...byPlace.values()])list.sort(order);
  const url=g=>'/compare/'+g.slug+'/';
  return function insights(type,kind,rows,exactCity){
    if(type==='budget')return '';
    const city=type==='topic',dish=type==='dish',district=rows[0].district;
    const listed=type==='local'?new Set(rows):null;
    const choices=city?byFood.get(kind):type==='local'&&!exactCity?
      byPlace.get(district+' '+kind)?.filter(g=>g.unique.some(r=>listed.has(r))):null;
    const links=(choices||[]).slice(0,3).map(g=>'<a href="'+url(g)+'">'+esc(g.title)+' '+g.unique.length+'곳</a>');
    if(dish)for(const k of parents.get(groups.get(rows[0].variant.match)?.slug)||[]){
      links.push('<a href="/compare/'+guides.get(k).slug+'/">여수 '+esc(k)+' 가격 비교</a>');
    }
    const heading=dish?'다른 메뉴도 비교하기':'여수 전체에서 같은 메뉴 비교';
    const related=links.length?'<div class="chips" aria-label="'+heading+'">'+links.join('')+'</div>':'';
    // The city and district lists contain a single representative dish per shop.
    // Compute only from an exact page's underlying rows, never from mixed lists.
    let result;
    if(dish||exactCity)result=sample(rows,asOf,when);
    else for(const g of choices||[]){
      const local=city?g.unique:g.unique.filter(r=>listed.has(r));
      const s=sample(local,asOf,when);
      if(s&&(!result||result.n<s.n))result=s;
    }
    if(!related&&!result)return '';
    if(!result)return '<section class="price-qa"><h2>'+heading+'</h2>'+related+'</section>';
    const {app,n,median,points,from,to,title}=result;
    const area=dish||city?'여수':district;
    const period=from===to?to:from+' ~ '+to;
    const sources=points.map(({r,price,date})=>'<p><a href="/menus/'+r.store.id+'/#m-'+r.item.anchor+'">'+
      esc(r.store.name)+'</a> · '+won(price)+' <small>('+date+' 확인)</small></p>').join('');
    const low=points[0].price,high=points.at(-1).price;
    return '<section class="price-qa" data-price-sample><h2>'+esc(area+' '+title)+' 가격은 얼마인가요?</h2>'+
      '<p>'+esc(app)+' '+n+'곳 · <strong>중앙값 '+won(median)+'</strong></p>'+
      '<p>'+(low===high?'모두 '+won(low):'가격 범위 '+won(low)+' ~ '+won(high))+'</p>'+
      '<p><small>'+period+' 확인 · 배달비와 옵션 제외</small></p>'+
      '<details><summary>가게별 가격과 계산 기준 보기</summary><p>최근 30일간 메뉴명과 표시 규격이 같은 가게를 앱별로 한 번씩 세고, 확인한 가게가 가장 많은 앱을 골랐습니다. 실제 양과 구성은 다를 수 있습니다. 가격순으로 가운데 값이 중앙값이며, 짝수일 때는 가운데 두 값의 평균입니다.</p>'+
      sources+'</details>'+(related?'<p>'+heading+'</p>'+related:'')+'</section>';
  };
}

// One observation per store/menu. Never join offers across stores or observation days.
const number=n=>n.toLocaleString('ko-KR');
const won=n=>number(n)+'원';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const day=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
export function sameDay(offers,asOf){
  const valid=offers.filter(o=>o.app&&Number.isSafeInteger(o.price)&&o.price>0&&day(o.checked)&&
    o.checked<=asOf&&Date.parse(asOf)-Date.parse(o.checked)<30*86400000);
  const groups=Map.groupBy(valid,o=>o.checked);
  for(const date of [...groups.keys()].sort().reverse()){
    const rows=groups.get(date);
    if(rows.length<2||new Set(rows.map(o=>o.app)).size!==rows.length)continue;
    rows.sort((a,b)=>a.price-b.price);
    const lo=rows[0],hi=rows.at(-1);
    return {date,lo,hi,gap:hi.price-lo.price};
  }
}

function calculate(id,anchor,qty=1){
  return '/compare/order/?store='+id+'&amp;menu='+anchor.slice(0,7)+'_'+anchor.slice(7)+'&amp;qty='+qty+'#estimate';
}

export function priceStudy(asOf){
  let n=0,small=0,equal=0,first=asOf,last='';
  const shops=new Set(),examples=[];
  function add(store,menu,district){
    const sample=sameDay(menu.offers,asOf);
    if(!sample)return;
    const {date,lo,hi,gap}=sample;
    n++;shops.add(store.id);
    if(date<first)first=date;
    if(date>last)last=date;
    if(!gap)equal++;
    else if(gap<1000)small++;
    if(gap>=500&&gap<=3000&&lo.price>=5000&&hi.price<=40000&&district&&menu.name.length<=24&&
       !/옵션|추가|선택|토핑|할인|쿠폰|증정|리뷰|행사|이벤트|소스|변경|포장|사리|배달비/.test(menu.name)){
      examples.push({...sample,id:store.id,name:store.name,menu:menu.name,anchor:menu.anchor,district});
    }
  }
  function finish(){
    if(!n)return null;
    const picks=[];
    for(const r of examples.sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id))){
      if(picks.some(p=>p.district===r.district))continue;
      picks.push(r);
      if(picks.length===3)break;
    }
    const intro=number(shops.size)+'곳에서 같은 날 여러 앱의 가격을 확인한 메뉴 '+number(n)+'개 중 '+number(n-equal)+'개는 앱에 따라 메뉴값이 달랐습니다.';
    const cases=picks.map(({id,name,anchor,menu,district,lo,hi,gap,date})=>
      '<article><h3><a href="/menus/'+id+'/#m-'+anchor+'">'+esc(district+' · '+name+' / '+menu)+'</a></h3>'+
      '<p>'+date+' 확인 · '+esc(lo.app)+' '+won(lo.price)+' / '+esc(hi.app)+' '+won(hi.price)+'</p>'+
      '<p>한 개는 '+won(gap)+', 두 개는 '+won(2*gap)+' 차이입니다. '+esc(lo.app)+'의 배달비가 '+esc(hi.app)+'보다 '+won(gap)+' 더 비싸다면 한 개는 총액이 같고 두 개는 '+esc(lo.app)+' 쪽이 '+won(gap)+' 낮습니다.</p>'+
      '<div class="chips"><a href="'+calculate(id,anchor)+'">한 개로 계산</a><a href="'+calculate(id,anchor,2)+'">두 개로 계산</a></div></article>').join('');
    const html='<section class="price-qa" id="field-report"><h2>같은 날 확인한 여수 메뉴, 앱마다 얼마나 다를까요?</h2>'+
      '<p>'+intro+'</p><p><strong>같은 가격 '+number(equal)+'개</strong> · 1원부터 999원 차이 '+number(small)+'개 · 1,000원 이상 차이 '+number(n-equal-small)+'개</p>'+
      '<p>확인일 '+first+' ~ '+last+' · 여수맛지도 자체 집계</p>'+
      '<details><summary>어떤 가격을 비교했나요?</summary><p>'+asOf+' 기준 최근 30일 동안 같은 지점의 같은 메뉴에 두 앱 이상에서 단일 가격이 기록된 날만 골랐습니다. 여러 날이면 가장 최근에 비교 가능한 날 한 번만 세고, 그날 최고 메뉴값에서 최저 메뉴값을 뺐습니다. 가격 범위와 날짜가 없는 자료는 뺐습니다.</p>'+
      '<p>메뉴가 많은 지점은 더 많이 반영됩니다. 판매량이나 전체 여수 음식점의 비율을 뜻하지 않습니다. 앱마다 옵션 구성과 확인 시각은 다를 수 있습니다.</p></details>'+
      (cases?'<h2>메뉴값이 낮은 앱에서 주문해도 될까요?</h2><p>먼저 각 앱의 최소주문금액을 넘는지 확인하세요. 아래는 두 앱에서 같은 구성으로 주문할 수 있고 할인과 추가 옵션이 없다고 가정한 계산입니다. 메뉴값은 확인한 기록이고, 배달비 차이는 손익을 비교하기 위한 예시입니다.</p>'+cases:'')+
      '<h3>쿠폰이 있다면</h3><p>예를 들어 음식 14,000원에 배달비 3,000원이면 총 17,000원입니다. 다른 앱이 음식 15,000원에 배달비 2,500원이라도 1,000원 쿠폰을 쓸 수 있다면 총 16,500원으로 500원 낮습니다. 쿠폰 적용 조건과 최종 금액은 결제 직전에 확인하세요.</p>'+
      '<p>기록이 다르면 가게명·메뉴명·앱 이름과 확인 날짜를 sisakim@naver.com으로 알려 주세요. 주소나 주문번호는 필요 없습니다.</p></section>';
    return {intro,html};
  }
  return {add,finish};
}

// Replace the repeated app breakdown on short pages with an actionable comparison.
export function portionGuide(rows,when,asOf){
  if(!asOf||rows.length>3)return '';
  const lines=[];
  for(const {store,item,prices} of rows){
    const options=prices.flatMap(p=>{
      const fact=store.orderFacts?.[p.label],date=when(p.checked);
      if(!p.price||!fact?.minimum||!day(date)||!day(fact.checked)||date>asOf||fact.checked>asOf)return [];
      const qty=Math.ceil(fact.minimum/p.price);
      if(qty>3)return [];
      return [{date,app:p.label,price:p.price,fact,qty}];
    }).sort((a,b)=>a.qty-b.qty||b.date.localeCompare(a.date)||a.price-b.price);
    if(!options.length)continue;
    const {app,price,fact,qty,date}=options[0];
    lines.push('<p><a href="'+calculate(store.id,item.anchor,qty)+'">'+esc(store.name+' · '+item.name)+'</a><br>'+
      esc(app)+' '+won(price)+' × '+qty+'개 = <strong>'+won(price*qty)+'</strong> · 최소주문 '+won(fact.minimum)+
      (qty===1?' 충족':' (한 개만 담으면 '+won(fact.minimum-price)+' 부족)')+
      '<br><small>메뉴값 '+date+' · 최소금액 '+fact.checked+' 확인</small></p>');
  }
  if(lines.length<2)return '';
  return '<section class="price-qa"><h2>같은 메뉴만 몇 개 담으면 배달 최소금액을 채울까요?</h2>'+lines.join('')+
    '<p>지점별로 최소금액을 확인한 앱 중 필요한 수량이 가장 적은 한 가지 예입니다. 배달비는 제외했습니다. 메뉴를 눌러 수량과 배달비를 바꿔 보세요.</p></section>';
}

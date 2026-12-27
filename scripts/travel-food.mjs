import {mealLabel} from './order-evidence.mjs';

// Editorial questions, not query volume or recommendations based on popularity.
const themes=[
  ['dinner','여수 여행 첫날 저녁은 뭘 먹을까요?','갈치조림, 게장 정식, 생선구이 등 주문앱에 표시된 식사 메뉴입니다. 도착 시간의 주문 가능 여부를 확인하세요.',
    (n,p)=>p.price>=8000&&/갈치조림|게장정식|생선구이|장어구이|서대회무침/.test(n)],
  ['morning','여수엑스포역 도착 후 아침 식사로 뭘 먹을까요?','국밥, 해장국, 죽 등 동네별 메뉴입니다. 역과의 거리순이 아니며 아침 영업을 보장하지 않습니다. 이동 전 가게 위치와 해당 요일의 주문시간을 확인하세요.',
    (n,p)=>p.price>=5000&&/국밥|해장국|전복죽|소고기죽|장어탕|콩나물국/.test(n)],
  ['four','여수 가족여행 4인 식사 비용은 얼마인가요?','메뉴명에 4인 또는 4인분이 명시된 한 상품의 가격입니다. 배달비와 추가 선택은 별도입니다.',
    (n,p)=>p.price>=20000&&/(?:^|[^0-9~∼～–—\-])4인(?:분|용)?(?!치|기|증|상|당|미만|이하|이상)/.test(n)&&!/[0-9][~∼～–—\-]|[12356]인|인당|1인분|기준가/.test(n)],
  ['night','여수에서 야식으로 주문할 만한 메뉴는 무엇인가요?','족발·보쌈·치킨 등 야식 메뉴의 가격 예시입니다. 현재 영업 중인 가게 목록은 아닙니다. 주문 마감과 배달 가능 지역을 앱에서 확인하세요.',
    (n,p)=>p.price>=12000&&/족발|보쌈|치킨|닭발/.test(n)],
  ['local','여수에 처음 왔는데 어떤 음식을 먹어볼까요?','게장·서대회·돌산갓김치·장어탕 등 여수 여행에서 찾는 메뉴를 골랐어요.',
    n=>/게장|서대회|갓김치|장어탕|장어구이|갯장어|하모샤브|새조개|돌문어|삼치회/.test(n)],
  ['crab','여수 게장 정식과 게장 메뉴 가격은 얼마예요?','간장게장과 양념게장, 게장을 곁들인 식사 메뉴를 찾아보세요. 한 상 가격인지, 한 팩 가격인지 메뉴판에서 확인하세요.',
    n=>/게장/.test(n)&&!/육개장|게장국|게장찌개|게장맛/.test(n)],
  ['solo','여수 혼자 여행할 때 만 원 이하로 뭘 먹을까요?','김밥·국밥·덮밥 등 한 가지 메뉴 가격이 만 원 이하인 예시예요. 1인 주문 가능 여부와 최소 주문금액은 가게마다 달라요.',
    (n,p)=>p.price<=10000&&p.price>=2500&&/김밥|덮밥|비빔밥|볶음밥|국밥|김치찌개|된장찌개|칼국수|냉면|돈[까가]스|백반|혼밥/.test(n)&&!/\d+인|세트|[+＋]|꼬마|미니/.test(n)],
  ['group','여수에서 둘이서 또는 가족과 먹을 2~4인 메뉴는 뭐가 있나요?','메뉴명에 인원이 적힌 음식의 표시 가격이에요. 인당 가격과 추가 옵션은 가게에서 확인하세요.',
    (n,p)=>p.price>=12000&&/(?:^|[^\d])(?:[2-4][~∼～-])?[2-4]인(?:분|용)?(?!치|기|증|상)/.test(n)&&!/인당|1인|[5-9]인|인기|이상|기준가/.test(n)],
  ['stay','여수 호텔이나 펜션에서 배달시킬 때 최소 주문금액은 얼마예요?','같은 앱에서 메뉴 한 개로 최소 주문금액을 채우는 예시예요. 숙소 주소를 앱에 입력해 배달 가능 여부와 배달비를 확인하고, 숙소에 수령 장소를 문의하세요.',
    (n,p,f)=>Number.isSafeInteger(f?.minimum)&&f.minimum>0&&f.checked&&p.price>=f.minimum&&/치킨|피자|족발|보쌈|정식|도시락|탕수육|초밥|국밥|찜닭|돈까스|게장|모둠회/.test(n)],
  ['gift','여수 여행 선물로 갓김치를 사려면 얼마예요?','갓김치 상품의 중량과 가격을 비교해 보세요. 돌산산 여부, 선물 포장과 택배 가능 여부는 가게에 확인하세요.',
    n=>/갓김치/.test(n)&&/[\d.]+(?:kg|g|키로|킬로|그램)/i.test(n)&&!/찌개|국수|볶음|구이|라면|버거|김밥|회무침|족발|보쌈|치킨|고기|삼겹|정식|수육|[+＋]/.test(n)],
  ['snack','여수 여행 중 간식으로 먹을 빵과 디저트는 얼마예요?','빵과 디저트 메뉴예요. 낱개와 묶음 가격을 구분해 보고 방문 전에는 매장 판매 여부를 확인하세요.',
    n=>/소금빵|바게[트뜨]|크루아상|크로와상|꿀빵|쑥떡|찹쌀떡|마카롱|딸기모찌|쑥아이스크림|치즈케이크|카스테라|빵세트|갓빵/.test(n)&&!/커피|아메리카노|라떼|음료|[+＋]/.test(n)]
];
// 여수시 관광문화에 기재된 소재지 기준. 동네를 넘어 거리나 배달권을 추정하지 않는다.
const landmarks=new Map([['중앙동','이순신광장'],['수정동','오동도'],['종화동','낭만포차'],['돌산읍','향일암']]);
const hub='/compare/travel/';
const money=value=>value.toLocaleString('ko-KR')+'원';
const byName=([a],[b])=>a.localeCompare(b,'ko');
const order=(a,b)=>b.date.localeCompare(a.date)||a.p.price-b.p.price||a.url.localeCompare(b.url);
function examples(rows,limit){
  const seen=new Set(),chosen=[];
  for(const r of rows.sort(order)){
    if(seen.has(r.store.id))continue;
    seen.add(r.store.id);
    chosen.push(r);
    if(chosen.length===limit)break;
  }
  return chosen;
}

export function travelFood({esc,key,when,render,regions,travelLinks=new Map()}){
  const ranges=new Map(),areas=new Map(),groups=new Map(themes.map(([id])=>[id,new Map()]));
  function add(map,label,value){
    if(!map.has(label))map.set(label,[]);
    map.get(label).push(value);
  }
  // A district with only size-dependent prices can still be browsed.
  // Never use the low end of a range for a budget, minimum or theme.
  function visitRange({store,item,district,prices,variant}){
    if(!district||/추가|토핑|소스|옵션|사리|배달비|주류|쿠폰/.test(item.name))return;
    const p=prices.find(o=>o.minPrice&&o.maxPrice&&when(o.checked));
    if(!p)return;
    add(ranges,district,{store,p,date:when(p.checked),name:store.name+' · '+mealLabel({item,variant}),
      url:'/menus/'+store.id+'/#m-'+item.anchor});
  }
  function visit(row){
    const {store,item,prices,district}=row;
    if(!district)return;
    const n=item.name.replace(/\s+/gu,'');
    if(/게장[(:：\[（-]*(?:[×xX❌]|안나|안들|불포함|없|제외|미포함)|맛보기|추가|토핑|소스|선택|변경|옵션|서비스|공지|사리|쿠폰|주류|맥주|소주|배달비|할증|단무지|공기밥|리뷰|이벤트|주문금지/.test(n))return;
    for(const p of prices){
      const date=when(p.checked);
      if(!date||!p.price||p.price<1000)continue;
      const f=store.orderFacts?.[p.label];
      const entry={store,p,f,date,district,menu:mealLabel(row),name:store.name+' · '+mealLabel(row),url:'/menus/'+store.id+'/#m-'+item.anchor};
      if(p.price>=2500&&!/음료|콜라|사이다|생수|반찬|수저|포장용기|비닐봉투|일회용/.test(n))add(areas,district,entry);
      for(const [id,,,match] of themes)if(match(n,p,f))add(groups.get(id),district,entry);
    }
  }
  function finish(){
    const sections=new Map(),links=[],topics=new Map(),places=[],answers=[];
    const chips=rows=>'<div class="chips">'+rows.map(r=>'<a href="'+r.url+'">'+esc(r.name)+'</a>').join('')+'</div>';
    const quote=(r,showMinimum=false)=>'<p class="quote"><a href="'+r.url+'">'+esc(r.name)+'</a><span>'+esc(r.p.label)+' · <strong>'+(r.p.price?money(r.p.price):esc(r.p.amount)+' (범위)')+'</strong> <small>('+r.date+' 확인)</small></span>'+
      (showMinimum&&r.f?.minimum&&r.f.checked?'<small>배달 최소주문금액 '+money(r.f.minimum)+' ('+esc(r.f.checked)+' 확인)</small>':'')+'</p>';
    const back='<p class="note"><a href="'+hub+'">← 여수 여행 질문 전체 보기</a></p>';
    const note='가게 소재지 기준이며 거리순이 아닙니다. 주문앱 표시 가격은 매장 가격과 다를 수 있어요.';
    for(const [id,title,intro] of themes){
      const groupsByArea=[...groups.get(id)].sort(byName);
      if(!groupsByArea.length)continue;
      const slug='travel-'+id,url='/compare/'+slug+'/',rows=[],nav=[];
      links.push({name:title,url});
      const body=groupsByArea.map(([district,values])=>{
        const selected=examples(values,id==='crab'?Infinity:5),tag='place-'+key(district);
        nav.push({name:district,url:'#'+tag});
        add(topics,district,{name:title,url:url+'#'+tag,example:selected[0]});
        for(const r of selected){
          add(travelLinks,r.store.id,{name:title,url:url+'#'+tag});
          rows.push({...r,item:{'@type':'MenuItem',name:r.menu,url:r.url,
            offers:{'@type':'Offer',name:r.p.label,priceCurrency:'KRW',price:r.p.price,
              description:'가격 확인 '+r.date,seller:{'@type':'Restaurant',name:r.store.name,
                '@id':'/menus/'+r.store.id+'/#restaurant'}}}});
        }
        return '<section class="price-qa" id="'+tag+'"><h2>'+esc(district)+'</h2>'+
          (id==='crab'?'<p>'+esc(district)+' 게장 메뉴는 주문앱 표시 가격입니다. 1인분 표시가 없는 정식의 인당 가격과 매장 식사 가격은 가게에 확인하세요.</p>':'')+
          selected.map(r=>quote(r,true)).join('')+'<a href="#top">다른 동네 보기 ↑</a></section>';
      }).join('');
      const relevant=id==='crab'?rows.filter(r=>/게장.*정식|정식.*게장/.test(r.menu)):rows;
      const lead=examples(relevant.length?relevant.slice():rows.slice(),1)[0];
      const minimum=id==='stay'?'배달 최소주문금액 '+money(lead.f.minimum)+' ('+lead.f.checked+' 확인), ':'';
      const answer=lead.district+' '+lead.store.name+' · '+lead.p.label+' · '+minimum+
        lead.menu+' '+money(lead.p.price)+' ('+lead.date+' 가격 확인).';
      const other=themes.filter(([k])=>k!==id&&groups.get(k).size).map(([k,name])=>({name,url:'/compare/travel-'+k+'/'}));
      render(slug,title,'여수맛지도 · '+answer+' '+intro,back+'<section class="price-qa"><h2>주문앱에서 확인한 가격 예시</h2><p><a href="'+lead.url+'">'+esc(answer)+'</a></p><p>'+intro+'</p></section>'+
        '<h2>동네별 메뉴 예시</h2><p>'+note+(id==='crab'?' 조건에 맞는 가게마다 한 가지씩 보여드립니다.':' 동네별 최대 다섯 가게를 보여드립니다.')+'</p>'+chips(nav)+body+(other.length?'<h2>다른 여행 질문</h2>'+chips(other):'')+back,rows);
    }
    const neighborhoods=[...new Set([...regions.keys(),...areas.keys(),...topics.keys(),...ranges.keys()])].sort((a,b)=>a.localeCompare(b,'ko'));
    for(const district of neighborhoods){
      const entries=topics.get(district)||[],local=areas.get(district)||[];
      const picks=[...new Map([...entries.map(x=>x.example),...examples(local,3)].map(r=>[r.url,r])).values()].slice(0,3);
      if(!picks.length)picks.push(...(ranges.get(district)||[]).slice(0,3));
      const tag='place-'+key(district);
      const question=landmarks.has(district)?landmarks.get(district)+' 여행 중 '+district+'에서 뭘 먹을까요?':district+' 여행 중 뭘 먹을까요?';
      const block='<section class="price-qa" id="'+(regions.has(district)?'travel':tag)+'"><h2>'+esc(question)+'</h2>'+
        (picks.length?'<p>이 지역 가게의 주문앱 메뉴 예시예요.</p>'+picks.map(r=>quote(r)).join(''):'<p>아래 음식별 목록에서 가게와 가격을 확인하세요.</p>')+
        chips(entries)+(regions.has(district)?back:'')+'</section>';
      if(regions.has(district))sections.set(district,block);
      else answers.push(block);
      places.push({name:district,url:regions.has(district)?'/compare/area-'+key(district)+'/#travel':'#'+tag});
    }
    if(!places.length)return {sections,cta:''};
    const title='여수 여행, 뭐 먹지? 동네별 메뉴와 가격';
    const intro='여행 중 먹고 싶은 음식이나 숙소가 있는 동네를 고르세요. 가게 이름을 누르면 해당 메뉴의 앱별 가격을 볼 수 있어요.';
    const stops=places.filter(r=>landmarks.has(r.name)).map(r=>({name:landmarks.get(r.name)+' · '+r.name,url:r.url}));
    const landmarksNav=stops.length?'<h2>관광지 이름으로 찾기</h2><p>관광지와 같은 동·읍의 가게예요. 걸어갈 수 있는 거리는 지도에서 확인하세요.</p>'+chips(stops):'';
    render('travel',title,intro,'<section class="price-qa"><h2>여수에 왔는데 뭘 먹을까요?</h2><p>'+intro+'</p></section>'+
      '<div class="chips"><a href="#places">동네로 바로 찾기 ↓</a></div><ul class="directory">'+links.map(r=>'<li><a href="'+r.url+'">'+esc(r.name)+'</a><small>보기 →</small></li>').join('')+'</ul>'+
      landmarksNav+'<h2 id="places">여수 동네별로 찾기</h2><p>'+note+'</p>'+chips(places)+answers.join(''),[...links,...places.filter(r=>r.url.startsWith('/'))]);
    return {sections,link:{name:title,url:hub},cta:chips([{name:'여수 여행, 뭐 먹지? 동네별로 찾기 →',url:hub}])};
  }
  return {visit,visitRange,finish};
}

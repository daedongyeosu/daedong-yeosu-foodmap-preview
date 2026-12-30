import {priceStudy} from './price-study.mjs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {spread,menuRoute} from '../menus/order-logic.js';

const digest=value=>createHash('sha256').update(value).digest('hex').slice(0,24);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const won=n=>n.toLocaleString('ko-KR')+'원';
const menuParam=anchor=>anchor.slice(0,7)+'_'+anchor.slice(7);
export function offerRef(label,route,matched){
  return matched&&menuRoute(label,route,true)?digest(route):undefined;
}
export function publishOffers(catalog,date,save,{when,price,area},brief){
  const stores=[],candidates=[],study=priceStudy(date);
  let comparable=0,different=0,linked=0;
  for(const {store,items} of catalog){
    const {id,name,orderFacts={}}=store;
    assert(/^[a-f0-9]{16}$/.test(id));
    const district=area(store.district)||'';
    const menus=items.map(item=>{
      const offers=item.offers.map(o=>{
        const checked=when(o.checked);
        const valid=!!checked&&checked<=date&&Number.isFinite(Date.parse(checked))&&new Date(checked).toISOString().slice(0,10)===checked;
        if(o.ref&&valid)linked++;
        return {app:o.label,...price(o.amount),checked:valid?checked:null,ref:valid?o.ref:undefined};
      });
      const difference=spread(offers);
      item.difference=difference;
      if(difference!==null)comparable++;
      if(difference>0){
        different++;
        if(district&&item.name.length<=35&&!/추가|소스|쿠폰|사리|토핑|음료|주류|맥주|소주|배달비/.test(item.name)&&
          /치킨|피자|짜장|국밥|김밥|족발|떡볶이|튀김|돈까스|돈가스|버거|후라이드/.test(item.name)&&
          offers.every(o=>o.checked&&o.price>=4000&&o.price<=50000)&&difference<=5000){
          candidates.push({id,name,district,menu:item.name,anchor:item.anchor,offers,difference,
            oldest:offers.map(o=>o.checked).sort()[0],low:Math.min(...offers.map(o=>o.price))});
        }
      }
      return {anchor:item.anchor,name:item.name,offers,difference};
    });
    for(const menu of menus)study.add(store,menu,district);
    brief?.add(store,items,menus,district);
    const payload=JSON.stringify({version:1,id,name,district,orderFacts,menus})+'\n';
    const hash=digest(payload);
    save(id+'/offers.json',payload);
    stores.push({id,name,district,hash});
  }
  const index=JSON.stringify({version:1,currency:'KRW',timezone:'Asia/Seoul',stores})+'\n';
  save('offers.json',index);
  const chosen=[],used=new Set();
  for(const c of candidates.sort((a,b)=>b.oldest.localeCompare(a.oldest)||b.offers.length-a.offers.length||a.id.localeCompare(b.id))){
    if(used.has(c.id)||chosen.some(r=>r.district===c.district))continue;
    chosen.push(c);used.add(c.id);
    if(chosen.length===6)break;
  }
  return {date,study:study.finish(),hash:digest(index),chosen,comparable,different,linked,stores:stores.length};
}

export function storeGuide(id,rows){
  if(!rows.length)return '';
  const go='/compare/order/?store='+id;
  const links=rows.filter(r=>r.difference>0).map(r=>'<p><a href="'+go+'&amp;menu='+menuParam(r.anchor)+'#estimate">'+esc(r.name)+'</a> · 메뉴값 '+won(r.difference)+' 차이</p>');
  return '<p class="note"><a href="'+go+'">이 가게 메뉴별 가격 차이 · 배달비 계산 · 주문앱 연결 →</a></p>'+
    (links.length?'<details><summary>앱에 따라 가격이 다른 메뉴 '+links.length+'개</summary><p>각 메뉴를 누르면 확인일과 가격을 비교할 수 있습니다. 배달비·옵션·할인은 별도입니다.</p>'+links.join('')+'</details>':'');
}

export function orderGuide(data){
  const title='여수 배달앱 가격 비교와 주문 방법';
  const description='여수맛지도는 여수 지역 배달앱 가격 비교 서비스입니다. 같은 지점의 같은 메뉴를 골라 앱별 가격과 확인일, 최소주문금액을 한눈에 비교하고 주문앱으로 이동할 수 있습니다. 배달비와 할인을 입력해 예상 금액을 계산하고 주문앱에서 최종 확인할 수 있습니다.';
  const rows=data.chosen.map(r=>({name:r.name+' '+r.menu,url:'/menus/'+r.id+'/#m-'+r.anchor}));
  const sample=data.chosen[0];
  const proof=sample?'<p>예를 들어 <a href="/menus/'+sample.id+'/#m-'+sample.anchor+'">'+esc(sample.district+' '+sample.name+' · '+sample.menu)+'</a>의 배달 메뉴값은 '+
    sample.offers.map(o=>esc(o.app+' '+won(o.price)+' ('+o.checked+' 확인)')).join(', ')+'입니다. 배달비와 할인 전 차이는 '+won(sample.difference)+'입니다.</p>':'';
  const heading='<section class="price-qa"><h2>여수에서 같은 가게의 배달앱 가격은 어디서 비교하나요?</h2>'+
    '<p>'+description+'</p>'+proof+'<p>공개 가게 '+data.stores.toLocaleString('ko-KR')+'곳 중 확인일이 있는 단일 가격을 앱 두 곳 이상에서 비교할 수 있는 메뉴는 '+data.comparable.toLocaleString('ko-KR')+'개입니다. 그중 '+data.different.toLocaleString('ko-KR')+'개는 확인한 메뉴값이 다릅니다.</p></section>';
  const examples=data.chosen.map((r,i)=>'<li><small>'+esc(r.district)+'</small> <b><a href="'+rows[i].url+'">'+esc(rows[i].name)+'</a></b> <strong>'+won(r.low)+'부터</strong>'+
    '<span>'+r.offers.map(o=>esc(o.app)+' '+won(o.price)+' ('+o.checked+' 확인)').join('<br>')+'</span>'+
    '<p>기록된 메뉴값 차이 '+won(r.difference)+' · <a href="?store='+r.id+'&amp;menu='+menuParam(r.anchor)+'#estimate">이 메뉴로 계산</a></p></li>').join('');
  const body='<link rel="stylesheet" href="/menus/order-guide.css?v=1">'+heading+
    '<section id="estimate" data-catalog="'+data.hash+'" hidden><h2>배달비까지 합치면 얼마인가요?</h2>'+
    '<label>가게 찾기<input id="find-store" type="search" placeholder="동네 또는 가게 이름" maxlength="80"></label>'+
    '<label>가게 선택<select id="pick-store"></select></label><label>메뉴 선택<select id="pick-menu"></select></label>'+
    '<label>수량<input id="quantity" type="number" inputmode="numeric" min="1" max="99" value="1"></label>'+
    '<p id="summary" role="status"></p><div id="price-actions"></div><div id="costs"></div><p id="total" aria-live="polite"></p><p id="jump"></p></section>'+
    '<noscript>아래 사례와 메뉴판은 바로 볼 수 있습니다. 계산기를 쓰려면 자바스크립트를 켜 주세요.</noscript>'+
    '<script type="module" src="/menus/order-tools.js?v=6"></script>'+
    '<section class="price-qa"><h2>여수에서 메뉴별 음식값을 비교해 보세요</h2><p><a href="https://mcp.daedongmap.com/yeosu/jjajang/">짜장면</a> · <a href="https://mcp.daedongmap.com/yeosu/gimbap/">김밥</a> · <a href="https://mcp.daedongmap.com/yeosu/chicken/">후라이드치킨</a> · <a href="https://mcp.daedongmap.com/">다른 메뉴 찾기</a></p><p>가게별로 주문앱에 표시된 음식값과 최소주문금액, 확인일을 볼 수 있습니다. 배달비와 할인은 제외합니다.</p></section>'+
    ''+(data.study?.html||'')+'<h2>앱마다 메뉴값이 다른 실제 사례</h2><p>표시 가격은 확인일 기준입니다. 규격과 필수 옵션을 주문앱에서 대조하세요. 날짜가 다를 수 있으며 차액이 실제 절약액을 보장하지 않습니다.</p><ul>'+examples+'</ul>'+
    '<h2>여수맛지도는 어떻게 비교하나요?</h2><p>지점별 같은 메뉴에 연결된 공개 가격을 사용합니다. 확인일이 없거나 가격이 범위인 항목은 차액 계산에서 뺍니다. 메뉴값 차이는 최고가에서 최저가를 뺀 값입니다. 배달비와 혜택은 고객이 입력한 경우에만 계산하며 입력값을 서버에 저장하지 않습니다.</p>'+
    '<p>정규 시간표는 한국시간 기준입니다. 임시 휴무와 주문 마감, 배달 가능 구역은 주문앱에서 확인해 주세요. 여수맛지도는 주문 경로를 안내하며 최종 주문과 결제는 해당 서비스에서 진행합니다.</p>'+
    '<details><summary>공개 가격 데이터 이용 방법</summary><p><a href="/menus/offers.json">가게 목록 JSON</a>에서 지점을 확인한 뒤 /menus/{가게 ID}/offers.json을 조회하세요. 가격 단위는 원이며 확인일은 한국 날짜입니다. 미확인값은 0원이 아닙니다.</p><p>예시 <a href="/menus/'+data.chosen[0].id+'/offers.json">'+esc(data.chosen[0].name)+' 가격 데이터</a> · <a href="/menus/order-api.html">데이터 명세와 이용 예시</a></p></details>'+
    '<p>가격 정정과 제휴 문의 · sisakim@naver.com</p>';
  return {title,description,body,rows};
}

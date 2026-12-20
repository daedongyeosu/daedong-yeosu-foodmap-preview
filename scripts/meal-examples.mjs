import {mealLabel} from './order-evidence.mjs';

const won=n=>n.toLocaleString('ko-KR')+'원';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const valid=(s,day)=>/^\d{4}-\d\d-\d\d$/.test(s)&&s<=day&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const plans=new Map([
  ['치킨',[1,'한 마리 2만 원 이하',20000]],
  ['짜장면',[2,'두 그릇']],['짬뽕',[2,'두 그릇']],['냉면',[2,'두 그릇']],
  ['국밥',[2,'두 그릇']],['비빔밥',[2,'두 그릇']],['김밥',[2,'두 개']],
  ['피자',[1,'한 개 2만 원 이하',20000]],['돈까스',[2,'두 개']]
]);

function kindOf({store,item,dish,variant}){
  const n=item.name.replace(/\s/gu,'');
  if(/세트|셋트|추가|토핑|선택|사리|반마리|두마리|조각|콤보|곱빼기|소스|미니|[+＋]|[2-9]인/.test(variant.title.replace(/\s/gu,'')))return;
  // Require an explicit portion. A shop's name alone does not establish size.
  if(/^(?:[가-힣]*(?:치킨|통닭)(?:한|1)마리|[가-힣]*(?:한|1)마리(?:순살)?(?:치킨|통닭)|내맘대로한마리(?:순살)?)$/.test(n)
    &&!/(?:두|반|한|[0-9])마리.*(?:한|1)마리|곱창|족발|오징어|문어|새우|오리|닭발|새우튀김|닭강정/.test(n)
    &&(/치킨|통닭/.test(n)||/치킨|통닭/.test(store.name)))return '치킨';
  if(dish!=='치킨'&&plans.has(dish))return dish;
}

// Collect before reducing each shop to its cheapest category item.
export function mealExamples(when,cutoff){
  const groups=new Map();
  function visit(r){
    if(!r.district)return;
    const kind=kindOf(r);
    if(!kind)return;
    const [qty,,cap=Infinity]=plans.get(kind);
    const offers=[];
    for(const p of r.prices){
      const date=when(p.checked),f=r.store.orderFacts?.[p.label];
      if(!valid(date,cutoff)||!valid(f?.checked,cutoff)||!Number.isSafeInteger(p.price)||p.price<=0||
        !Number.isSafeInteger(f.minimum)||f.minimum<=0||!Number.isSafeInteger(p.price*qty))continue;
      offers.push({p,date,f,base:p.price*qty});
    }
    offers.sort((a,b)=>a.base-b.base||b.date.localeCompare(a.date)||a.p.label.localeCompare(b.p.label,'ko'));
    const best=offers.find(o=>o.base>=o.f.minimum&&o.base<=cap);
    if(!best)return;
    for(const key of [kind,r.district+' '+kind]){
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push({r,offers,best});
    }
  }
  function section(kind,district=''){
    const key=district?district+' '+kind:kind;
    const rows=groups.get(key);
    if(!rows)return null;
    const [qty,portion]=plans.get(kind),chosen=new Map();
    for(const row of rows.sort((a,b)=>a.best.base-b.best.base||b.best.date.localeCompare(a.best.date)||a.r.item.anchor.localeCompare(b.r.item.anchor))){
      if(!chosen.has(row.r.store.id))chosen.set(row.r.store.id,row);
      if(chosen.size===3)break;
    }
    const title='여수 '+key+' '+portion+', 같은 앱의 배달 최소주문금액을 채우는 곳은 어디인가요?';
    const line=({p,date,f,base})=>p.label+' '+won(p.price)+(qty>1?' × '+qty+' = '+won(base):'')+
      ' ('+date+' 가격 확인) · 최소 '+won(f.minimum)+' ('+f.checked+' 확인) · '+
      (base>=f.minimum?'최소금액 충족':won(f.minimum-base)+' 부족');
    const entries=[...chosen.values()];
    const summary=entries.map(({r,best})=>r.store.name+' '+mealLabel(r)+' · '+line(best));
    const body=entries.map(({r,offers,best})=>{
      const {id,name}=r.store,a=r.item.anchor;
      const href='/compare/order/?store='+id+'&amp;menu='+a.slice(0,7)+'_'+a.slice(7)+(qty===2?'&amp;qty=2':'')+'#estimate';
      const rest=offers.filter(o=>o!==best);
      return '<p><a href="/menus/'+id+'/#m-'+a+'">'+escape(r.district+' '+name+' · '+mealLabel(r))+'</a><br>'+
        '<strong>'+escape(line(best))+'</strong><br><a href="'+href+'">수량 '+qty+'개로 계산하고 주문앱 확인 →</a></p>'+
        (rest.length?'<details><summary>'+escape(name)+' 같은 메뉴의 다른 앱 조건</summary>'+
          rest.map(o=>'<p>'+escape(line(o))+'</p>').join('')+'</details>':'');
    }).join('');
    return {desc:title+' '+summary.slice(0,2).join('. ')+'. 배달비 별도.',
      html:'<section class="price-qa" id="meal-examples"><h2>'+escape(title)+'</h2>'+
        '<p>여수맛지도에서 지점별로 확인한 배달 메뉴값 기준입니다. 매장 식사 가격과 다를 수 있습니다.</p>'+body+
        '<p>위 예시는 메뉴값 합계만 비교합니다. 배달비·옵션·할인은 별도이며, 현재 주문 가능 여부와 최종 금액은 주소를 입력한 뒤 해당 앱에서 확인하세요.</p></section>'};
  }
  return {visit,section};
}

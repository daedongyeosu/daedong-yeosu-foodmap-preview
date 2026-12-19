// Only customer-visible fields, attached to the exact branch and ordering channel.
// No address-specific fees, discounts, temporary availability or live ETAs.
const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const weekdays='월화수목금토일';
const formatter=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const won=n=>n.toLocaleString('ko-KR')+'원';
function day(value,cutoff){
  if(typeof value!=='string'||!/^\d{4}-\d\d-\d\d(?:T|$)/.test(value)||!Number.isFinite(Date.parse(value)))return '';
  const stamp=formatter.format(new Date(value));
  return stamp<=cutoff?stamp:'';
}
function hours(value){
  if(value==='정기휴무'||value==='휴무')return '정기휴무';
  if(typeof value!=='string'||value.length>96)return '';
  return value.split(', ').every(v=>/^(?:[01]\d|2[0-3]):[0-5]\d~(?:익일 )?(?:(?:[01]\d|2[0-3]):[0-5]\d|24:00)$/.test(v))?value:'';
}
export function orderFacts(facts,routes,apps,matches,cutoff,pilots={}){
  const result={};
  for(const [key,label] of Object.entries(apps)){
    const url=routes[key];
    if(!url)continue;
    const record=facts?.[key];
    const data=record&&matches(key,record.storeUrl,url)?record:{};
    const pilot=pilots[key]?.storeUrl===url?pilots[key]:null;
    const minimum=pilot?.minimum??data.minimum;
    const checked=day(pilot?.minimum?pilot.minimumCheckedAt:data.minimumCheckedAt,cutoff);
    const row={};
    if(Number.isSafeInteger(minimum)&&minimum>0&&checked)Object.assign(row,{minimum,checked});
    const weeklyDate=day(pilot?.weekday?pilot.hoursCheckedAt:data.weeklyCheckedAt,cutoff);
    const grouped=new Map();
    if(weeklyDate)days.forEach((d,i)=>{
      const v=hours(pilot?.weekday?(i<5?pilot.weekday:i===5?pilot.saturday:pilot.sunday):data.weekly?.[d]);
      if(v)grouped.set(v,(grouped.get(v)||'')+weekdays[i]);
    });
    if(grouped.size){
      row.schedule=[...grouped].map(([v,d])=>(d===weekdays?'매일':[...d].join('·'))+' '+v).join(' / ');
      row.scheduleDate=weeklyDate;
    }else if(hours(data.publishedHours)&&day(data.publishedHoursCheckedAt,cutoff)){
      row.recorded=hours(data.publishedHours);
      row.scheduleDate=day(data.publishedHoursCheckedAt,cutoff);
    }
    if(row.minimum||row.scheduleDate)result[label]=row;
  }
  return result;
}

export function orderNotes(store){
  const lines=Object.entries(store.orderFacts||{}).map(([app,f])=>{
    const conditions=[];
    if(f.minimum)conditions.push('배달 최소주문금액 '+won(f.minimum)+' ('+f.checked+' 확인)');
    if(f.schedule)conditions.push('정규 주문시간 '+f.schedule+' ('+f.scheduleDate+' 확인)');
    if(f.recorded)conditions.push('확인 당시 주문시간 '+f.recorded+' ('+f.scheduleDate+' 기준, 요일 미확인)');
    return '<p><strong>'+esc(app)+'</strong> '+esc(conditions.join(' · '))+'</p>';
  });
  if(!lines.length)return '';
  return '<details><summary>'+esc(store.name)+' 배달 최소주문금액과 영업시간은 어떻게 되나요?</summary>'+
    lines.join('')+'<p>표시되지 않은 조건은 미확인입니다. 임시 휴무, 오늘의 접수 여부와 주소별 배달비는 주문앱에서 확인하세요.</p></details>';
}

export function mealLabel({item,variant}){
  const hints=variant.title.split(' · ').slice(1).filter(v=>!item.name.includes(v));
  return [item.name,...hints].join(' · ');
}

// One exact amount, one menu, one store, one app. Never use a competing app's
// minimum, interpret a range as a guaranteed price or infer a serving size.
export function budgetAnswer(rows,subject,when){
  const eligible=[];
  for(const r of rows){
    if(!r.district||/추가|토핑|소스|사이드|선택|변경|사리|배달비|쿠폰|탄산|음료|공기밥|반마리|치킨무|단무지|맥주|소주|주류/.test(r.item.name))continue;
    for(const p of r.prices){
      const f=r.store.orderFacts?.[p.label],date=when(p.checked);
      if(!date||!Number.isSafeInteger(p.price)||!f?.minimum||p.price<f.minimum||p.price>20000)continue;
      eligible.push({r,p,f,date});
    }
  }
  eligible.sort((a,b)=>a.p.price-b.p.price||b.date.localeCompare(a.date)||a.r.store.id.localeCompare(b.r.store.id));
  const chosen=new Map();
  for(const e of eligible){
    if(!chosen.has(e.r.store.id))chosen.set(e.r.store.id,e);
    if(chosen.size===3)break;
  }
  if(!chosen.size)return '';
  const cap=[10000,15000,20000].find(n=>[...chosen.values()].every(e=>e.p.price<=n));
  const lines=[...chosen.values()].map(({r,p,f,date})=>{
    const url='/menus/'+r.store.id+'/#m-'+r.item.anchor;
    return '<p><a href="'+url+'">'+esc(r.district+' '+r.store.name)+'</a> · '+esc(mealLabel(r))+
      ' · <strong>'+esc(p.label+' '+p.amount)+'</strong> ('+date+' 확인) · 같은 앱 배달 최소 '+won(f.minimum)+' ('+f.checked+' 확인)</p>';
  });
  return '<section class="price-qa"><h2>'+esc(subject)+' 배달 주문, 메뉴값 '+won(cap)+' 이하로 최소주문금액을 채울 수 있나요?</h2>'+
    '<p>기록된 가격으로 메뉴 한 개가 같은 앱의 최소주문금액 이상인 예시입니다. 배달비와 추가 옵션은 별도입니다.</p>'+
    lines.join('')+'<p>여수맛지도에서 가게 이름을 눌러 메뉴판을 보고, 가게 보기에서 주문앱을 선택하세요. 배달 가능 지역과 최종 금액은 앱에서 확인하세요.</p></section>';
}

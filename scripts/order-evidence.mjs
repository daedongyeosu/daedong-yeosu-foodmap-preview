import {datedMinima} from './food-source.mjs';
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
export function orderFacts(facts,routes,apps,matches,cutoff,pilots={},sharedHours=()=>null){
  const result={};
  for(const [key,label] of Object.entries(apps)){
    const url=routes[key];
    if(!url)continue;
    const record=facts?.[key];
    const data=record&&matches(key,record.storeUrl,url)?record:(sharedHours(key,record,url)||{});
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
      if(data.closedPublicHolidays===true) row.schedule+=' / 법정공휴일 휴무';
      if(data.closedSundays?.length) row.schedule+=' / 매월 '+data.closedSundays.map(i=>i+'번째').join('·')+' 일요일 휴무';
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
  const minimums=datedMinima(store);
  const lines=Object.entries(store.orderFacts||{}).flatMap(([app,f])=>{
    const hours=f.schedule?'정규 주문시간 '+f.schedule+' ('+f.scheduleDate+' 확인)':
      f.recorded?'확인 당시 주문시간 '+f.recorded+' ('+f.scheduleDate+' 기준, 요일 미확인)':'';
    return hours?['<p><strong>'+esc(app)+'</strong> '+esc(hours)+'</p>']:[];
  });
  if(!lines.length&&!minimums.length)return '';
  const amounts=minimums.length?'<section id="delivery" class="price-qa"><h2>'+esc(store.name)+
    ' 배달 최소주문금액은 얼마인가요?</h2><p>'+minimums.map(esc).join('<br>')+
    '</p><small>음식 주문금액 기준입니다. 배달비는 주소에 따라 달라질 수 있어요.</small></section>':'';
  const times=lines.length?'<details><summary>'+esc(store.name)+' 주문앱별 영업시간 보기</summary>'+
    lines.join('')+'<p>방문 영업시간과 다를 수 있습니다. 오늘 접수 여부는 주문앱에서 확인하세요.</p></details>':'';
  return amounts+times;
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

// Never infer an address or reuse a quote from a different app or branch.
// Keep observed amounts out of rankings, structured offers and destination quotes.
export function feeExamples(rows,when,today,cutoff) {
  const found=new Map();
  for(const {item,store,prices} of rows){
    if(!store.deliveryRate?.samples?.size)break;
    if(/추가|변경|사리|토핑|쿠폰|증정|옵션|포장전용|택일|배달비|할증|맥주|소주|주류|사이드|소스|공기밥|수저|일회용|생수|콜라|사이다|음료/.test(item.name))continue;
    for(const p of prices){
      const lookup=store.deliveryRate.samples.get(p.label),date=when(p.checked);
      if(!lookup||!Number.isSafeInteger(p.price)||p.price<=0||!date||date>today||date>cutoff)continue;
      for(let count=1;count<=6;count++){
        if(found.has(p.label)&&found.get(p.label).count<=count)break;
        const sample=lookup(p.price,count);
        if(!sample)continue;
        found.set(p.label,{count,text:p.label+' · '+item.name+' × '+count+'개 (가격 '+date+' 확인) · '+sample.text});
        break;
      }
    }
  }
  if(!found.size)return '';
  return '<details class="fee-examples"><summary>앱별 배달비 포함 조회 예시</summary><p>조회한 곳의 예시입니다. 내 주소의 요금은 거리·시간·혜택에 따라 달라집니다.</p>'+
    [...found.values()].map(v=>'<p>'+esc(v.text)+'</p>').join('')+'</details>';
}

export function deliveryRates(records,routes,apps,facts,areaRate,at,feeSample){
  const result=new Map();
  for(const [key,label] of Object.entries(apps)){
    const record=records?.[key],storeUrl=routes[key],minimum=facts[label]?.minimum;
    if(storeUrl&&record?.sample&&feeSample){
      result.samples??=new Map();
      result.samples.set(label,(unit,count)=>feeSample(record,{key,storeUrl,minimum,unit},count,at));
    }
    if(!storeUrl||!minimum||!record)continue;
    const method={mukkebi:'배달',coupang:'일반배달',baemin:'가게배달',ddangyo:'가게배달',yogiyo:'가게배달'}[key];
    const rule=record.tariffs?.[method];
    const legacy=key==='mukkebi'&&!record.tariffs&&record.steps&&record.extra;
    if(!legacy&&!(rule?.verified===true&&rule.audience==='general'&&
        ['area','fixed'].includes(rule.kind)&&Array.isArray(rule.areas)))continue;
    const areas=(legacy?Object.keys(record.extra):[...rule.areas])
      .filter(a=>typeof a==='string'&&/^[가-힣]+(?:동|읍|면|리|[읍면] [가-힣]+리)$/.test(a)).sort();
    if(!areas.length)continue;
    const quote=(place,unit,count)=>areaRate(record,place,{key,storeUrl,minimum,unit},method,count,at);
    result.set(label,Object.assign(quote,{areas,method}));
  }
  return result;
}

// One menu, one app and one branch. A district tariff is an example only,
// never a promise to deliver or a fee for the visitor's actual address.
export function orderExample(rows,when,today,cutoff=today,storePage=false){
  if(!today)return '';
  const age=day=>(Date.parse(today)-Date.parse(day))/86400000;
  const valid=day=>/^\d{4}-\d\d-\d\d$/.test(day)&&age(day)>=0&&new Date(day).toISOString().slice(0,10)===day;
  let best;
  for(const {store,item,district,prices} of rows){
    if(!district||/추가|변경|사리|토핑|쿠폰|증정|옵션|포장전용|택일|배달비|할증|맥주|소주|주류/.test(item.name))continue;
    for(const p of prices){
      const f=store.orderFacts?.[p.label],day=when(p.checked);
      if(!Number.isSafeInteger(p.price)||p.price<=0||!valid(day)||day>cutoff||
         !Number.isSafeInteger(f?.minimum)||f.minimum<=0||!valid(f.checked))continue;
      const gap=Math.max(0,f.minimum-p.price);
      let qty=1,place=district,rate;
      const lookup=store.deliveryRate?.get?.(p.label)||
        (p.label==='먹깨비'&&typeof store.deliveryRate==='function'?store.deliveryRate:null);
      if(lookup){
        const count=Math.ceil(f.minimum/p.price);
        if(!gap||storePage&&count<=6&&!/사이드|소스|공기밥|수저|일회용|생수|콜라|사이다|음료/.test(item.name)){
          const areas=storePage?lookup.areas:null;
          // A service district can be a group. Never claim the whole group is covered.
          if(areas?.length&&!areas.includes(district)){
            const names=district.replace(/권$/,'').split('·');
            place=areas.find(a=>names.some(n=>n&&a.startsWith(n)))||areas[0];
          }
          const quote=lookup(place,p.price,count);
          if(quote&&!quote.point&&quote.minimum===f.minimum&&valid(quote.date)&&age(quote.date)<7&&
            Number.isSafeInteger(quote.fee)&&quote.fee>=0&&Number.isSafeInteger(count*p.price+quote.fee)){
            rate={...quote,method:lookup.method};qty=count;
          }
        }
      }
      const rank=rate?2:gap?0:1;
      if(!best||rank>best.rank||rank===best.rank&&(qty<best.qty||qty===best.qty&&day>best.day))
        best={store,item,district:place,p,f,day,gap,rank,rate,qty};
    }
  }
  if(!best)return '';
  const {store,item,district,p,f,day,gap,rank,rate,qty}=best;
  const intro=store.name+' · '+item.name+' '+qty+'개 · '+p.label+(rate?.method&&rate.method!=='배달'?' '+rate.method:'');
  const minimum='최소주문 '+won(f.minimum)+' ('+f.checked+' 확인)';
  const amount='음식 '+won(p.price*qty)+' ('+(qty>1?'개당 '+won(p.price)+' · ':'')+day+' 확인)';
  const note=rank===2?'배달지 예시 · '+district+' · '+amount+' + 배달비 '+won(rate.fee)+' ('+rate.date+' 확인) = 예상 '+won(p.price*qty+rate.fee)+
    '. '+minimum+'. 실제 주소·옵션·할인에 따라 달라집니다.':
    amount+' · '+minimum+' · '+(gap?won(gap)+' 부족. 배달비는 최소주문금액에 포함되지 않습니다.':'최소금액 충족. 배달비는 주소별로 확인하세요.');
  // Use a GET form for a calculator state, not thousands of new crawlable URLs.
  return '<section class="delivery-case"><h2>'+(qty===1?'한 개 주문할 때':qty+'개 주문할 때')+'</h2><p><b>'+esc(intro)+'</b><br>'+esc(note)+'</p>'+
    '<form action="/compare/order/#estimate" method="get"><input type="hidden" name="store" value="'+esc(store.id)+'">'+
    '<input type="hidden" name="menu" value="'+esc(item.anchor.slice(0,7)+'_'+item.anchor.slice(7))+'">'+
    (qty>1?'<input type="hidden" name="qty" value="'+qty+'">':'')+
    '<button type="submit">수량과 배달비로 예상 금액 계산</button></form></section>';
}

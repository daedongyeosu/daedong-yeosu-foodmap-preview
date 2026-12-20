// All amounts are won. Unknown fees, hours or missing thresholds are never zero.
export const providers={
  '배민':['baemin','www.baemin.com'],
  '먹깨비':['mukkebi','app.mukkebi.com'],
  '땡겨요':['ddangyo','fdofd.ddangyo.com'],
  '쿠팡이츠':['coupang','web.coupangeats.com'],
  '요기요':['yogiyo','yogiyo.airbridge.io']
};
export function menuRoute(app,raw,android){
  if(typeof raw!=='string'||!Object.hasOwn(providers,app))return false;
  try{
    const u=new URL(raw);
    if(u.origin!=='https://'+providers[app][1]||u.username||u.password||u.hash)return false;
    const q=k=>u.searchParams.get(k),digits=k=>/^\d+$/.test(q(k));
    if(app==='먹깨비')return /^\/store\/\d+\/menu\/\d+$/.test(u.pathname)&&!u.search;
    if(app==='배민')return u.pathname.startsWith('/shopDetail/')&&digits('menuDetail_menuNo')&&digits('menuDetail_shopNo')&&q('shopDetail_shopNo')===q('menuDetail_shopNo');
    if(!android)return false;
    if(app==='땡겨요')return u.pathname==='/gateway2.html'&&digits('patsto_no')&&digits('menu_id');
    if(app==='쿠팡이츠')return u.pathname==='/share'&&digits('storeId')&&digits('dishId');
    return app==='요기요'&&u.pathname.startsWith('/push.page/')&&digits('shop_id')&&digits('menu_id');
  }catch{return false}
}
export function estimate(price,count,minimum,fee,extras,discount){
  const int=(v,limit)=>/^\d{1,9}$/.test(String(v))&&Number(v)<=limit;
  if(!int(price,999999999)||!Number(price)||!int(count,99)||!Number(count))return null;
  const base=price*count;
  const gap=Number.isSafeInteger(minimum)&&minimum>0?Math.max(0,minimum-base):null;
  let total=null;
  if(gap===0&&[fee,extras,discount].every(v=>int(v,999999999))){
    const n=base+Number(fee)+Number(extras)-Number(discount);
    if(n>=0)total=n;
  }
  return {base,gap,total};
}
const week='일월화수목금토';
function period(v){
  const m=/^(\d\d):(\d\d)~(익일 )?(\d\d):(\d\d)$/.exec(v);
  if(!m)return null;
  const from=60*Number(m[1])+Number(m[2]),to=60*Number(m[4])+Number(m[5])+(m[3]?1440:0);
  return from<1440&&to>from&&to-from<=1440&&Number(m[2])<60&&Number(m[5])<60?[from,to]:null;
}
export function scheduled(schedule,now=new Date()){
  if(!schedule)return null;
  const kst=new Date(now.getTime()+32400000),day=kst.getUTCDay(),minute=kst.getUTCHours()*60+kst.getUTCMinutes();
  function covers(d,t){
    const line=schedule.split(' / ').find(s=>{
      const days=s.split(' ')[0];
      return days==='매일'||days.split('·').includes(week[d]);
    });
    if(!line)return null;
    const times=line.slice(line.indexOf(' ')+1);
    if(times==='정기휴무')return false;
    const intervals=times.split(', ').map(period);
    if(intervals.some(p=>!p))return null;
    return intervals.some(([a,b])=>t>=a&&t<b);
  }
  const today=covers(day,minute),previous=covers((day+6)%7,1440+minute);
  if(today||previous)return true;
  return today===false&&previous===false?false:null;
}
export function spread(offers){
  const exact=offers.filter(o=>Number.isSafeInteger(o.price)&&o.price>0&&o.checked);
  if(new Set(exact.map(o=>o.app)).size<2)return null;
  const prices=exact.map(o=>o.price);
  return Math.max(...prices)-Math.min(...prices);
}

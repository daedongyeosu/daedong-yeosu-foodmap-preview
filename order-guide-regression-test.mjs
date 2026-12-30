import assert from 'node:assert/strict';
import fs from 'node:fs';
import {menuRoute,spread,estimate,scheduled} from './menus/order-logic.js';
import {offerRef,publishOffers,storeGuide} from './scripts/order-guide.mjs';
import {when,price,area,comparisons} from './scripts/compare-search.mjs';
const one={app:'먹깨비',price:12000,checked:'2026-12-01'},two={...one,app:'요기요',price:15000};
assert.equal(spread([one,two]),3000);
assert.equal(spread([one,{...one,price:9000}]),null);
assert.equal(spread([one,{...two,checked:null}]),null);
assert.equal(spread([one,{...two,price:null,minPrice:10}]),null);
assert.equal(estimate(9000,1,12000,1000,0,0).gap,3000);
assert.equal(estimate(9000,1,12000,1000,3000,0).total,null);
assert.equal(estimate(9000,2,12000,1000,3000,500).total,21500);
assert.equal(estimate(9000,1,null,0,0,0).total,null);
assert.equal(estimate(9000,1,9000,'0','0','0').total,9000);
for(const invalid of ['',-1,'1.3',null,1e12])assert.equal(estimate(9000,1,9000,invalid,0,0).total,null);
for(const q of [0,-1,100,'','1.5'])assert.equal(estimate(9000,q,100,0,0,0),null);
const week='월 20:00~익일 02:00 / 화 정기휴무';
assert.equal(scheduled(week,new Date('2026-12-14T16:59:00Z')),true);
assert.equal(scheduled(week,new Date('2026-12-14T17:00:00Z')),false);
assert.equal(scheduled('매일 10:00~14:00, 17:00~24:00',new Date('2026-12-14T06:00:00Z')),false);
assert.equal(scheduled('매일 10:00~14:00, 17:00~24:00',new Date('2026-12-14T08:00:00Z')),true);
assert.equal(scheduled('일 정기휴무',new Date('2026-12-14T16:59:00Z')),null);
assert.equal(scheduled(''),null);
const raw='https://app.mukkebi.com/store/123/menu/456';
assert(menuRoute('먹깨비',raw,false));
for(const other of [raw+'?redirect=x','http://app.mukkebi.com/store/1/menu/2','https://app.mukkebi.com.invalid/store/1/menu/2','https://x@app.mukkebi.com/store/1/menu/2','javascript:void(0)'])assert(!menuRoute('먹깨비',other,true));
assert.equal(offerRef('먹깨비',raw,false),undefined);
const android='https://web.coupangeats.com/share?storeId=10&dishId=1';
assert(menuRoute('쿠팡이츠',android,true)&&!menuRoute('쿠팡이츠',android,false));
const catalog=['학동','여서동'].map((district,i)=>({
  store:{id:'000000000000000'+i,district,name:'가게 <'+i+'>',phone:'private',routes:{mukkebi:raw}},
  items:[{name:'치킨',anchor:'1234567890abc1',description:'private',offers:[
    {label:'먹깨비',amount:'12,000원',checked:'2026. 12. 1.',ref:offerRef('먹깨비',raw,true)},
    {label:'요기요',amount:'15,000원',checked:'2026. 12. 2.'}]}]
}));
const files=new Map();
const guide=publishOffers(catalog,'2026-12-20',(p,s)=>files.set(p,s),{when,price,area});
assert.equal(guide.comparable,2);assert.equal(guide.different,2);assert.equal(guide.linked,2);
assert.equal(files.size,3);
for(const data of files.values())assert.doesNotMatch(data,/(?:https?:\/\/|private)/i);
const example=JSON.parse(files.get('0000000000000000/offers.json'));
assert.equal(example.menus[0].difference,3000);
assert.equal(example.menus[0].offers[0].checked,'2026-12-01');
assert(storeGuide(example.id,example.menus).includes('3,000원 차이'));
assert(storeGuide(example.id,example.menus).includes('menu=1234567_890abc1#estimate'));
for(const preview of [true,false]){
  const pages=comparisons(catalog,preview,new Map(),[],[],guide);
  assert(pages.get('').includes('/compare/order/'));
  assert(pages.get('order').includes(guide.hash)&&pages.get('order').includes('3,000원'));
  assert(!pages.get('order').includes('<0>'));
  for (const slug of ['jjajang','gimbap','chicken']) assert(pages.get('order').includes('https://mcp.daedongmap.com/yeosu/'+slug+'/'));
  assert.equal(pages.get('order').includes('noindex,follow'),preview);
}
for(const f of ['order-tools.js','order-api.html','order-guide.css'])assert(fs.statSync(new URL('./menus/'+f,import.meta.url)).size>0);
console.log('PASS order comparison, minimums, fee inputs, schedules, public API, deep links and price guide');

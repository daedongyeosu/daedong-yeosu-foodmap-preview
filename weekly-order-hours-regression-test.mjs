import fs from 'node:fs';
import assert from 'node:assert/strict';
import {orderFacts} from './scripts/order-evidence.mjs';

const source = file => fs.readFileSync(file, 'utf8');
const core = source('rc3-fixes.js');
const api = source('data-api.js');
const part = (s, start, stop) => {
  const i = s.indexOf(start), j = s.indexOf(stop, i);
  assert.ok(i >= 0 && j > i);
  return s.slice(i, j);
};
const [today, display, week] = Function('routeFor', 'escapeHtml',
  part(core,'const RC3_BONJUK_DELIVERY_DETAILS =','function rc3StoreOrderDetailsMarkup(') +
  'return [rc3StoreOrderDetails,rc3HoursLine,rc3WeekMarkup]')((store,key)=>store[key],String);
const shared = Function(part(api,'function sharedCoupangHours(', api.includes('function withPublicOrderRoutes(')
  ? 'function withPublicOrderRoutes(' : 'async function withReviewDeliveryConditions(') + 'return sharedCoupangHours;')();
const cp = JSON.parse(source('data/delivery-store-order-conditions/7.json')).stores['7a01cce02afa8141'].coupang;
const url = 'https://web.coupangeats.com/share?storeId=851918&dishId&key=changed';
const hours = shared('coupang', cp, url);
assert.deepEqual(Object.keys(hours).sort(), ['minimum','minimumCheckedAt','weekly','weeklyCheckedAt']);
for (const bad of [url.replace('851918','851919'),url+'&storeId=851918',url+'&dishId=1',url.replace('web.','other.'),url.replace('https:','http:')]) {
  assert.equal(shared('coupang',cp,bad),null);
}
assert.equal(shared('baemin',cp,url),null);
assert.equal(hours.minimum,cp.minimum);
const onlyMin = {...cp,weekly:null,observedFees:[{amount:3000}]};
assert.deepEqual(shared('coupang',onlyMin,url),{minimum:cp.minimum,minimumCheckedAt:cp.minimumCheckedAt});
assert.equal(shared('coupang',{...onlyMin,minimumCheckedAt:null},url),null);
const merge = Function(part(api,'function publicMukkebiStoreId(',api.includes('function withPublicOrderRoutes(')
  ? 'function withPublicOrderRoutes(' : 'async function withReviewDeliveryConditions(') + 'return mergedOrderHours;')();
const primary = {routes:[{key:'coupang',url:cp.storeUrl,deliveryConditions:hours}]};
const alias = {key:'coupang',url,deliveryConditions:{minimum:7000}};
const combined = merge(primary,alias);
assert.equal(combined.url,alias.url);
assert.equal(merge(primary,{...alias,deliveryConditions:{weekly:cp.weekly}}).deliveryConditions.minimum,cp.minimum);
assert.equal(merge(primary,{...alias,deliveryConditions:null,enabled:false}).deliveryConditions,null);
assert.equal(combined.deliveryConditions.minimum,7000);
assert.deepEqual(combined.deliveryConditions.weekly,cp.weekly);
assert.equal(merge(primary,{...alias,url:url.replace('851918','851919')}).deliveryConditions.weekly,undefined);
const obj = facts => ({coupang:{url,deliveryConditions:facts}});
assert.equal(today(obj(hours),'coupang',Date.parse('2026-12-25T15:00:00Z')).hours,'09:30~21:00');
assert.equal(today(obj(hours),'coupang',Date.parse('2026-12-27T15:00:00Z')).hours,'11:00~21:00');
assert.equal(today(obj(hours),'mukkebi'),null);
assert.equal((week(obj(hours)).match(/<dt>/g)||[]).length,7);
const special = obj({...hours,closedPublicHolidays:true});
assert.match(week(special),/법정공휴일 휴무/);
assert.match(display(today(special,'coupang')), /법정공휴일 휴무/);
assert.doesNotMatch(week(obj(hours)),/법정공휴일 휴무/);
const late = obj({weekly:{Mon:'16:00~익일 02:00',Tue:'정기휴무'},publishedHours:'11:00~15:00'});
assert.match(display(today(late,'coupang',Date.parse('2026-12-28T16:59Z'))),/전날 영업 02:00까지/);
assert.equal(today(late,'coupang',Date.parse('2026-12-28T17:00Z')).carry,'');
assert.equal(today(late,'coupang',Date.parse('2026-12-30T00:00Z')).hours,null);
assert.match(display(today(obj({publishedHours:'11:00~15:00'}),'coupang')),/요일 미확인/);
const sunday = JSON.parse(source('data/delivery-store-order-conditions/e.json')).stores['efe3a74638922e58'].ddangyo;
for (const [day,value] of [['03','정기휴무'],['10','16:00~23:00'],['17','정기휴무'],['24','16:00~23:00'],['31','16:00~23:00']]) {
  assert.equal(today({ddangyo:{deliveryConditions:sunday}},'ddangyo',Date.parse('2027-01-'+day+'T00:00Z')).hours,value);
}
const facts=orderFacts({coupang:cp,ddangyo:sunday},{coupang:url,ddangyo:sunday.storeUrl},
  {coupang:'쿠팡이츠',ddangyo:'땡겨요'},(key,a,b)=>a===b,'2099-01-01',{},shared);
assert.ok(facts['쿠팡이츠'].schedule && facts['쿠팡이츠'].minimum === cp.minimum);
assert.match(facts['땡겨요'].schedule,/1번째·3번째 일요일 휴무/);
console.log('Weekly hours by verified store, channel and Korean day: PASS');

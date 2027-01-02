import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {webcrypto} from 'node:crypto';
import vm from 'node:vm';
const code=readFileSync('search-path.js','utf8');
const html=readFileSync('index.html','utf8');
assert(html.indexOf('search-path.js?v=')>html.indexOf('app.js?v='));
assert(html.indexOf('search-path.js?v=')<html.indexOf('store-service-info.js?v='));
const queries=[], requests=[];
let time=0;
class View {
  childNodes=[];
  dataset={};
  hidden=false;
  isConnected=true;
  replaceChildren(){this.childNodes=[]}
  append(el){this.childNodes.push(el)}
  prepend(){}
  addEventListener(type,fn){this[type]=fn}
  querySelector(s){if(s==='[data-search-feedback]')return field;return this.childNodes[0]}
  closest(){return null}
}
const finder=new View(), field=new View();
const domain='https://example.test';
let excluded=false;
const context={
  ANALYTICS_ENDPOINT:domain+'/api/events', ACTIVE_REGION:{code:'yeosu'},
  location:{hostname:'daedongmap.com',protocol:'https:'}, analyticsOwnerExcluded:()=>excluded,
  crypto:webcrypto,Date:{now:()=>time}, URL,
  document:{querySelector:()=>finder,visibilityState:'visible',createElement:()=>new View()},
  fetch:async(url,opts)=>{requests.push({url,opts,...JSON.parse(opts.body)});return {ok:true}},
  setTimeout:(fn,ms)=>{queries.push({fn,ms});return queries.length},
  clearTimeout:id=>{if(id)queries[id-1].off=true}
};
vm.runInNewContext(code,context);
const path=context.daedongSearchPath, storeId='12345678abcfdeff';
const entries=[{storeId,store:{name:'테스트가게'},areas:['여서동']}];
const events=()=>requests.map(r=>r.event);
const settle=()=>{for(const q of queries)if(!q.off){q.off=true;q.fn()}};
path.input('짜');path.results('짜',entries,true,false);
path.input('짜장면 여수 기밀 01012345678');
path.results('짜',entries,true,false);
settle();assert.equal(requests.length,0);
path.results('짜장면 여수 기밀 01012345678',entries,true,false);
assert.equal(requests.length,0);
settle();
path.results('짜장면 여수 기밀 01012345678',entries,true,false);
path.pick(storeId);path.opened('wrong');path.order(storeId,'mukkebi');
assert.deepEqual(events(),['search']);
path.opened(storeId);path.opened(storeId);
const cmp=new View();
const linked={linked:true},short={reason:'1,000원 더 담아야 해요'};
path.compare(cmp,'wrong',[linked],[short]);
path.compare(cmp,storeId,[{linked:false}],[short]);
path.compare(cmp,storeId,[{linked:true,reference:true}],[short]);
path.compare(cmp,storeId,[linked,linked],[short,{}]);
path.compare(cmp,storeId,[linked,linked],[short,{}]);
path.compare(cmp,storeId,[linked,linked],[short,short]);
path.order('wrong','mukkebi');path.order(storeId,'phone');
assert.deepEqual(events(),['search','store_open','partial_minimum','minimum']);
const reason=field.childNodes[0].click;
const choice={target:{closest:()=>({dataset:{searchReason:'delivery'}})}};
await reason(choice);await reason(choice);
path.order(storeId,'ddangyo');
assert.equal(path.onFailure('other'),undefined);
const onFailure=path.onFailure('ddangyo');
onFailure();onFailure();
assert.deepEqual(events(),['search','store_open','partial_minimum','minimum','reason','order_click','link_failed']);
assert.equal(requests[4].reason,'delivery');
assert.equal(new Set(requests.map(r=>r.flow)).size,1);
for(const {opts,url,topic,flow} of requests){
  assert.equal(url,domain+'/api/search-path');assert.equal(topic,'짜장면');assert.match(flow,/^[\da-f]{32}$/);
  assert.equal(opts.referrerPolicy,'no-referrer'); assert.equal(opts.credentials,'omit');
  assert(!/010123|기밀|여수|테스트가게|12345678abcfdeff/.test(opts.body));
}
path.input('모르는메뉴',true);path.results('모르는메뉴',[],false,false);
settle();assert.equal(requests.length,7);
path.results('모르는메뉴',[],true,false);
onFailure();
assert.equal(requests.at(-1).topic,'기타');assert.equal(requests.at(-1).event,'no_result');
assert.notEqual(requests[0].flow,requests.at(-1).flow);
path.input('테스트 가게',true);path.results('테스트 가게',entries,true,false);
assert.equal(requests.at(-1).storeId,storeId);assert.equal(requests.at(-1).topic,'가게명');
time+=1800001;path.pick(storeId);path.opened(storeId);assert.equal(requests.length,9);
for (const where of ['owner','preview','other-region']){
  excluded=where==='owner';
  context.location.hostname=where==='preview'?'preview.daedongmap.com':'daedongmap.com';
  context.ACTIVE_REGION.code=where==='other-region'?'goheung':'yeosu';
  path.reset();path.input('국밥',true);path.results('국밥',entries,true,false);
}
assert.equal(requests.length,9);
excluded=false;
context.ACTIVE_REGION.code='yeosu';
path.reset();path.input('짜장면',true);path.results('짜장면',[],true,false);
path.pick(storeId);path.opened(storeId);
assert.deepEqual(events().slice(9),['no_result']);
path.results('짜장면',entries,true,false);
path.pick(storeId);path.opened(storeId);path.order(storeId,'ddangyo');
path.results('짜장면',[],true,false);path.results('짜장면',entries,true,false);
path.pick(storeId);path.opened(storeId);path.order(storeId,'ddangyo');
assert.deepEqual(events().slice(9),['no_result','store_open','order_click']);
assert.equal(new Set(requests.slice(9).map(r=>r.flow)).size,1);
console.log('검색별 중복 방지·확인 대기·최소 주문·선택 응답·연결 오류·개인정보 최소화·미리보기 격리 검사 통과');

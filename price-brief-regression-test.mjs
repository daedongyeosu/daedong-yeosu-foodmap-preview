import assert from 'node:assert/strict';
import {priceBrief} from './scripts/price-brief.mjs';
import {publishOffers} from './scripts/order-guide.mjs';
import {when,price,area} from './scripts/compare-search.mjs';
import {caption} from './menus/price-actions.js';

function make(date,history=[],count=6){
  const catalog=Array.from({length:count},(_,i)=>{
    const n=i<3?9000:11000;
    const offers=[{label:'배민',amount:n.toLocaleString('ko-KR')+'원',checked:'2026. 12. 18.'},
      {label:'먹깨비',amount:(n+1000).toLocaleString('ko-KR')+'원',checked:'2026. 12. 19.'}];
    return {store:{id:i.toString(16).padStart(16,'a'),district:i<3?'여서동':'학동',name:'검증 <가게> '+i,
      orderFacts:{'먹깨비':{minimum:14000,checked:'2026-12-18'}}},
      items:[{anchor:'a'.repeat(14),name:'돼지국밥',offers},
        {anchor:'b'.repeat(14),name:'돈까스',offers:[{...offers[0],amount:'4,000~9,000원'},{...offers[1],checked:null}]}]};
  });
  const files=new Map(),save=(name,content)=>files.set(name,content);
  const brief=priceBrief(date,history);
  publishOffers(catalog,date,save,{when,price,area},brief);
  const html=brief.finish(save);
  return {html,days:JSON.parse(files.get('price-days.json'))};
}
const first=make('2026-12-20');
assert.match(first.html,/여서동 · 90\.5/);
assert.match(first.html,/학동 · 109\.5/);
assert.match(first.html,/먹깨비 최소주문 평균 · 3곳/);
assert.match(first.html,/최대 1,000원 차이/);
assert.doesNotMatch(first.html,/전날 대비|<가게>|돈까스/);
const second=make('2026-12-21',first.days);
assert.match(second.html,/전날 대비 0\.0p/);
assert.equal(second.days.length,2);
assert.notEqual(first.html.match(/data-card="[^"]+/)[0],second.html.match(/data-card="[^"]+/)[0]);
assert.equal(make('2026-12-21',second.days).days.length,2);
assert.doesNotMatch(make('2027-02-02',first.days).html,/data-card=|여서동 ·|전날 대비/);
assert.doesNotMatch(make('2026-12-20',[],2).html,/최소주문 평균|여서동 · 100/);
const msg=caption({name:'가게',menu:'국밥',gap:1000,offers:[{app:'배민',price:9000,checked:'2026-12-18'},{app:'먹깨비',price:10000,checked:'2026-12-19'}]});
assert.match(msg,/배민 9,000원/);
assert.match(msg,/메뉴값 차이 1,000원 · 배달비·옵션·할인 제외/);
console.log('PASS price brief, sample limits, dates, menu sharing and index history');

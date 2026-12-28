import assert from 'node:assert/strict';
import {priceStudy,sameDay,portionGuide} from './scripts/price-study.mjs';
import {priceDirectory} from './scripts/build-search-menus.mjs';
const date='2026-12-28',anchor='123456789abcde';
const a={app:'먹깨비',price:10000,checked:date},b={app:'배민',price:11500,checked:date};
for(const invalid of [{...b,checked:'2026-12-27'},{...b,app:a.app},{...b,price:null},{...b,price:undefined}]){
  assert(!sameDay([a,invalid],date));
}
for(const day of ['2026-11-28','2026-11-31','2026-12-29','']){
  assert(!sameDay([a,b].map(o=>({...o,checked:day})),date));
}
assert.equal(sameDay([b,a,{app:'기타',price:13000,checked:'2026-12-27'}],date).gap,1500);
const store={id:'1234567890abcdef',name:'<가게>',orderFacts:{먹깨비:{minimum:15000,checked:date}}};
const item={name:'김밥',anchor};
const study=priceStudy(date);
assert.equal(study.finish(),null);
for(const price of [10000,10999,11000,11500])study.add(store,{...item,offers:[a,{...b,price}]},'학동');
const result=study.finish();
for(const s of ['같은 가격 1개','1원부터 999원 차이 1개','1,000원 이상 차이 2개','&lt;가게&gt;','qty=2#estimate'])assert(result.html.includes(s),s);
const row={store,item,prices:[{label:a.app,price:10000,checked:date}]};
assert(!portionGuide([row],s=>s,date));
const guide=portionGuide([row,{...row,store:{...store,id:'b'.repeat(16)}}],s=>s,date);
for(const s of ['5,000원 부족','qty=2#estimate','20,000원','&lt;가게&gt;'])assert(guide.includes(s));
const links={districts:[],foods:[],study:result},home='<!-- price-directory:start --><!-- price-directory:end -->';
const report=priceDirectory(home,new Map([['order',true]]),links);
assert(report.includes('4개 중 3개')&&report.includes('#field-report'));
assert(!priceDirectory(report,new Map(),links).includes('field-report'));
console.log('PASS same-day study, branch minimums, quantity links and fallback');

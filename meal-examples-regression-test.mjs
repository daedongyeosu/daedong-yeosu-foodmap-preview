import assert from 'node:assert/strict';
import {mealExamples} from './scripts/meal-examples.mjs';
import {food,when,comparisons} from './scripts/compare-search.mjs';

const f={minimum:15000,checked:'2026-10-04'};
const a={label:'먹깨비',amount:'7,500원',price:7500,checked:'2026. 12. 11.'};
const b={...a,label:'쿠팡이츠'};
const store={id:'a000000bcdef1234',district:'학동',name:'치킨 <본점>',orderFacts:{먹깨비:f,쿠팡이츠:{...f,minimum:18000}}};
function row(name,prices=[a,b],shop=store){
  return {store:shop,district:shop.district,item:{anchor:'123456789abcde',name,offers:prices},variant:{title:name},dish:food(name),prices};
}
function check(rows,kind='짜장면',district='학동'){
  const m=mealExamples(when,'2026-12-20');
  for(const r of rows)m.visit(r);
  return m.section(kind,district)?.html||'';
}
const test=row('짜장면');
const html=check([test,test]);
assert.match(html,/7,500원 × 2 = 15,000원 .*2026-12-11 가격 확인.*15,000원 \(2026-10-04 확인\) · 최소금액 충족/);
assert.match(html,/쿠팡이츠 .*3,000원 부족/);
assert(html.includes('&amp;menu=1234567_89abcde&amp;qty=2#estimate')&&!html.includes('<본점>'));
assert.equal(html.split('최소금액 충족').length,2);
assert.equal(check([test],'짜장면','여서동'),'');
for(const edit of [{price:7499},{price:undefined,minPrice:8000},{label:'배민'},{checked:''},{checked:'2027. 1. 1.'},{checked:'2026. 2. 30.'}])
  assert.equal(check([row('짜장면',[{...a,...edit}])]),'');
const whole={...a,price:17000,amount:'17,000원'};
for(const n of ['후라이드치킨','통닭 반마리','통닭한마리+콜라','치킨한마리세트','치킨한마리반','두마리치킨한마리','치킨무 추가'])
  assert.equal(check([row(n,[whole])],'치킨'),'');
assert.equal(check([row('통닭 한마리',[{...whole,price:20001}])],'치킨'),'');
const catalog=[store,{...store,id:'b000000bcdef1234'}].map(s=>({store:s,items:[
  row('후라이드치킨',[{...a,amount:'11,000원'}]).item,{...row('순살후라이드치킨 한마리',[whole]).item,anchor:'abcde123456789'}]}));
const pages=comparisons(catalog,false,new Map(),[],[],{date:'2026-12-20',chosen:[]});
assert(!pages.get('chicken').includes('id="meal-examples"'));
const guide={date:'2026-12-20',chosen:catalog.map(({store:s})=>({...s,menu:'치킨',anchor:'abcde123456789',offers:[{app:'먹깨비',price:17000,checked:'2026-12-11'}],difference:1000,low:17000})),stores:2,comparable:2,different:2};
const published=comparisons(catalog,false,new Map(),[],[],guide);
for(const page of [published.get('chicken'),[...published.values()].find(p=>p.includes('<h1>여수 학동 치킨 가격 비교</h1>'))]){
  assert(page.includes('id="meal-examples"')&&page.includes('순살후라이드치킨 한마리')&&page.includes('11,000원'));
  assert(page.includes('menu=abcde12_3456789#estimate')&&!page.includes('qty=2'));
}
console.log('PASS quantity, app, branch, date, size and cheapest-item separation');

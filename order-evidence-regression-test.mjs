import assert from 'node:assert/strict';
import {orderFacts,orderNotes,budgetAnswer} from './scripts/order-evidence.mjs';
import {comparisons,when} from './scripts/compare-search.mjs';
import {renderMenu} from './scripts/build-search-menus.mjs';
const apps={baemin:'배민',yogiyo:'요기요',ddangyo:'땡겨요'};
const sample={storeUrl:'https://s.baemin.com/store',minimum:15000,minimumCheckedAt:'2026-12-16T16:30:00Z',
  weekly:{Mon:'11:00~익일 01:00',Tue:'정기휴무',Sun:'<invalid>'},weeklyCheckedAt:'2026-12-13',
  deliveryFee:8888,discount:3333};
const facts=orderFacts({baemin:sample,yogiyo:sample,ddangyo:sample},
  {baemin:sample.storeUrl,yogiyo:'another'},apps,(_,a,b)=>a===b,'2026-12-20');
assert.deepEqual(Object.keys(facts),['배민']);
assert.equal(facts.배민.checked,'2026-12-17');
const store={id:'abcd1234abcd1234',district:'학동',name:'학동 & 치킨',orderFacts:facts};
const html=orderNotes(store);
assert.match(html,/15,000원 \(2026-12-17 확인\)/);
assert.match(html,/월 11:00~익일 01:00 \/ 화 정기휴무/);
assert.doesNotMatch(html,/invalid|8888|3333|https:|영업 중/);
assert.equal(orderNotes({}),'');
const stale={...sample,minimumCheckedAt:'2030-01-01',weeklyCheckedAt:''};
assert.deepEqual(orderFacts({baemin:stale},{baemin:sample.storeUrl},apps,()=>true,'2026-12-20'),{});
const good={price:16000,amount:'16,000원',label:'배민',checked:'2026. 12. 14.'};
const item={anchor:'0101abcdef1234',name:'후라이드치킨',category:'치킨',offers:[good]};
const row={store,variant:{title:item.name},district:'학동',item,prices:[good]};
const answer=rows=>budgetAnswer(rows,'여수 학동 치킨',when);
assert.match(answer([row]),/배민 16,000원/);
assert.match(answer([{...row,variant:{title:'치킨 · 대'}}]),/후라이드치킨 · 대/);
assert.equal((answer([row,row]).match(/<a href=/g)||[]).length,1);
for(const edit of [{price:14000},{price:21000},{price:null},{label:'땡겨요'},{checked:''}]){
  assert.equal(answer([{...row,prices:[{...good,...edit}]}]),'');
}
assert.equal(answer([{...row,item:{...item,name:'치킨무 추가'}}]),'');
const doc=renderMenu(store,[item],'2026-12-20');
assert(doc.includes('정규 주문시간')&&doc.includes('학동 &amp; 치킨'));
assert(!doc.includes('s.baemin.com'));
assert.equal(renderMenu(store,[item],'2026-12-20',false,true),
  renderMenu({...store,orderFacts:{}},[item],'2026-12-20',false,true));
const pages=comparisons([store,{...store,id:'abcd1234abcd1235',name:'치킨 두번째'}].map(s=>({store:s,items:[item]})),false);
for(const prefix of ['area-','local-','chicken']){
  const entry=[...pages].find(([slug])=>slug.startsWith(prefix));
  assert(entry?.[1].includes('최소주문금액을 채울 수 있나요?'),prefix);
  assert(entry[1].includes('/menus/'+store.id+'/#m-'+item.anchor));
}
console.log('PASS verified branch conditions, app minimum, dated prices, budget examples and original fingerprints');

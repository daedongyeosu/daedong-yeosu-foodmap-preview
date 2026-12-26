import assert from 'node:assert/strict';
import {comparisons} from './scripts/compare-search.mjs';
import {renderMenu} from './scripts/build-search-menus.mjs';
import {orderExample} from './scripts/order-evidence.mjs';

const store={name:'시험 & 가게',id:'ab'.repeat(8),district:'학동',category:'분식',
  orderFacts:{먹깨비:{minimum:12000,checked:'2026-12-19'},배민:{minimum:18000,checked:'2026-12-14'}}};
const item={anchor:'ab'.repeat(7),name:'김치찌개',offers:[{label:'먹깨비',amount:'13,000원',checked:'2026. 12. 19.'}]};
const when=()=> '2026-12-19';
assert.equal(orderExample([{store,district:'학동',item,prices:[{label:'먹깨비',price:13000}]}],when,'2026-12-26','2026-12-18'),'');
const fee={fee:2000,date:'2026-12-21',minimum:12000};
function example(patch={},rate=fee){
  return orderExample([{store:{...store,deliveryRate:()=>rate},district:'학동',item,prices:[{label:'먹깨비',price:13000,...patch}]}],when,'2026-12-26');
}
assert.match(example(),/학동.*13,000원.*2,000원.*15,000원/);
assert.match(example(),/시험 &amp; 가게/);
assert.match(example(),/2026-12-21/);
assert.match(example({}, {...fee,fee:0}),/배달비 0원/);
assert.match(example({label:'배민'}),/5,000원 부족/);
assert.match(example({price:11000}),/1,000원 부족/);
for(const bad of [null,{...fee,minimum:15000},{...fee,point:true},{...fee,fee:undefined},
  {...fee,date:'2026-12-19'},{...fee,date:'2026-12-27'}])assert.doesNotMatch(example({},bad),/15,000원/);
assert.equal(example({price:undefined,minPrice:11000,maxPrice:13000}),'');
assert.equal(example({label:'요기요'}),'');
const catalog=[{store,items:[item]},{store:{...store,name:'둘째',id:'bc'.repeat(8)},items:[item]},
 {store:{...store,name:'다른 동',id:'cd'.repeat(8),district:'여서동'},items:[item]}];
const map=new Map();
const pages=comparisons(catalog,false,new Map(),[],[],undefined,undefined,new Map(),null,new Map(),map);
const path=map.get('학동');
assert.ok(path);
const area=pages.get(path.split('/')[2]);
assert.ok(area.includes('id="district-shops"')&&area.includes('시험 &amp; 가게')&&area.includes('둘째'));
assert.ok(!area.includes('다른 동'));
assert.ok(renderMenu({...store,districtPath:path},[item],'2026-12-26').includes(path+'#district-shops'));
console.log('PASS district menus, price dates, minimum gaps and conditional delivery examples');
const portions=catalog.map(({store},i)=>({store,items:['탕수육 소','탕수육 대','비빔밥+만두']
  .map((name,j)=>({...item,name,anchor:String(100+i*10+j).padStart(14,'a')}))}));
const locals=[];
const compare=comparisons(portions,false,new Map(),[],locals);
const pathFor=name=>locals.find(([label])=>label==='학동 '+name)?.[1];
const small=compare.get(pathFor('탕수육(소)').split('/')[2]);
assert.ok(small.includes('href="'+pathFor('탕수육(대)')+'"')&&small.includes('공통 2곳'));
assert.ok(!small.includes('다른 동'));
console.log('PASS related comparisons limited to common branches and distinct dishes');

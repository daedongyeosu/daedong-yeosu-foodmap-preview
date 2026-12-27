import assert from 'node:assert/strict';
import {comparisons} from './scripts/compare-search.mjs';
import {renderMenu} from './scripts/build-search-menus.mjs';
import {orderExample,deliveryRates} from './scripts/order-evidence.mjs';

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

{
  const tariff=Object.assign((place,unit,n)=>place==='문수동'&&unit*n>=12000?
    {...fee,fee:unit*n>=15000?0:1500}:null,{areas:['광무동','문수동']});
  const page=(price,storePage=true,name='김치찌개')=>orderExample([{
    store:{...store,deliveryRate:tariff},district:'여서·문수권',item:{...item,name},prices:[{label:'먹깨비',price}]
  }],when,'2026-12-26','2026-12-26',storePage);
  assert.match(page(4500),/3개.*배달지 예시 · 문수동.*13,500원.*1,500원.*15,000원.*name="qty" value="3"/);
  assert.match(page(8000),/2개.*배달비 0원.*16,000원/);
  for(const html of [page(4500,false),page(14000,false),page(1500),page(4500,true,'사이드 소스')])
    assert.doesNotMatch(html,/ = 예상 /);
}

for(const [key,label] of Object.entries({coupang:'쿠팡이츠',baemin:'배민',ddangyo:'땡겨요',yogiyo:'요기요',mukkebi:'먹깨비'})){
  const method=key==='coupang'?'일반배달':key==='mukkebi'?'배달':'가게배달';
  const rates=patch=>deliveryRates({[key]:{tariffs:{[method]:{
    verified:true,audience:'general',kind:'area',areas:['학동'],...patch
  }}}},{[key]:'shop'},{[key]:label},{[label]:{minimum:12000}},(r,a,o,m,n)=>{
    assert.equal(m,method);assert.equal(o.key,key);assert.equal(a,'학동');assert.equal(n,2);return fee;
  },0);
  assert.equal(rates({audience:'member'}).size,0);
  assert.equal(rates({kind:'distance'}).size,0);
  assert.equal(rates({verified:false}).size,0);
  const row={store:{...store,orderFacts:{[label]:store.orderFacts.먹깨비},deliveryRate:rates({})},
    district:'학동',item,prices:[{label,price:7000}]};
  assert.match(orderExample([row],when,'2026-12-26','2026-12-26',true),/2개.*14,000원.*2,000원.*16,000원/);
}

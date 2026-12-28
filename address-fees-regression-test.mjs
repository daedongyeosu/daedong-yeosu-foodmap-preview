import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source = fs.readFileSync('store-menu-preview.js','utf8');
const get = (a,b) => source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)));
const {menuFeeArea,areaRate,feeSample,estimateMenuTotal} = vm.runInNewContext(
  get('  function menuFeeArea(', '  function feeReference(') +
  get('  function estimateMenuTotal(', '  function hasMenuTerms(') +
  '\n({menuFeeArea,areaRate,feeSample,estimateMenuTotal})');
assert.equal(menuFeeArea({address:'전남 여수시 소라면 죽림리 12',area:'소라면'}),'소라면 죽림리');
assert.equal(menuFeeArea({address:'여수시 소라면 12',area:'소라면'}),'');
assert.equal(menuFeeArea({address:'여수시 미평동 5',area:'학동'}),'');
assert.equal(menuFeeArea({address:'여수시 여서2로 38',addressArea:'여서동'}),'여서동');
assert.equal(menuFeeArea({address:'순천시 연향동 3',area:'여서동'}),'');
const now=Date.parse('2026-12-21T10:00:00+09:00');
const mk={day:'2026-12-21',url:'store',min:10000,steps:[[10000,2500],[20000,1000],[30000,0]],extra:{여서동:1000,문수동:0}};
const o={key:'mukkebi',storeUrl:'store',minimum:10000,unit:10000};
function quote(n, area='여서동', changed={}, time=now){
  return areaRate(mk,area,{...o,...changed},'배달',n,time)?.fee;
}
assert.equal(quote(1),3500);
assert.equal(quote(2),2000);
assert.equal(quote(3),1000);
assert.equal(quote(3,'문수동'),0);
assert.equal(quote(1,'미평동'),undefined);
assert.equal(quote(1,'여서동',{storeUrl:'other'}),undefined);
assert.equal(quote(1,'여서동',{minimum:15000}),undefined);
assert.equal(quote(1,'여서동',{},now+7*86400000),undefined);
assert.equal(quote(1,'여서동',{},now-86400000),undefined);
const app={...o,key:'ddangyo'};
const point={...mk,point:'여서동',low:1900,high:3400};
assert.equal(areaRate(point,'문수동',app,'가게배달',2,now),null);
assert.equal(areaRate(point,'여서동',app,'가게배달',2,now).ceiling,3400);
assert.equal(areaRate(point,'여서동',{...o,key:'coupang'},'일반배달',1,now),null);
assert.equal(areaRate(point,'여서동',{...o,key:'baemin'},'한집배달',1,now),null);
assert.equal(estimateMenuTotal(o,1,String(quote(1)),'').total,13500);
assert.equal(estimateMenuTotal({...o,closed:true},1,'2500','').total,undefined);
const panel=get('  function mountMenuTotals(', '  function menuPriceComparisonMarkup(');
assert.doesNotMatch(panel,/<input|배달비를 입력|배달비·쿠폰/);
let stores=0,areas=0;
for(const b of '0123456789abcdef'){
  const docs=JSON.parse(fs.readFileSync('data/address-fees-v1/'+b+'.json','utf8'));
  for(const [id,apps] of Object.entries(docs)){
    assert.match(id,/^[0-9a-f]{16}$/);assert.equal(id[0],b);stores++;
    for(const [key,r] of Object.entries(apps)){
      if(r.sample){
        const x=r.sample,hosts={baemin:['s.baemin.com','www.baemin.com'],coupang:['web.coupangeats.com'],
          ddangyo:['fdofd.ddangyo.com'],yogiyo:['ws.yogiyo.co.kr']};
        assert.deepEqual(Object.keys(x).sort(),['day','method','min','steps','url',...(key==='ddangyo'?['area']:[])].sort());
        if(key==='coupang')assert.equal(x.method,'세이브배달');
        assert.doesNotMatch(x.method,/한집배달|알뜰배달/);
        assert.ok(hosts[key]?.includes(new URL(x.url).hostname)&&x.url.startsWith('https://'));
        const t=Date.parse(x.day+'T00:00:00+09:00');
        let paid=false;
        for(const [lo,hi,value] of x.steps){
          const unit=key==='coupang'?lo+1:lo,offer={key,unit,minimum:x.min,storeUrl:x.url};
          const q=feeSample(r,offer,1,t+604799999);
          if(value){assert.equal(q?.sum,unit+value);paid=true;}
          else assert.equal(q,null);
          if(key==='coupang')assert.equal(feeSample(r,{...offer,unit:lo},1,t),null);
          for(const time of [t-1,t+604800000])assert.equal(feeSample(r,offer,1,time),null);
          for(const patch of [{storeUrl:'other'},{minimum:x.min+1},{closed:true},{unit:x.min-1}])
            assert.equal(feeSample(r,{...offer,...patch},1,t),null);
          if(x.area)assert.equal(feeSample(r,offer,1,t,'다른동'),null);
          assert.equal(areaRate({sample:x},x.area||'여서동',offer,x.method,1,t),null);
        }
        assert.ok(paid);
        if(Object.keys(r).length===1)continue;
      }
      assert.ok(['mukkebi','ddangyo','yogiyo'].includes(key));
      assert.match(r.url,/^https?:\/\/(live-api\.mukkebi\.com|mukkebi\.com|fdofd\.ddangyo\.com|ws\.yogiyo\.co\.kr)\//);
      const at=Date.parse(r.day+'T05:00:00+09:00');
      for(const area of r.point?[r.point]:Object.keys(r.extra)){
        const fee=areaRate(r,area,{key,unit:r.min,storeUrl:r.url},key==='mukkebi'?'배달':'가게배달',1,at);
        assert.ok(Number.isSafeInteger(fee?.fee),id+' '+key+' '+area);
        areas++;
      }
    }
  }
}
assert.ok(stores>0 && areas>0);
console.log('Address fees OK',stores,areas);

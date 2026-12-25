import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const s = fs.readFileSync('store-menu-preview.js','utf8');
const {areaRate, enteredQuote, enteredMoney, menuFeeArea} = vm.runInNewContext(
  s.slice(s.indexOf('  function estimateMenuTotal('), s.indexOf('  function mountMenuTotals(')) +
  '\n({areaRate,enteredQuote,enteredMoney,menuFeeArea})');
const now = Date.parse('2026-12-21T12:00:00+09:00');
const mk = {min:17900,day:'2026-12-20',url:'http://mukkebi.com/shop.php?data=96372',
  extra:{'소라면 죽림리':0,학동:500},steps:[[17900,3000],[30000,0]]};
const offer = {unit:25900,key:'mukkebi',storeUrl:mk.url.replace('http:', 'https:')};
const at = (area, count=1, options={}) => areaRate(mk,area,{...offer,...options},'배달',count,now)?.fee;
assert.equal(at(menuFeeArea({address:'여수시 소라면 죽림리'})),3000);
assert.equal(at('학동'),3500);
assert.equal(at('학동',2),500);
assert.equal(at('소라면 죽림리',2),0);
for (const storeUrl of [offer.storeUrl+'0',offer.storeUrl+'&x=2',offer.storeUrl+'#x',
  offer.storeUrl.replace('.com','.com.test'),offer.storeUrl.replace('https','ftp')])
  assert.equal(at('학동',1,{storeUrl}),undefined);
assert.equal(at('문수동'),undefined);
assert.equal(at('학동',1,{minimum:20000}),undefined);
const base={day:'2026-12-21',min:10000,url:'shop'};
const rule={verified:true,areas:['학동','문수동'],audience:'general',kind:'fixed',steps:[[10000,2900]]};
const loc={coords:{lat:34.76,lng:127.66},mapVerified:true};
function fee(changes={},unit=12000,area='학동',location=loc,method='일반배달') {
  return areaRate({...base,tariffs:{일반배달:{...rule,...changes}}},area,{key:'coupang',unit,storeUrl:'shop'},method,1,now,location)?.fee;
}
assert.equal(fee(),2900);
assert.equal(fee({},18000,'문수동'),2900);
assert.equal(fee({},18000,'여서동'),undefined);
assert.equal(fee({verified:false}),undefined);
assert.equal(fee({audience:'member'}),undefined);
assert.equal(fee({},12000,'학동',loc,'가게배달'),undefined);
assert.equal(fee({freeAt:13000},12999),2900);
assert.equal(fee({freeAt:13000},13000),0);
assert.equal(fee({kind:'area',extra:{학동:1000}}),3900);
assert.equal(fee({kind:'area',extra:{학동:1000},freeAt:13000},13000),0);
const distance = {kind:'distance',metric:'straightLineMetres',origin:loc.coords,bands:[[500,0],[1500,800]]};
assert.equal(fee(distance),2900);
assert.equal(fee({...distance,origin:{lat:34.77,lng:127.66}}),3700);
assert.equal(fee({...distance,origin:{lat:34.78,lng:127.66}}),undefined);
assert.equal(fee({...distance,metric:'road'}),undefined);
assert.equal(fee(distance,13000,'학동',{...loc,mapVerified:false}),undefined);
assert.equal(fee({steps:[[10000,2500],[15000,1000]]},15000),1000);
for(const value of ['',null,'0.5','-10','1e2','  ','9999999','1,00'])assert.equal(enteredMoney(value),null);
assert.equal(enteredQuote(offer,1,{fee:'0'}).total,25900);
assert.equal(enteredQuote(offer,1,{fee:'3,000'}).unknown,true);
assert.equal(enteredQuote({unit:null},2,{unit:'8000',fee:'2000'}).total,18000);
assert.equal(enteredQuote({...offer,minimum:30000},1,{fee:'1000'}).total,undefined);
assert.equal(enteredQuote({...offer,closed:true},1,{fee:'3000'}),null);
assert.equal(enteredQuote(offer,1,{fee:''}),null);
assert.match(s,/panel\.querySelector\('\.mt-body'\)\.append\(box\)/);
assert.doesNotMatch(s.slice(s.indexOf('  function feeEditor('),s.indexOf('  let refreshAddressFees')), /localStorage|sessionStorage|fetch\(/);
console.log('PASS fee identity, coverage, distance, thresholds, manual estimates');
assert.equal(menuFeeArea({address:'여수시 소라면 예시로 10 (죽림리)',area:'소라면'}),'소라면 죽림리');
assert.equal(menuFeeArea({address:'여수시 소라면 예시로 10 (죽림리)',area:'여서동'}),'');

const appSource = fs.readFileSync('app.js', 'utf8');
const save = appSource.slice(appSource.indexOf('function saveLocationState('),appSource.indexOf('function addressAreas('));
assert.match(save,/window\.dispatchEvent\(new Event\('daedong:delivery-address-changed'\)\)/);
assert.match(s,/window\.addEventListener\('daedong:delivery-address-changed', \(\) => refreshAddressFees\?\.\(\)\)/);
assert.match(s,/const inlineTerms = storeId === '6df173b638236d49'/);
assert.match(s,/if \(!inlineTerms\) foldMenuConditions\(container\)/);
assert.equal(menuFeeArea({address:'여수시 문수동',area:'문수동'}),'문수동');

const hint = vm.runInNewContext(s.slice(s.indexOf('  function estimateMenuTotal('),s.indexOf('  function mountMenuTotals('))+'\nkongCostHint');
const id='6df173b638236d49', day=Date.parse('2026-12-26T05:45:00+09:00');
const mkOffer={key:'mukkebi',storeUrl:'http://mukkebi.com/shop.php?data=96830',unit:10000,minimum:13000};
for (const [i,area] of ['여서동','미평동','봉산동','신월동','학동'].entries()) {
  for (const [count,baseFee] of [[2,1900],[3,900],[4,0]]) {
    const h=hint(id,area,mkOffer,count,day);
    assert.equal(h.partial,count*10000+baseFee+i*1000);
    assert.match(h.note,/시간대 요금 제외/);
    assert.doesNotMatch(h.note,/무료/);
    const dd=hint(id,area,{...mkOffer,key:'ddangyo',storeUrl:'https://fdofd.ddangyo.com/gateway1.html?PHtGX6h'},count,day);
    assert.equal(dd.partial,undefined);
    assert.match(dd.note,/참고 범위/);
    for (const key of ['baemin','yogiyo','coupang']) assert.equal(hint(id,area,{...mkOffer,key},count,day),null);
  }
}
for (const patch of [{closed:true},{storeUrl:'bad'},{unit:0},{minimum:14000}]) assert.equal(hint(id,'학동',{...mkOffer,...patch},3,day),null);
assert.equal(hint(id,'학동',mkOffer,1,day),null);
assert.equal(hint(id,'문수동',mkOffer,2,day),null);
assert.equal(hint(id,'학동',mkOffer,2,day+7*86400000),null);
assert.equal(hint('other','학동',mkOffer,2,day),null);
console.log('PASS 75 kong cases and fallback guards');

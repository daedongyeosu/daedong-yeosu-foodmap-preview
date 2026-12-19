import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {area,comparisons} from './scripts/compare-search.mjs';
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const html=read('index.html'),app=read('app.js'),window={};
assert(html.indexOf('src="data/verified-store-areas.js?')>0&&html.indexOf('src="data/verified-store-areas.js?')<html.indexOf('src="app.js?'));
vm.runInNewContext(read('data/verified-store-areas.js'),{window});
const map=window.DAEDONG_VERIFIED_AREAS;
assert.equal(Object.keys(map).length,721);
const body=app.slice(app.indexOf('  const review=activeCityName'),app.indexOf('  const inferredNeighborhoods=verifiedDistrict'));
const resolve=vm.runInNewContext('(id,name,rawArea,activeCityName="여수시")=>{'+body+'return verifiedDistrict}',{window});
for(const [id,[name,original,district]] of Object.entries(map)){
 assert.match(id,/^[0-9a-f]{16}$/);
 assert.equal(area(district),district);
 assert.equal(resolve(id,name,original),district);
 assert.equal(resolve(id,name+'이전',original),'');
 assert.equal(resolve(id,name,original+'수정'),'');
 assert.equal(resolve(id,name,original,'고흥군'),'');
}
assert(!map['620f4da6bc5fc66c']);
assert.equal(Object.values(map).find(r=>r[0]==='공차 여수학동점')[2],'선원동');
assert.equal(map['3334a528ce5f5682'][2],'웅천동');
assert.equal(map['08e5e26653436fef'][2],'문수동');
assert(read('rc6-fixes.js').includes('!store.verifiedDistrict&&rc6Verified(store)'));
assert(app.includes('const area=verifiedDistrict||catalogArea;'));
console.log('PASS reviewed districts only, city, name, original label and coordinate conflict guards');
const mergeKey=vm.runInNewContext(app.slice(app.indexOf('function duplicateStoreLocationKey('),app.indexOf('function duplicateStoreRichness('))+';duplicateStoreLocationKey',{normalize:s=>s.trim()});
assert.equal(mergeKey({verifiedDistrict:'선원동',area:'선원동',primaryNeighborhood:'선원동',catalogArea:'여수시',catalogNeighborhood:'학동'}),'학동');
assert.equal(mergeKey({area:'문수동'}),'문수동');

const sample=(n,district)=>({store:{id:String(n).padStart(16,'0'),name:'가게'+n,category:'한식',district},
 items:[{name:'탕수육(소)',anchor:String(n).padStart(14,'0'),offers:[{label:'배민',amount:'12,000원'},{label:'땡겨요',amount:'9,900원'}]}]});
const shops=[sample(1,'여서동'),sample(2,'여서동'),sample(3,'')];
const locals=()=>{const list=[];comparisons(shops,false,new Map(),[],list);return list};
const prev=locals().find(r=>r[0].includes('탕수육')&&r[0].includes('소'));
assert(prev);
Object.assign(shops[2].store,{catalogDistrict:'여수시',district:'여서동'});
assert(locals().some(r=>r[1]===prev[1]&&r[2]===3));
console.log('PASS existing local URLs after classifying the last unassigned shop');

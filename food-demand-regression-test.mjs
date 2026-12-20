import assert from 'node:assert/strict';
import {demandIndex} from './scripts/food-demand.mjs';
import {comparisons} from './scripts/compare-search.mjs';
const now=Date.parse('2026-12-20');
const signal=(source,top)=>({source,metric:'exposure',date:'2026-12-19',top});
const rows=[signal('naver',[['','','apps'],['','치킨','price']]),
  signal('daum',[['여서동','족발','food']]),signal('google',[['','','delivery']])];
const demand=demandIndex(rows,now);
const menu=[{name:'치킨'},{name:'족발'}];
assert.deepEqual(demand.picks('여서동',menu),[menu[1],menu[0]]);
assert.deepEqual(demand.picks('학동',menu),[menu[0]]);
for(const invalid of [{...rows[0],source:'unknown'},{...rows[0],date:'2025-10-01'},{...rows[0],date:'2027-01-01'}])
  assert.equal(demandIndex([invalid],now).priorities('','').apps,0);
const shops=[1,2,3].map(n=>({store:{id:String(n).padStart(16,'0'),name:'가게'+n,district:n===3?'학동':'여서동'},
  items:['족발','치킨'].map((name,i)=>({name,anchor:String(i).padStart(14,'0'),
    offers:[{label:'먹깨비',amount:'19,000원'},{label:'배민',amount:n===1?'18,000~22,000원':'20,000원'}]}))}));
const generate=d=>comparisons(shops,true,new Map(),[],[],undefined,d);
const pages=generate(demand),base=generate(demandIndex([],now));
assert.deepEqual([...pages.keys()],[...base.keys()]);
for(const [key,page] of pages){
  assert.equal(page.split('application/ld+json')[1],base.get(key).split('application/ld+json')[1]);
  assert(page.includes('noindex,follow'));
}
const town=[...pages.values()].find(s=>s.includes('<h1>여수 여서동 족발 가격 비교'));
assert(town.includes('먹깨비 2곳')&&town.includes('배민 1곳'));
assert(pages.get('').includes('치킨 가격</a>'));
assert(!pages.get('').includes('>족발 가격</a>'));
assert(!base.get('').includes('음식 가격 바로가기'));
assert(!generate(demandIndex([signal('naver',[['','<invalid>','food']])],now)).get('').includes('<invalid>'));
console.log('PASS demand routing, expiry, district, ranges, links, structured data and store order');

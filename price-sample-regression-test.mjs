import assert from 'node:assert/strict';
import {comparisons} from './scripts/compare-search.mjs';

const date='2026-12-23';
const record=(i,price,checked='2026. 12. 20.',name='후라이드치킨',label='먹깨비')=>({
  store:{id:String(i).padStart(16,'0'),name:'상점<'+i+'>',district:i===4?'학동':'여서동',category:'치킨'},
  items:[{name,anchor:String(i).padStart(14,'0'),offers:[{label,amount:price+'원',checked}]}]
});
const rows=[record(1,14000),record(2,16000),record(3,19000),record(4,20000),record(5,9000,'2026. 11. 23.'),
  record(6,21000,'2026. 12. 24.'),record(7,10000,undefined,'후라이드치킨(소)'),record(8,10000,undefined,undefined,'배민'),
  record(9,'12000~13000'),record(10,9000,'2026. 11. 31.'),record(11,8000,'')];
const build=(catalog,preview=false,day=date)=>comparisons(catalog,preview,new Map(),[],[],{chosen:[],date,asOf:day});
const pages=build(rows),home=pages.get('chicken');
assert.match(home,/중앙값 17,500원/);
assert.match(home,/먹깨비 4곳/);
assert.match(home,/가격 범위 14,000원 ~ 20,000원/);
assert(!home.includes('상점<1>'));
const town=[...pages.values()].find(h=>h.includes('<h1>여수 여서동 치킨 가격 비교</h1>'));
assert.match(town,/중앙값 16,000원/);
const metadata=html=>JSON.parse(html.split('<script type="application/ld+json">')[1].split('</script>')[0]).mainEntityOfPage;
assert.equal(metadata(town).about.name,'여수 여서동 치킨');
assert.equal(metadata(town).breadcrumb.itemListElement.at(-2).item,'https://daedongmap.com/compare/chicken/');
for(const page of pages.values()){
  const meta=metadata(page);
  if(!meta)continue;
  const trail=meta.breadcrumb.itemListElement;
  assert.equal(trail[0].item,'https://daedongmap.com/');
  assert.equal(trail.at(-1).item,meta.url);
  for(const {item} of trail)assert.equal(new URL(item).origin,'https://daedongmap.com');
}
assert.equal(metadata(home).about.name,'여수 치킨');
assert(!town.split('</details>')[0].includes('상점&lt;4&gt;'));
const dest=home.match(/href="\/compare\/(dish-[a-f0-9]+)\/">후라이드치킨 /)[1];
assert(pages.get(dest).includes('중앙값 17,500원'));
assert.match(pages.get(dest),/href="\/compare\/chicken\/"/);
assert(build(rows,true).get(dest).includes('noindex,follow'));
assert(!build(rows,false,'2027-01-29').get(dest).includes('data-price-sample'));
const changed=structuredClone(rows);
changed[1].items[0].offers[0].amount='18,000원';
assert.match(build(changed).get(dest),/중앙값 18,500원/);
const ambiguous=structuredClone(rows.slice(0,3));
ambiguous[1].items.push({...ambiguous[1].items[0],anchor:'eeeeeeeeeeeeee'});
assert(!build(ambiguous).get('chicken').includes('data-price-sample'));
const mixed=[record(1,10000),record(2,12000),record(3,30000)];
assert(!build(mixed).get(dest).includes('data-price-sample'));
assert(build(mixed).get(dest).includes('30000원'));
const extras=structuredClone(rows.slice(0,3));
extras[0].items[0].category='추가 토핑';
assert(!build(extras).get(dest).includes('data-price-sample'));
console.log('PASS same menu evidence, local scope, ambiguous stores, price ranges, dates, source links and regeneration');

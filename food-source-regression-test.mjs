import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fingerprint} from './scripts/menu-revision.mjs';
import {renderMenu} from './scripts/build-search-menus.mjs';
import {comparisons} from './scripts/compare-search.mjs';
const store={name:'예시 <가게>',district:'돌산읍',id:'ab'.repeat(8),orderFacts:{
  배민:{minimum:15000,checked:'2026-12-01'},먹깨비:{minimum:30000,checked:'2026-12-03'}}};
const dish={name:'간장게장 정식',anchor:'cd'.repeat(7),offers:[{label:'배민',checked:'2026. 12. 2.',amount:'16,000원'}]};
const items=[dish,{...dish,anchor:'ca'.repeat(7),name:'갈치조림 게장 안 나옴'}];
const links=new Map(),pages=comparisons([{store,items}],false,new Map(),[],[],undefined,undefined,links);
const doc=renderMenu(store,items,'2026-12-04',false,false,[],links.get(store.id));
const ld=s=>JSON.parse(s.split('type="application/ld+json">')[1].split('</script>')[0]);
const info=ld(doc);
const next=renderMenu(store,items,'2026-12-05',false,false,[],links.get(store.id));
const prior=fingerprint(doc,null,'2026-12-04');
assert.deepEqual(fingerprint(next,prior,'2026-12-05'),prior);
assert.equal(info.mainEntityOfPage.publisher.name,'여수맛지도');
assert.equal(info.mainEntityOfPage.isPartOf['@id'],'/#website');
assert.equal(info.address.addressLocality,'여수시');
assert(!info.address.streetAddress&&!info.aggregateRating);
assert(doc.includes('배민 15,000원 (2026-12-01 확인)<br>먹깨비 30,000원 (2026-12-03 확인)'));
assert(doc.includes('href="/compare/travel-crab/#place-')&&!doc.includes('<가게>'));
for(const {url} of links.get(store.id)){
  const [path,anchor]=url.split('#');
  const s=pages.get(path.split('/')[2]);
  assert(s.includes('id="'+anchor+'"'));
  const row=ld(s).itemListElement[0].item;
  assert.equal(row.offers.price,16000);
  assert.equal(new URL(row.offers.seller['@id'],info.url).href,info['@id']);
  assert.equal(new URL(row.url,info.url).href,info.url+'#m-'+dish.anchor);
}
assert(!pages.get('travel-crab').includes('갈치조림'));
assert(!pages.get('travel-stay').includes('30,000원'));
assert(!renderMenu({...store,orderFacts:{}},items,'2026-12-04').includes('id="delivery"'));
const home=fs.readFileSync(new URL('index.html',import.meta.url),'utf8');
for(const slug of ['local','crab','group','gift','snack','solo','stay'])
  assert(home.includes('href="/compare/travel-'+slug+'/"'));
console.log('PASS publisher, dated minimum, trip links and shop menu anchors');

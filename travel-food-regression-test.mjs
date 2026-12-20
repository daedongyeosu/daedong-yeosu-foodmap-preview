import assert from 'node:assert/strict';
import {comparisons} from './scripts/compare-search.mjs';
const offer=(amount='16,000원',label='배민')=>({amount,label,checked:'2026. 12. 1.'});
const item=(name,i,...offers)=>({name,anchor:String(i).padStart(14,'0'),offers});
const shop=(id,district,...items)=>({store:{id:String(id).padStart(16,'0'),name:'여행 <'+district+'>',district,
  orderFacts:{배민:{minimum:15000,checked:'2026-12-02'},먹깨비:{minimum:30000,checked:'2026-12-02'}}},items});
const menus=[shop(1,'돌산읍',item('간장게장 정식',1,offer('12,000원','먹깨비'),offer()),item('게장 소스 추가',2,offer()),
  item('갈치조림(돌게장X)',11,offer()),item('갓김치찌개',3,offer()),item('돌산갓김치 1kg',4,offer()),item('회덮밥',5,offer('7,000~9,000원'))),
  shop(2,'학동',item('김치찌개',6,offer('9,000원')),item('족발 2인 세트',7,offer('35,000원','먹깨비')),
  item('소금빵',8,offer('3,000원')),item('치킨 12인분',9,offer('70,000원'))),
  shop(3,'상가동',item('간장게장',10,offer()))];
const pages=comparisons(menus,true);
const page=name=>{const s=pages.get(name);assert(s,name);return s};
assert(page('').includes('/compare/travel/'));
assert(page('travel').includes('여수 여행'));
assert(page('travel-crab').includes('간장게장 정식'));
assert(!page('travel-crab').includes('소스 추가')&&!page('travel-crab').includes('갈치조림'));
assert(page('travel').includes('향일암 · 돌산읍'));
assert(page('travel-gift').includes('돌산갓김치')&&!page('travel-gift').includes('찌개'));
assert(page('travel-group').includes('족발')&&!page('travel-group').includes('12인분'));
assert(page('travel-solo').includes('9,000원')&&!page('travel-solo').includes('회덮밥'));
assert(page('travel-stay').includes('16,000원')&&page('travel-stay').includes('15,000원')&&!page('travel-stay').includes('12,000원'));
assert(page('travel-snack').includes('소금빵'));
for(const [slug,html] of pages){
  if(slug.startsWith('area-')){
    assert(html.includes('id="travel"'));
    if(html.includes('여수 학동 음식별'))assert(!html.includes('돌산갓김치'));
  }
  if(!slug.startsWith('travel'))continue;
  assert(html.includes('noindex,follow')&&!html.includes('상가동')&&!html.includes('<돌산읍>'));
  for(const [,target] of html.matchAll(/href="\/compare\/([a-z0-9-]+)\//g))assert(pages.has(target),target);
}
menus[0].items[0].offers[1]=offer('14,500원');
const changed=comparisons(menus,false);
assert(!changed.get('travel-stay').includes('간장게장'));
assert(changed.get('travel').includes('index,follow,max-snippet'));
assert(!comparisons([],false).has('travel'));
console.log('PASS travel menu evidence, serving sizes, districts, channel minimums and refresh');

const island=comparisons([shop(4,'화정면',item('활어 모듬회',12,offer('60,000~100,000원')))],true);
assert(island.get('travel').includes('화정면 여행 중'));
assert(island.get('travel').includes('60,000~100,000원 (범위)'));
assert(!island.has('travel-stay'));

import assert from 'node:assert/strict';
import {renderMenu} from './scripts/build-search-menus.mjs';
import {comparisons} from './scripts/compare-search.mjs';
import {comparisonMoves} from './scripts/menu-revision.mjs';

const shop=(id,district,...names)=>({store:{id:String(id).padStart(16,'0'),district,name:'가게 '+id,category:'음식'},
  items:names.map((name,i)=>({name,anchor:String(id*100+i).padStart(14,'0'),
    offers:[{label:'배민',amount:id===1&&name==='생딸기 쥬스'?'4,000~10,500원':'6,000원',checked:'2026. 12. 1.'}]}))});
const latte=['연유라떼 (HOT)','바닐라빈라떼(ICED)','연유라떼(ICED)'];
const catalog=[shop(1,'학동',...latte,'매운양념치킨','생딸기 쥬스','어니언소스닭겁질튀김','볶짬','볶 짬'),
  shop(2,'여서동',...latte,'매운양념치킨','생딸기쥬스','어니언소스닭껍질튀김','육계장'),
  shop(3,'미평/둔덕','육계장'),shop(4,'학동','볶짬')];
for(const preview of [true,false]){
  const menu=renderMenu(catalog[0].store,catalog[0].items,'2026-12-26',preview);
  const data=JSON.parse(menu.split('<script type="application/ld+json">')[1].split('</script>')[0]);
  assert.deepEqual(data.mainEntityOfPage.breadcrumb.itemListElement.map(e=>e.item),
    ['https://daedongmap.com/','https://daedongmap.com/menus/',data.url]);
  const moves=new Map(),comparison=comparisons(catalog,preview,new Map(),[],[],undefined,undefined,new Map(),null,moves);
  const result=comparisonMoves({comparison,moves},null,preview);
  for(const slug of ['local-d3158a703c48','local-87edfc4bfa40','local-d051e9a12ea2','local-6c00c9eb220f','dish-2e8290229135','dish-221fa0c2f722']){
    const entry=result.get(slug);
    assert(entry,slug+' '+JSON.stringify([...result.keys()]));
    assert.equal(entry.html.includes('noindex'),preview);
    const [dest,anchor]=entry.to.split('#');
    assert(comparison.has(dest)&&!comparison.has(slug));
    if(slug.startsWith('local-'))assert(anchor&&comparison.get(dest).includes('id="'+anchor+'"'));
  }
  const juice=comparison.get('dish-0e219ddeb916');
  assert(juice.includes('4,000~10,500원')&&juice.includes('6,000원')&&!juice.includes('원부터'));
  assert(comparison.get('dish-1602878a4c1a').includes('표기가 다른 메뉴'));
  assert(!result.has('dish-6a9c99aee7e5'));
  const [old,{to}]=[...result][0];
  comparison.set(old,'active');
  assert(!comparisonMoves({comparison,moves},null,preview).has(old));
  comparison.delete(old);
  comparison.delete(to.split('#')[0]);
  assert(!comparisonMoves({comparison,moves},null,preview).has(old));
}
const from='local-aaaaaaaaaaaa',target='dish-bbbbbbbbbbbb';
const input={moves:new Map([[from,target]]),comparison:new Map([[target,'source']])};
assert.equal(comparisonMoves(input,null,false).size,0);
assert(comparisonMoves(input,{comparison:{['compare/'+from+'/']:{}}},false).has(from));
assert(comparisonMoves(input,{moves:{[from]:{}}},false).has(from));
console.log('PASS retired comparisons, preserved variants, range prices and canonical targets');

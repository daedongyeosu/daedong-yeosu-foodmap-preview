import assert from 'node:assert/strict';
import {mountActions,mountSheet} from './menus/price-actions.js';

const node = () => ({
  children:[],setAttribute(){},append(...kids){this.children.push(...kids)},
  replaceChildren(...kids){this.children=kids},focus(){},select(){}
});
globalThis.document={createElement:node,getElementById:()=>true};
globalThis.location={origin:'https://daedongmap.com'};
Object.defineProperty(globalThis,'localStorage',{value:{getItem(){return '[]'}},configurable:true});
const share = (navigator) => {
  Object.defineProperty(globalThis,'navigator',{value:navigator,configurable:true});
  const root=node();
  mountActions(root,{id:'1234567890abcdef',name:'예시가게'},{name:'냉쫄면',anchor:'1234567890abcd',
    offers:['먹깨비','요기요'].map(app=>({app,price:10000,checked:'2026-12-16'}))});
  assert.equal(root.children.length,2);
  const [buttons,status]=root.children;
  assert.equal(buttons.children.length,3);
  return [buttons.children[1],status];
};
let calls=0,copied='';
const [send]=share({share(data){calls++;assert.match(data.text,/냉쫄면/);assert.match(data.url,/compare\/order/)}});
assert.equal(send.textContent,'가격공유');
await send.onclick();
assert.equal(calls,1);
assert.equal(send.disabled,false);
const [cancel,note]=share({share(){throw {name:'AbortError'}}});
await cancel.onclick();
assert.equal(note.textContent,'');
assert.equal(cancel.textContent,'가격공유');
const clipboard={writeText(v){copied=v}};
for(const navigator of [{clipboard},{share(){throw Error()},canShare:()=>false,clipboard}]){
  const [copy,result]=share(navigator);
  assert.equal(copy.textContent,'가격·링크 복사');
  await copy.onclick();
  assert.match(copied,/\nhttps:\/\/daedongmap\.com\/compare\/order/);
  assert.match(result.textContent,/복사했어요/);
}
const [blocked,msg]=share({share(){throw Error('blocked')}});
await blocked.onclick();
assert.equal(blocked.textContent,'가격·링크 복사');
await blocked.onclick();
assert.match(msg.children[1].value,/냉쫄면/);
console.log('One tap, cancel, fallback and manual copy OK');

globalThis.fetch=async()=>({ok:false});
for (const n of [1,5]){
  const target={...node(),isConnected:true};
  let data;
  Object.defineProperty(globalThis,'navigator',{value:{share(v){data=v}},configurable:true});
  const item={id:'original',name:'뼈한마리'};
  const shown=Array.from({length:n},(_,i)=>({label:'앱'+i,amount:'23,900원',checked:'2026. 12. 16. 확인'}));
  await mountSheet(target,'1234567890abcdef',item,[...shown,{label:'미확인',reference:true,amount:'1원'}],'우리 가게');
  const shareNow=target.children[0].children[0];
  assert.equal(shareNow.textContent,'가격공유');
  await shareNow.onclick();
  assert.equal(data.url,'https://daedongmap.com/?store=1234567890abcdef');
  assert.ok(data.text.includes('뼈한마리') && !data.text.includes('미확인'));
  assert.equal(data.text.match(/23,900원/g).length,n);
}

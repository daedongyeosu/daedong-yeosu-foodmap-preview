import {mountActions} from './price-actions.js?v=2';
import {estimate,scheduled,providers,menuRoute} from './order-logic.js?v=1';

const el=id=>document.getElementById(id);
const node=(type,text)=>{const n=document.createElement(type);n.textContent=text;return n};
const won=n=>n.toLocaleString('ko-KR')+'원';
const normalize=s=>s.normalize('NFC').toLowerCase().replace(/\s+/g,'');
const param=new URLSearchParams(location.search);
const store=el('pick-store'),menu=el('pick-menu'),quantity=el('quantity'),search=el('find-store');
const summary=el('summary'),cards=el('costs'),total=el('total'),jump=el('jump');
const api='/menus/';
let index=[],current=null,version=0,updateTime=()=>{};
const link=(text,href)=>{const a=node('a',text);a.href=href;return a};
async function digest(text){
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
  return [...new Uint8Array(bytes).slice(0,12)].map(v=>v.toString(16).padStart(2,'0')).join('');
}
async function load(path,hash){
  const r=await fetch(path,{credentials:'omit',cache:'no-cache',redirect:'error'});
  if(!r.ok)throw Error('unavailable');
  const text=await r.text();
  if(hash&&await digest(text)!==hash)throw Error('revision changed');
  return JSON.parse(text);
}
function options(list,hint){
  const entries=list.map(s=>new Option((s.district?s.district+' · ':'')+s.name,s.id));
  store.replaceChildren(new Option(hint,''),...entries);
}
function clear(){
  el('price-actions')?.replaceChildren();
  current=null;version++;updateTime=()=>{};
  quantity.oninput=cards.oninput=null;
  menu.replaceChildren(new Option('가게를 먼저 선택하세요',''));
  menu.disabled=true;quantity.value='1';quantity.disabled=true;
  for(const n of [cards,total,jump,summary])n.replaceChildren();
}
function filter(){
  clear();
  const parts=search.value.trim().split(/\s+/).map(normalize);
  const matches=index.filter(s=>parts.every(p=>normalize(s.district+s.name).includes(p)));
  options(matches,matches.length+'곳 · 가게를 선택하세요');
  if(!matches.length)summary.textContent='다른 가게 이름이나 동네로 검색해 보세요.';
  if(matches.length===1){store.value=matches[0].id;choose()}
}
function failure(){
  clear();summary.textContent='가격 자료가 갱신 중이거나 연결이 끊겼습니다. 페이지를 새로고침하거나 메뉴판에서 확인하세요.';
  jump.append(link('전체 가게 메뉴판','/menus/'));
}
async function choose(anchor=''){
  clear();
  const row=index.find(r=>r.id===store.value);
  if(!row||!/^[a-f0-9]{16}$/.test(row.id))return;
  const v=version;
  summary.textContent='메뉴를 확인하고 있습니다.';
  try{
    const data=await load(api+row.id+'/offers.json',row.hash);
    if(v!==version)return;
    if(data.id!==row.id||data.version!==1)throw Error('different branch');
    current=data;
    document.dispatchEvent(new CustomEvent('daedong:estimate-open',{detail:{storeId:row.id}}));
    menu.replaceChildren(new Option(data.menus.length?'메뉴를 선택하세요':'등록된 메뉴가 없습니다',''),
      ...data.menus.map(item=>new Option(item.name+(item.difference>0?' · '+won(item.difference)+' 차이':''),item.anchor)));
    menu.disabled=!data.menus.length;
    if(anchor&&data.menus.some(m=>m.anchor===anchor)){
      menu.value=anchor;
      if(/^[1-9]\d?$/.test(param.get('qty')))quantity.value=param.get('qty');
    }
    show();
    if(anchor&&!menu.value)summary.textContent='이 메뉴는 현재 목록에 없습니다. 다른 메뉴를 선택하세요.';
  }catch{if(v===version)failure()}
}
async function attachRoutes(id,rows,v){
  const ready=rows.filter(r=>r.offer.ref);
  if(!ready.length)return;
  try{
    const source=await load('/data/menu-order-links/'+id+'.json');
    if(source.storeId!==id||v!==version)return;
    const android=/Android/i.test(navigator.userAgent);
    for(const {offer,action} of ready){
      if(!Object.hasOwn(providers,offer.app))continue;
      const key=providers[offer.app][0];
      const urls=new Set(Object.values(source.menus).map(m=>m.links?.[key]).filter(url=>menuRoute(offer.app,url,android)));
      for(const raw of urls){
        if(v!==version)return;
        if(await digest(raw)!==offer.ref)continue;
        const a=link(offer.app+'에서 메뉴 열기 ↗',raw);
        a.rel='noreferrer noopener';a.target='_blank';
        a.dataset.estimateApp=key;
        a.dataset.storeId=id;
        action.replaceChildren(a);break;
      }
    }
  }catch{/* The existing store page remains usable without a deep link. */}
}
function field(parent,label,initial){
  const wrap=node('label',label),input=node('input','');
  input.type='number';input.inputMode='numeric';input.min='0';input.max='999999999';
  input.value=initial;input.placeholder='미입력';wrap.append(input);parent.append(wrap);return input;
}
function show(){
  el('price-actions')?.replaceChildren();
  const v=++version;updateTime=()=>{};
  quantity.oninput=cards.oninput=null;
  for(const n of [summary,cards,total,jump])n.replaceChildren();
  const {id,menus,orderFacts}=current, item=menus.find(m=>m.anchor===menu.value);
  const home='/?store='+id;
  jump.append(link('가게에서 주문 방법 보기',home),' · ',link('원본 메뉴판',api+id+'/'+(item?'#m-'+item.anchor:'')));
  quantity.disabled=!item;
  if(!item){summary.textContent=menus.length?'메뉴를 선택하면 앱별 조건을 비교합니다.':'가격과 주문 방법은 가게에서 확인하세요.';return}
  mountActions(el('price-actions'),current,item);
  const url=new URL('/compare/order/',location.origin);url.searchParams.set('store',id);url.searchParams.set('menu',item.anchor);
  const share=link('이 메뉴 비교 주소',url.href);
  jump.append(' · ',share);
  summary.textContent=item.difference===null?'확인일이 있는 단일 가격이 두 개 미만이라 차액을 계산하지 않습니다.':
    '한 개 기준 메뉴값 차이 '+won(item.difference)+' · 배달비와 혜택 적용 전';
  if(!item.offers.length){total.textContent='가격 미확인 · 주문앱에서 확인하세요.';return}
  const rows=item.offers.map(offer=>{
    const f=orderFacts[offer.app]||{},box=node('article','');
    const price=offer.price?won(offer.price):won(offer.minPrice)+'~'+won(offer.maxPrice);
    box.append(node('h3',offer.app+' · '+price),node('small',offer.checked?offer.checked+' 가격 확인':'가격 확인일 미상'));
    box.append(node('p',f.minimum?'배달 최소 '+won(f.minimum)+' ('+f.checked+' 확인)':'최소주문금액 미확인'));
    const status=node('p','');box.append(status);
    if(f.schedule||f.recorded)box.append(node('small',(f.schedule||'요일 미확인 '+f.recorded)+' ('+f.scheduleDate+' 확인)'));
    const fields=node('div','');fields.className='fees';
    const amount=node('p',''),action=node('p','');
    const inputs=offer.price&&offer.checked&&f.minimum?[field(fields,'배달비(원)',''),field(fields,'추가 비용(원)','0'),field(fields,'할인(원)','0')]:[];
    action.append(link('가게에서 주문앱 확인 →',home));
    box.append(fields,amount,action);cards.append(box);
    return {offer,f,status,amount,action,inputs};
  });
  updateTime=()=>{
    for(const {f,status} of rows){
      const active=scheduled(f.schedule);
      status.textContent=(active===null?'시간표 미확인':active?'정규 주문시간 안':'정규 주문시간 밖')+' · 실제 접수 여부 미확인';
    }
  };
  updateTime();
  const calc=()=>{
    if(/^[1-9]\d?$/.test(quantity.value)&&quantity.value!=='1')url.searchParams.set('qty',quantity.value);
    else url.searchParams.delete('qty');
    share.href=url.href;
    const totals=[];
    for(const {offer,f,inputs,amount} of rows){
      if(!inputs.length){amount.textContent='가격 범위 또는 확인 정보 부족으로 합산 제외';continue}
      const r=estimate(offer.price,quantity.value,f.minimum,...inputs.map(i=>i.value));
      amount.textContent=!r?'수량은 1~99 사이의 정수로 입력하세요.':r.gap?'메뉴값 '+won(r.base)+' · 최소금액까지 '+won(r.gap)+' 부족':
        r.total===null?'메뉴값 '+won(r.base)+' · 비용과 할인을 확인해 주세요. 무료 배달은 0을 입력하세요.':'예상 결제액 '+won(r.total);
      if(r&&r.total!==null)totals.push({app:offer.app,n:r.total});
    }
    totals.sort((a,b)=>a.n-b.n);
    total.textContent=totals.length<2?'두 곳 이상 합산하면 예상 차액을 표시합니다.':
      '계산한 '+totals.length+'개 앱 중 '+(totals.at(-1).n===totals[0].n?'예상 금액이 같습니다.':
      totals.filter(t=>t.n===totals[0].n).map(t=>t.app).join('·')+' 최저 '+won(totals[0].n)+' · 최고 대비 '+won(totals.at(-1).n-totals[0].n)+' 절약 예상');
  };
  quantity.oninput=calc;cards.oninput=calc;calc();attachRoutes(id,rows,v);
}
async function init(){
  const panel=el('estimate');panel.hidden=false;clear();store.disabled=true;search.disabled=true;
  try{
    const result=await load(api+'offers.json',panel.dataset.catalog);
    if(result.version!==1)throw Error('version');
    index=result.stores;
    search.oninput=filter;store.onchange=()=>choose();menu.onchange=show;
    store.disabled=false;search.disabled=false;filter();
    const id=param.get('store');
    if(id){
      if(!index.some(row=>row.id===id)){summary.textContent='현재 공개 목록에 없는 가게입니다.';return}
      store.value=id;
      await choose((param.get('menu')||'').replace(/^([a-f0-9]{7})_([a-f0-9]{7})$/,'$1$2'));
    }
    setInterval(()=>updateTime(),60000);
    document.addEventListener('visibilitychange',()=>updateTime());
  }catch{failure()}
}
init();

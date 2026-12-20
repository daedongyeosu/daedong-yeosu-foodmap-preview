const key='yeosu.menu.pins.v1';
const won=n=>n.toLocaleString('ko-KR')+'원';
const valid=c=>/^[0-9a-f]{16}$/.test(c?.id)&&/^[0-9a-f]{14}$/.test(c?.anchor);
const same=(a,b)=>a.id===b.id&&a.anchor===b.anchor;
const node=(type,text='')=>Object.assign(document.createElement(type),{textContent:text});
const button=(title,onclick)=>Object.assign(node('button',title),{onclick,type:'button'});
const url=c=>location.origin+'/compare/order/?store='+c.id+'&menu='+c.anchor+'#estimate';
const exact=offers=>offers.filter(o=>Number.isSafeInteger(o.price)&&o.price>0&&/^\d{4}-\d\d-\d\d$/.test(o.checked))
  .map(({price,checked,app})=>({price,checked,app})).sort((a,b)=>a.price-b.price);
function styles(){
  if(!document.getElementById('price-actions-style'))
    document.head.append(Object.assign(node('link'),{id:'price-actions-style',rel:'stylesheet',href:'/menus/price-actions.css?v=2'}));
}
function read(){
  const list=JSON.parse(localStorage.getItem(key)||'[]');
  return Array.isArray(list)?list.filter(c=>valid(c)&&Array.isArray(c.offers)&&c.offers.every(o=>o?.app&&Number.isSafeInteger(o.price))).slice(0,20):[];
}
function toggle(c){
  const list=read(),saved=list.some(x=>same(c,x));
  if(!saved&&list.length>=20)return '20개까지 담을 수 있어요. 기존 찜을 하나 해제해 주세요.';
  localStorage.setItem(key,JSON.stringify(saved?list.filter(x=>!same(c,x)):[c,...list]));
  window.dispatchEvent(new Event('yeosu-pins'));
  return saved?'찜을 해제했습니다.':'이 기기에 저장했습니다. 찜한 메뉴에서 가격 변동을 확인하세요.';
}
const unavailable='이 브라우저는 저장이 제한돼 있습니다.';
async function lookup(id){
  const response=await fetch('/menus/'+id+'/offers.json',{credentials:'omit',cache:'no-cache',redirect:'error'});
  if(!response.ok)throw Error();
  const shop=await response.json();
  if(shop.version!==1||shop.id!==id)throw Error();
  return shop;
}
function card(shop,item){
  const offers=exact(item.offers);
  return {id:shop.id,anchor:item.anchor,name:shop.name,district:shop.district,menu:item.name,offers,
    gap:offers.length>1?offers.at(-1).price-offers[0].price:null};
}
export function caption(c){
  const rows=c.offers.map(o=>o.app+' '+won(o.price)+' ('+o.checked+' 확인)');
  const headline='여수맛지도 · '+c.name+'\n'+c.menu+'\n';
  const end='\n메뉴값 차이 '+won(c.gap)+' · 배달비·옵션·할인 제외';
  const full=headline+rows.join('\n')+end;
  return full.length<=200?full:headline.slice(0,78)+'…\n'+[rows[0],rows.at(-1)].join('\n')+end;
}
function download(c,date){
  const canvas=node('canvas');canvas.width=1080;canvas.height=1350;
  const ctx=canvas.getContext('2d');
  function label(text,y,size,color='#112d37',right=false){
    ctx.font='bold '+size+'px "Apple SD Gothic Neo","Malgun Gothic",sans-serif';
    ctx.textAlign=right?'right':'left';ctx.fillStyle=color;
    ctx.fillText(text,right?1000:80,y,920);
  }
  ctx.fillStyle='#edf8f3';ctx.fillRect(0,0,1080,1350);
  ctx.fillStyle='#073e43';ctx.fillRect(0,0,1080,530);
  label('여수맛지도    /    오늘의 가격 차이',110,42,'#97f3cb');
  label(date,110,35,'white',true);
  label(c.district+' · '+c.name,232,49,'white');
  label(c.menu,340,75,'white');
  label('최대 '+won(c.gap)+' 차이',463,71,'#97f3cb');
  const h=Math.min(172,515/c.offers.length);
  c.offers.forEach((o,i)=>{
    const y=585+(i+0.68)*h;
    label(o.app+'   '+o.checked.slice(5).replace('-','/')+' 확인',y,42);
    label(won(o.price),y,56,i?'#112d37':'#007265',true);
  });
  label('메뉴 1개 기준 · 배달비, 옵션, 할인 제외',1140,38);
  label('결제 전 주문앱에서 현재 가격을 확인하세요.',1200,36);
  label('daedongmap.com',1300,46,'#007265');
  const a=node('a');a.href=canvas.toDataURL('image/png');a.download='여수맛지도-'+date+'.png';a.click();
}
function shareButton(text,href,hint,sheet=false){
    const notify=value=>{hint.textContent=value};
    const data={title:'여수맛지도',text,url:href};
    let native=typeof navigator.share==='function';
    try { if(native && navigator.canShare)native=navigator.canShare(data); }
    catch { native=false; }
    const send=button(sheet||native?'가격공유':'가격·링크 복사',async()=>{
      if(send.disabled)return;
      notify('');
      send.disabled=true;
      try {
        if(native){
          try { await navigator.share(data); }
          catch(error) {
            if(error.name==='AbortError')return;
            native=false;
            send.textContent='가격·링크 복사';
            notify('공유창을 열 수 없어요. 가격·링크 복사를 눌러 주세요.');
          }
          return;
        }
        const content=text+'\n'+href;
        try {
          await navigator.clipboard.writeText(content);
          notify('가격과 링크를 복사했어요. 카카오톡이나 문자에 붙여넣으세요.');
        } catch {
          const copy=node('textarea');
          copy.readOnly=true;
          copy.value=content;
          copy.setAttribute('aria-label','복사할 가격과 링크');
          hint.replaceChildren('아래 내용을 길게 눌러 복사해 주세요.',copy);
          copy.focus();
          copy.select();
        }
      } finally { send.disabled=false; }
    });
    return send;
}
function actions(target,c,date,sheet=false){
  styles();
  const bar=node('div'),hint=node('div');
  bar.className='pb-buttons';
  hint.className='pb-status';hint.setAttribute('role','status');
  const notify=text=>{hint.textContent=text};
  const pin=button('♡ 찜하기',()=>{try{notify(toggle(c));sync()}catch{notify(unavailable)}});
  function sync(){
    try{
      const on=read().some(x=>same(c,x));
      pin.textContent=on?'♥ 찜 해제':'♡ 찜하기';pin.setAttribute('aria-pressed',String(on));
    }catch{pin.disabled=true;notify(unavailable)}
  }
  sync();bar.append(pin);
  if(date)window.addEventListener('yeosu-pins',sync);
  if(!sheet&&c.offers.length>=2){
    const text=caption(c),href=url(c);
    bar.append(shareButton(text,href,hint));
    if(date)bar.append(button('카드 저장',()=>download(c,date)));
  }
  const more=node('a','찜 목록');more.href='/compare/#saved';bar.append(more);
  target.replaceChildren(bar,hint);
}
export function mountActions(target,shop,item){
  if(!target)return;
  const c=card(shop,item);
  if(valid(c)&&c.offers.length)actions(target,c);
}
export async function mountSheet(target,id,item,shown,shopName){
  if(!/^[0-9a-f]{16}$/.test(id)||!item?.id||!item.name||!shopName||!target.isConnected)return;
  const visible=shown.filter(o=>!o.reference&&o.label&&/^[\d,]+(?:[~][\d,]+)?원(?:부터)?$/.test(o.amount));
  if(!visible.length)return;
  styles();
  const bar=node('div'),hint=node('div'),pins=node('div');
  bar.className='pb-buttons';hint.className='pb-status';hint.setAttribute('role','status');
  const rows=visible.map(o=>o.label+' '+o.amount+(o.checked?' ('+o.checked+')':''));
  const text=['여수맛지도 · '+shopName,item.name,...rows,'메뉴 1개 기준 · 배달비·옵션·할인 제외'].join('\n');
  const send=shareButton(text,location.origin+'/?store='+id,hint,true);
  bar.append(send);
  target.replaceChildren(bar,hint,pins);
  // Favorites need a stable matching entry. Sharing remains available while the index loads.
  try{
    const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id+'|'+item.id));
    const anchor=[...new Uint8Array(hash).slice(0,7)].map(b=>b.toString(16).padStart(2,'0')).join('');
    const shop=await lookup(id),menu=shop.menus.find(m=>m.anchor===anchor&&m.name===item.name);
    if(!target.isConnected||!menu||shop.name!==shopName)return;
    const prices=exact(menu.offers);
    if(prices.length&&prices.every(p=>visible.some(o=>(o.key==='baemin'?'배민':o.label)===p.app&&p.price===o.unit))){
      actions(pins,card(shop,menu),null,true);
      const [buttons,status]=pins.children;
      bar.append(...buttons.children);
      pins.replaceChildren(status);
    }
  }catch{/* The displayed prices and shop link are sufficient for sharing. */}
}
function favorites(){
  const box=document.getElementById('favorites'),saved=document.getElementById('saved');
  let version=0;
  async function refresh(){
    if(!saved.open)return;
    const current=++version;
    let list;
    try{list=read()}catch{box.textContent=unavailable;return}
    box.textContent=list.length?'':'메뉴 가격을 비교할 때 ♡ 찜하기를 눌러보세요.';
    const queue=[],shops=new Map();
    for(const c of list){
      const row=node('div'),a=node('a',c.name+' · '+c.menu),status=node('div','현재 가격 확인 중');
      row.className='pb-fav';a.href=url(c);
      row.append(a,button('해제',()=>{try{toggle(c)}catch{status.textContent=unavailable}}),status);box.append(row);
      queue.push(async()=>{
        try{
          if(!shops.has(c.id))shops.set(c.id,lookup(c.id));
          const shop=await shops.get(c.id),menu=shop.menus.find(m=>m.anchor===c.anchor);
          if(!menu||c.menu!==menu.name||c.name!==shop.name){status.textContent='가게 또는 메뉴 정보가 바뀌었습니다. 다시 확인하세요.';return}
          const lines=[];
          for(const o of exact(menu.offers)){
            const was=c.offers.find(p=>p.app===o.app);
            const delta=was?o.price-was.price:0;
            lines.push(o.app+' '+won(o.price)+' · '+(!was?'새 가격':o.checked<was.checked?'확인일 이전 자료':!delta?'변동 없음':won(Math.abs(delta))+(delta<0?' 내림':' 오름')));
          }
          status.textContent=lines.join('\n')||'확인 가능한 가격이 없습니다.';
        }catch{status.textContent='현재 가격을 불러오지 못했습니다.'}
      });
    }
    async function run(){while(version===current&&queue.length)await queue.shift()()}
    await Promise.all([run(),run(),run()]);
  }
  saved.ontoggle=refresh;
  window.addEventListener('yeosu-pins',refresh);
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
  if(saved.open)refresh();
  function reveal(){
    if(['#saved','#prices'].includes(location.hash)){
      const d=document.querySelector(location.hash);d.open=true;
      requestAnimationFrame(()=>d.scrollIntoView());
    }
  }
  window.addEventListener('hashchange',reveal);reveal();
  document.querySelector('#daily-actions')?.addEventListener('click',e=>{if(e.target.closest('a')&&location.hash==='#saved')reveal()});
  const daily=document.querySelector('[data-card]');
  if(daily)actions(document.getElementById('daily-actions'),JSON.parse(daily.dataset.card),document.querySelector('#today h2 small').textContent);
}
if(typeof document!=='undefined'&&document.getElementById('favorites'))favorites();

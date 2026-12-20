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
    document.head.append(Object.assign(node('link'),{id:'price-actions-style',rel:'stylesheet',href:'/menus/price-actions.css?v=1'}));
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
let sdk;
function script(src,integrity){
  return new Promise((resolve,reject)=>{
    const s=Object.assign(node('script'),{src,onload:resolve,onerror:reject});
    if(integrity)Object.assign(s,{integrity,crossOrigin:'anonymous'});
    document.head.append(s);
  });
}
function kakao(){
  return sdk??=(async()=>{
    if(!window.Kakao?.Share)await script('https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js',
      'sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj');
    if(!window.Kakao.isInitialized()){
      if(!window.DAEDONG_KAKAO_JAVASCRIPT_KEY)await script('/kakao-web-config.js?v=1');
      if(!window.DAEDONG_KAKAO_JAVASCRIPT_KEY)throw Error();
      window.Kakao.init(window.DAEDONG_KAKAO_JAVASCRIPT_KEY);
    }
  })().catch(e=>{sdk=null;throw e});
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
function actions(target,c,date){
  styles();
  const bar=node('div'),hint=node('div'),panel=node('div');
  bar.className='pb-buttons';panel.className='pb-buttons';panel.hidden=true;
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
  if(c.offers.length>=2){
    const text=caption(c),href=url(c);
    const talk=button('카카오톡',async()=>{
      try{
        await window.Kakao.Share.sendDefault({objectType:'text',text,link:{mobileWebUrl:href,webUrl:href},buttonTitle:'가격 비교 보기'});
      }catch{notify('카카오톡을 열 수 없어요. 가격과 링크를 복사해 보내세요.')}
    });
    const share=button('가격 공유',async()=>{
      panel.hidden=!panel.hidden;share.setAttribute('aria-expanded',String(!panel.hidden));notify('');
      if(panel.hidden)return;
      talk.disabled=true;talk.textContent='카카오톡 준비 중';
      try{await kakao();talk.disabled=false;talk.textContent='카카오톡'}
      catch{talk.textContent='카카오톡 연결 불가';notify('가격과 링크를 복사하거나 기기 공유를 이용하세요.')}
    });
    bar.append(share);panel.append(talk);
    if(navigator.share)panel.append(button('기기 공유',async()=>{
      try{await navigator.share({title:'여수맛지도',text,url:href})}catch(e){if(e.name!=='AbortError')notify('가격과 링크 복사를 이용하세요.')}
    }));
    panel.append(button('가격과 링크 복사',async()=>{
      const content=text+'\n'+href;
      try{await navigator.clipboard.writeText(content);notify('가격과 링크를 복사했습니다.')}
      catch{const t=node('textarea');t.readOnly=true;t.value=content;hint.replaceChildren(t);t.select()}
    }));
    if(date)bar.append(button('카드 저장',()=>download(c,date)));
  }
  const more=node('a','찜 목록');more.href='/compare/#saved';bar.append(more);
  target.replaceChildren(bar,panel,hint);
}
export function mountActions(target,shop,item){
  if(!target)return;
  const c=card(shop,item);
  if(valid(c)&&c.offers.length)actions(target,c);
}
export async function mountSheet(target,id,item,shown){
  if(!/^[0-9a-f]{16}$/.test(id)||!item?.id||!shown.some(o=>o.unit&&!o.reference))return;
  try{
    const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id+'|'+item.id));
    const anchor=[...new Uint8Array(hash).slice(0,7)].map(b=>b.toString(16).padStart(2,'0')).join('');
    const shop=await lookup(id),menu=shop.menus.find(m=>m.anchor===anchor);
    if(!target.isConnected||!menu)return;
    const prices=exact(menu.offers);
    if(prices.length&&prices.every(p=>shown.some(o=>(o.key==='baemin'?'배민':o.label)===p.app&&!o.reference&&p.price===o.unit)))mountActions(target,shop,menu);
  }catch{/* A missing price snapshot must not prevent ordering. */}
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

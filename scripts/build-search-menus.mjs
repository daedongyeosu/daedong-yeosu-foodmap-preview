import {menuFooterAd} from './menu-ad.mjs';
import {foodPage,datedMinima} from './food-source.mjs';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {landingTag,landingScript} from './search-landing.mjs';
import {chooseEvidence,evidence,area,structuredItem,comparisons,when,price} from './compare-search.mjs';
import {priceBrief} from './price-brief.mjs';
import {offerRef,publishOffers,storeGuide} from './order-guide.mjs';
import {fingerprint,offerDigest,storeIdentity} from './menu-revision.mjs';
import {orderFacts,orderNotes,orderExample,feeExamples,deliveryRates} from './order-evidence.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const load=f=>JSON.parse(read(f));
const hash=s=>createHash('sha256').update(s).digest('hex').slice(0,14);
const origin='https://daedongmap.com';
const idPattern=/^[a-f0-9]{16}$/;
const apps={mukkebi:'먹깨비',ddangyo:'땡겨요',baemin:'배민',coupang:'쿠팡이츠',yogiyo:'요기요'};
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const schema=value=>JSON.stringify(value).replaceAll('<','\\u003c');
const amountPattern=/^[1-9]\d{0,2}(?:,\d{3})*(?:~[1-9]\d{0,2}(?:,\d{3})*)?원$/;
function part(src,from,to){
  const i=src.indexOf(from),j=src.indexOf(to,i+from.length);
  assert(i>=0&&j>i,'Client projection changed: '+from);
  return src.slice(i,j);
}

// Reuse the production display logic. No network, app startup or purchase code runs here.
function client(){
  const src=read('store-menu-preview.js');
  const ctx=vm.createContext({URL,Intl,location:new URL(origin),navigator:{userAgent:'Android'},
    storeById:id=>ctx.store,
    resolveStoreChannels(store){
      const route=key=>store.routes[key]?{url:store.routes[key]}:null;
      return {primaryOrder:{mukkebi:route('mukkebi'),ddangyo:route('ddangyo')},
        externalOrder:{baemin:route('baemin'),coupangEats:route('coupang'),yogiyo:route('yogiyo')}};
    }});
  ctx.window=ctx;
  const api=read('data-api.js');
  const next=api.includes('function withPublicOrderRoutes(')?'function withPublicOrderRoutes(':'async function withReviewDeliveryConditions(';
  vm.runInContext(part(api,'function publicMukkebiStoreId(',next),ctx);
  vm.runInContext(part(read('rc3-fixes.js'),'const RC3_BONJUK_DELIVERY_DETAILS =','const RC3_DELIVERY_DETAIL_APPS')+
    '\nthis.pilots=RC3_BONJUK_DELIVERY_DETAILS;',ctx);
  const safeHref=read('app.js').match(/^function safeHref\(value\).*$/mu)?.[0];
  assert(safeHref);
  const app=read('app.js');
  vm.runInContext(safeHref+'\n'+app.match(/^const EXTERNAL_APP_KEYS = .*$/mu)[0]+'\n'+
    part(app,'function isCustomerUsableExternalRoute(','function isPlaceholderAreaLabel('),ctx);
  for(const f of ['menu-family-model.js','baemin-menu-order-links.js','provider-menu-order-links.js'])vm.runInContext(read(f),ctx);
  const slices=[
    ['const menuPriceFormatter =','const menuPriceRequests ='],
    ['const MENU_ORDER_LINK_HOSTS =','const INITIAL_MENU_RENDER_COUNT'],
    ['const MENU_PREFIX_PRICE_PATTERN =','let menuCloseActivatedAt'],
    ['function isQuarantinedMenuImage(','function menuHeroImage('],
    ['function menuDisplayPriority(','async function fetchMenuOrderLinkData('],
    ['function appendCoupangMenuAdditions(','function phoneHref('],
    ['function orderChannels(','function primaryOrderMarkup('],
    ['function formattedMenuAppPrice(','function menuPriceComparisonMarkup(']
  ];
  vm.runInContext(slices.map(([a,b])=>part(src,a,b)).join('\n'),ctx);
  return ctx;
}

function project(ctx,store,items,links,prices,extras){
  ctx.store=store;
  const menu=ctx.menuWithoutQuarantinedImages({storeId:store.id,storeName:store.name,items});
  const existing=extras?ctx.appendCoupangMenuAdditions(menu,store,links):menu;
  const ordered=ctx.orderedMenu(ctx.appendReviewedMenuAdditions(existing,store,prices,false));
  const channels=ctx.menuPriceChannels(store);
  return ordered.items.flatMap(card=>card.__variants?.length?card.__variants:[card]).map(item=>{
    const routes={...ctx.knownProductionMenuLinks(store,item),...(links?ctx.menuLinksForStore(store,item,links,true):{})};
    const offers=[];
    for(const [key,label] of Object.entries(apps)){
      if(!routes[key]&&!ctx.channelUrl(channels[key]))continue;
      const {amount,checked}=ctx.menuAppPrice(prices,key,routes[key],item,channels[key]);
      if(!amount)continue;
      assert(amountPattern.test(amount));
      const ref=offerRef(label,routes[key],links&&ctx.formattedMenuAppPrice(prices,key,routes[key])===amount);
      offers.push({label,amount,checked,ref});
    }
    return {anchor:hash(store.id+'|'+item.id),name:item.name,category:item.category,description:item.description,offers};
  });
}

export function renderMenu(store,rows,date,preview=false,legacy=false,related=[],topics=[]){
  const {id,name,district}=store;
  const category=legacy?store.category:menuCategory(store);
  assert(idPattern.test(id));
  const url=origin+'/menus/'+id+'/';
  const cited=!legacy&&chooseEvidence(rows.map(item=>evidence(store,item,date)));
  const featured=cited?.item||(!legacy&&rows.find(r=>r.offers.length>0));
  const place=['여수',area(district)].filter(Boolean).join(' ');
  const title=legacy?name+' 메뉴·가격 | 여수맛지도':
    place+' '+name+(featured&&featured.name.length<=40?' '+featured.name:'')+' 메뉴·가격 | 여수맛지도';
  const where=['여수시',district,category].filter(Boolean).join(' · ');
  const description=where+' '+name+'의 '+(rows.length?rows.slice(0,3).map(r=>r.name).join(', ')+' 등 메뉴와 주문앱별 확인 가격입니다.':'가게 정보와 주문 방법입니다.');
  const checked=new Set(rows.flatMap(r=>r.offers.map(o=>o.checked).filter(Boolean)));
  const dates=[...checked].map(v=>v.match(/(\d{4})\.\s*(\d+)\.\s*(\d+)\./)).filter(Boolean).map(m=>m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0')).sort();
  const range=dates.length?'가격 확인 '+dates[0]+(dates[0]!==dates.at(-1)?' ~ '+dates.at(-1):''):'';
  const info={'@context':'https://schema.org','@type':'Restaurant',name,url,areaServed:'전라남도 여수시',
    ...(rows.length?{hasMenu:{'@type':'Menu',name:name+' 메뉴',url:url+'#menu',inLanguage:'ko-KR'}}:{})};
  const menu=rows.map(({name,offers,anchor})=>{
    assert(/^[0-9a-f]{14}$/.test(anchor)&&name?.trim());
    const text=offers.map(({label,amount})=>{
      assert(Object.values(apps).includes(label)&&amountPattern.test(amount));
      return label+' '+amount;
    }).join(' · ');
    return '<li id="m-'+anchor+'"><b>'+escape(name)+'</b>'+(legacy?'':' ')+'<span>'+(text||'가격은 주문앱에서 확인')+'</span></li>';
  }).join('\n');
  const cases=legacy||!store.feeDay?[]:rows.map(item=>({store,item,district:area(district),
    prices:item.offers.map(o=>({...o,...price(o.amount)}))}));
  const example=cases.length?orderExample(cases,when,store.feeDay,date,true)+feeExamples(cases,when,store.feeDay,date):'';
  const back='<a class="open" href="/?store='+id+'">맛지도에서 가게 보기 →</a>';
  const uniqueLinks=[...new Map(related.map(link=>[link.url,link])).values()];
  const relatedLinks=uniqueLinks.length?'<details><summary>다른 가게와 메뉴 가격 비교</summary><div class="chips">'+
    uniqueLinks.map(link=>'<a href="'+escape(link.url)+'">'+escape(link.title)+'</a>').join('')+'</div></details>':'';
  const amounts=featured?featured.offers.map(o=>o.label+' '+o.amount+(when(o.checked)?' ('+when(o.checked)+' 확인)':'')).join(' · '):'';
  const lead=cited?cited.text:featured?name+' '+featured.name+' — '+amounts:'';
  const minimums=legacy?[]:datedMinima(store);
  const notes=legacy?'':orderNotes(store);
  const travel=legacy?'':'<section><h2>여수 여행 중 먹거리 찾기</h2><div class="chips">'+
    topics.map(t=>'<a href="'+escape(t.url)+'">'+escape(t.name)+'</a>').join('')+
    '<a href="/compare/travel/">여행 질문 전체 보기</a></div></section>';
  const body='<nav><a href="/">여수맛지도</a> / <a href="/menus/">가게 목록</a>'+(legacy?'':' / <a href="/compare/">가격 비교</a>')+'</nav>'+
    '<header><p>'+escape(where)+'</p><h1>'+escape(name)+'</h1>'+back+'</header>'+
    '<main id="menu"><h2'+(featured?' class="menu-question"':'')+'>'+(featured?escape(place+' '+name)+' 메뉴별 배달 가격은 얼마인가요?':'메뉴')+(rows.length&&!featured?' <small>'+rows.length+'개</small>':'')+'</h2>'+
    (lead?'<p class="note">전체 '+rows.length+'개 중 '+rows.filter(r=>r.offers.length).length+'개 메뉴의 가격을 확인했습니다.<br>'+escape(lead)+(cited?' <a href="#m-'+cited.item.anchor+'">메뉴 가격 보기</a>':'')+'</p>':'')+
    notes+example+(legacy?'':storeGuide(id,rows))+
    (rows.length?'<p class="note">'+escape(range||'주문앱별 확인 가격')+'<br>옵션과 배달비는 별도입니다. 현재 가격과 주문 가능 여부는 주문앱에서 확인해 주세요.</p><ul>'+menu+'</ul>':'<p>아직 등록된 메뉴가 없습니다.</p>')+
    relatedLinks+(!legacy&&store.districtPath?'<p><a href="'+escape(store.districtPath)+'#district-shops">'+escape(area(district))+' 가게별 메뉴판 더 보기</a></p>':'')+travel+'</main>'+
    (legacy?'':menuFooterAd({url,preview,count:rows.filter(r=>r.offers.length).length}))+
    '<footer>'+back+(legacy?'':'<p><a href="/">daedongmap.com</a> · <a href="/privacy/">개인정보처리방침</a></p>')+'<p>여수맛지도 · 목록 작성 '+escape(date)+'</p></footer>';
  if(!legacy){
    info['@id']=url+'#restaurant';
    info.address={'@type':'PostalAddress',addressCountry:'KR',addressLocality:'여수시'};
    if(minimums.length)info.description=name+' 배달 최소주문금액 · '+minimums.join(' · ')+'. 주문 전 앱에서 확인하세요.';
    const districtName=area(district);
    if(districtName)info.containedInPlace={'@type':'Place',name:'전라남도 여수시 '+districtName};
    if(rows.length)info.hasMenu.hasMenuItem=rows.map(item=>{
      const meal=structuredItem(item);
      // Stable identity for a specific branch and portion, including across comparison pages.
      meal['@id']=url+meal.url;
      return meal;
    });
  }
  const sample=featured&&featured.offers.find(o=>when(o.checked));
  const snippet=sample?featured.name+' '+sample.label+' '+sample.amount+' ('+when(sample.checked)+' 확인). ':'';
  const summary=legacy?description:cited?place+' '+cited.text:'여수맛지도 · '+place+' '+name+' · '+
    (minimums.length?'배달 최소주문금액 '+minimums.join(' · ')+'. ':'')+
    (snippet||(!minimums.length?description:''))+'배달비와 추가 옵션은 별도입니다.';
  if(!legacy)info.mainEntityOfPage=foodPage(url,title,summary,[['가게 목록','/menus/']]);
  if(cited)info.mainEntityOfPage.about={'@type':'MenuItem',name:cited.item.name,url:origin+cited.url};
  return layout({url,title,description:summary,info,body,preview,legacy});
}

function layout({url,title,description,info,body,preview,legacy}){
  // A reader with a small byte budget should see the actual menu before the full offer graph.
  const graph=info?'<script type="application/ld+json">'+schema(info)+'</script>':'';
  return '<!doctype html>\n<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
    '<title>'+escape(title)+'</title><meta name="description" content="'+escape(description)+'">'+
    '<meta name="robots" content="'+(preview?'noindex,follow':'index,follow,max-snippet:-1')+'">'+
    '<link rel="canonical" href="'+url+'"><link rel="stylesheet" href="/menus/menu.css">'+
    (legacy?'':landingTag)+
    (legacy?graph:'<meta property="og:title" content="'+escape(title)+'"><meta property="og:description" content="'+escape(description)+'"><meta property="og:url" content="'+url+'">')+
    '</head><body>'+body+(legacy?'':graph)+'</body></html>\n';
}


// Reviewed against the shop's own menu (돌게장정식, 생선구이, 꽃게탕).
// Only correct the mismatched listing while the branch and original tag match.
function menuCategory(store){
  if(store.id==='ba3197310ce45892'&&store.name==='여수명동게장'&&store.district==='봉산동'&&
    store.category==='카페/디저트/베이커리/아이스크림/빙수')return '한식';
  return store.category;
}
function directory(stores,preview){
  const byCategory=Map.groupBy(stores,s=>menuCategory(s)||'기타');
  const groups=[...byCategory.keys()].sort((a,b)=>a.localeCompare(b,'ko'));
  const nav=groups.map(g=>'<a href="#c-'+hash(g)+'">'+escape(g)+'</a>').join(' ');
  const sections=groups.map(g=>{
    const list=byCategory.get(g).sort((a,b)=>a.name.localeCompare(b.name,'ko'));
    return '<section id="c-'+hash(g)+'"><h2>'+escape(g)+' <small>'+list.length+'곳</small></h2><ul class="directory">'+
      list.map(s=>'<li><a href="/menus/'+s.id+'/">'+escape(s.name)+'</a><small>'+escape(s.district)+'</small></li>').join('\n')+'</ul><a href="#top">위로 ↑</a></section>';
  }).join('\n');
  return layout({url:origin+'/menus/',title:'여수 음식점 메뉴와 주문앱 가격 | 여수맛지도',
    description:'여수시 음식점 메뉴판을 업종별로 살펴보고 주문앱별 가격을 비교하세요.',preview,
    body:'<nav id="top"><a href="/">여수맛지도</a> / <a href="/compare/">동네별 가격 비교</a> / <a href="/compare/travel/">여수 여행 음식</a></nav><header><p>여수시 · '+stores.length.toLocaleString('ko-KR')+'곳</p><h1>가게별 메뉴와 가격</h1></header><main><div class="chips">'+nav+'</div>'+sections+'</main><footer><a href="/privacy/">개인정보처리방침</a></footer>'});
}

// Keep the full menu-name lookup local to the requested district. Never export internal fields.
export function saveStoreIndex(catalog,save){
  const byArea=new Map(),stores=[];
  for(const {store,items} of catalog){
    const district=area(store.district),group=district?hash(district):'';
    stores.push([store.name,'/menus/'+store.id+'/',items.filter(item=>item.offers.length>=2).length,district,group]);
    if(!group)continue;
    if(!byArea.has(group))byArea.set(group,{});
    byArea.get(group)[store.id]=items.map(item=>[item.name,item.anchor]);
  }
  for(const [key,rows] of byArea)save('compare-area-'+key+'.json',JSON.stringify(rows));
  save('compare-stores.json',JSON.stringify(stores.sort((a,b)=>a[0].localeCompare(b[0],'ko'))));
}
// Only link to public HTML pages produced in this build. Never copy menu data to the home page.
export function priceDirectory(html,pages,{districts,foods,study}){
  const start='<!-- price-directory:start -->',end='<!-- price-directory:end -->';
  if(!pages.has('order'))html=html.replace('href="/compare/order/">배달앱 비교','href="/compare/">가격 비교');
  const left=html.indexOf(start),right=html.indexOf(end);
  assert(left>=0&&right>left&&left===html.lastIndexOf(start)&&right===html.lastIndexOf(end),'Price navigation markers');
  const group=(label,entries)=>{
    const links=entries.map(({name,kind,url})=>{
      const slug=url.match(/^\/compare\/([a-z0-9-]+)\/$/)?.[1];
      assert(slug&&pages.has(slug),'Unknown comparison page');
      return '<a href="'+url+'">'+escape(kind||name)+'</a>';
    }).join('');
    return links?'<details><summary>'+label+'</summary><nav aria-label="'+label+'">'+links+'</nav></details>':'';
  };
  const report=study&&pages.has('order')?'<p>'+escape(study.intro)+'</p><a href="/compare/order/#field-report">배달비가 다르면 어느 쪽이 쌀까? 실제 메뉴로 계산하기</a>':'';
  const nav=report+group('음식별 가격 보기',foods)+group('동네별 가격 보기',districts);
  return html.slice(0,left+start.length)+'\n      '+nav+'\n      '+html.slice(right);
}

export function build(folder,history=[]){
  assert(!path.resolve(folder).startsWith(root+path.sep),'Keep input outside the web root');
  const input=f=>fs.readFileSync(path.join(folder,f),'utf8');
  const stores=JSON.parse(input('initial-stores.json'));
  const scope=JSON.parse(input('public-scope.json'));
  const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date(scope.checkedAt));
  const rows=input('public-store-menu-snapshot.jsonl').trim().split('\n').map(JSON.parse);
  const records=new Map(rows.map(r=>[r.id,r]));
  const visible=new Set(scope.ids);
  const forbidden=new Set([...part(read('data-api.js'),'const CUSTOMER_HIDDEN_STORE_IDS = new Set([',']);').matchAll(/'([0-9a-f]{16})'/g)].map(m=>m[1]));
  assert(!scope.nativeError&&stores.length>2000&&new Set(stores.map(x=>x.id)).size===stores.length);
  assert([...visible,...scope.aliasIds].every(id=>records.has(id)&&!records.get(id).error),'Incomplete input');
  const index=load('data/menu-order-links/index.json');
  const indexed=Object.fromEntries(['stores','storesWithPrices','storesWithCoupangAdditions'].map(k=>[k,new Set(index[k])]));
  function overlay(id,kind,key){
    if(!indexed[key].has(id))return null;
    const rec=load('data/menu-order-'+kind+'/'+id+'.json');
    assert.equal(rec.storeId,id);
    return rec;
  }
  const ctx=client();
  const preview=read('CNAME').trim()==='preview.daedongmap.com';
  const stats={date,preview,stores:stores.length,menus:0,items:0,priced:0,prices:0,pricedStores:0};
  const pages=new Map(),catalog=[],sources={},expectedOffers={};
  const conditions=Object.fromEntries([...'0123456789abcdef'].map(k=>
    [k,load('data/delivery-store-order-conditions/'+k+'.json').stores]));
  const tariffs=new Map();
  const feeDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
  const at=Date.parse(feeDay+'T00:00:00+09:00');
  pages.set('index.html',directory(stores,preview));
  // Only eligibility flags are published. No store links or menu data go in the homepage.
  const cardApps=Object.create(null);
  for(const store of stores){
    const {id}=store;
    assert(idPattern.test(id)&&visible.has(id)&&!forbidden.has(id)&&store.visible&&store.name.trim(),id);
    const rec=records.get(id);
    const routes={};
    for(const key of [id,...store.aliases]){
      assert(idPattern.test(key)&&!forbidden.has(key)&&records.has(key),key);
      for(const [provider,address] of Object.entries(records.get(key).routes)){
        if(ctx.excludedAliasRoute(id,key,provider))continue;
        const url=ctx.safeHref(address);
        if(url!=='#'&&ctx.isCustomerUsableExternalRoute(provider,url))routes[provider]=url;
        else delete routes[provider];
      }
    }
    cardApps[id]=(routes.baemin?1:0)|(routes.coupang?2:0)|(routes.yogiyo?4:0);
    let items=[];
    if(store.hasMenu){
      assert(rec.items?.length,'Missing menu '+id);
      const links=overlay(id,'links','stores');
      const prices=overlay(id,'prices','storesWithPrices');
      items=project(ctx,{...store,routes},rec.items,links,prices,indexed.storesWithCoupangAdditions.has(id));
      assert.equal(new Set(items.map(x=>x.anchor)).size,items.length,id);
    }
    if(items.length)stats.menus++;
    if(items.some(x=>x.offers.length))stats.pricedStores++;
    for(const item of items){
      stats.items++;
      if(item.offers.length)stats.priced++;
      stats.prices+=item.offers.length;
    }
    // Preserve the original content fingerprint across the initial schema migration.
    // The catalog fingerprint measures source changes. The published page hash
    // separately covers the reviewed display district and all comparison links.
    const sourceStore=store.catalogDistrict===undefined?store:{...store,district:store.catalogDistrict};
    const sourceHtml=renderMenu(sourceStore,items,date,preview,true);
    sources[id]=fingerprint(sourceHtml,null,date).hash;
    expectedOffers[id]={
      store:storeIdentity(sourceHtml),
      digest:offerDigest(items.map(item=>[item.anchor,escape(item.name),item.offers.map(o=>o.label+' '+o.amount)]))
    };
    const facts=orderFacts(conditions[id[0]][id],routes,apps,ctx.samePublicDeliveryStore,date,
      id==='ba870ddfedb99508'?ctx.pilots:undefined,ctx.sharedCoupangHours);
    // Reuse the map's branch match, expiry, tier and area checks. No customer address.
    const shard=id[0],filename='data/address-fees-v1/'+shard+'.json';
    if(!tariffs.has(shard))tariffs.set(shard,fs.existsSync(path.join(root,filename))?load(filename):{});
    const deliveryRate=deliveryRates(tariffs.get(shard)[id],routes,apps,facts,ctx.areaRate,at,ctx.feeSample);
    catalog.push({store:{...store,orderFacts:facts,deliveryRate},items});
  }
  const related=new Map(), dishIndex=[],localIndex=[];
  const dest=path.join(root,'menus');
  const save=(file,content)=>{
    const full=path.join(dest,file);
    fs.mkdirSync(path.dirname(full),{recursive:true});
    fs.writeFileSync(full,content);
  };
  const keep=new Set(stores.map(x=>x.id));
  const today=feeDay;
  const brief=stats.prices>10000?priceBrief(today,history):null;
  const guide=publishOffers(catalog,date,save,{when,price,area},brief);
  guide.asOf=today;
  if(brief)guide.brief=brief.finish(save);
  if(stats.prices>10000)assert(guide.chosen.length>=2&&guide.linked>0&&guide.comparable>0,'Missing verified examples');
  const topics=new Map();
  const homeLinks={},moves=new Map(),districtPaths=new Map();
  const comparison=comparisons(catalog,preview,related,dishIndex,localIndex,guide,undefined,topics,homeLinks,moves,districtPaths);
  const home=read('index.html').replace('</head>',
    `<script id="card-order-apps" type="application/json">${schema(cardApps)}</script>\n</head>`);
  if(home.includes('<!-- price-directory:start -->')){
    if(stats.prices>10000)assert(comparison.has('order')&&homeLinks.foods.length&&homeLinks.districts.length,'Missing price navigation');
    fs.writeFileSync(path.join(root,'index.html'),priceDirectory(home,comparison,homeLinks));
  }
  for(const {store,items} of catalog){
    store.feeDay=feeDay;
    store.districtPath=districtPaths.get(area(store.district));
    pages.set(store.id+'/index.html',renderMenu(store,items,date,preview,false,related.get(store.id),topics.get(store.id)));
  }
  if(fs.existsSync(dest))for(const dir of fs.readdirSync(dest,{withFileTypes:true})){
    if(dir.isDirectory()&&idPattern.test(dir.name)&&!keep.has(dir.name)){
      const file=path.join(dest,dir.name,'index.html');
      assert(fs.readFileSync(file,'utf8').includes('href="'+origin+'/menus/'+dir.name+'/"'));
      fs.unlinkSync(file);
      const offers=path.join(dest,dir.name,'offers.json');
      if(fs.existsSync(offers))fs.unlinkSync(offers);
      const empty=path.dirname(file);
      if(fs.readdirSync(empty).length===0)fs.rmdirSync(empty);
    }
  }
  save('compare-list.json',JSON.stringify(dishIndex));
  save('compare-local.json',JSON.stringify(localIndex));
  saveStoreIndex(catalog,save);
  save('search-landing.js',landingScript(read('app.js')));
  for(const [file,html] of pages)save(file,html);
  if(!preview){
    const xml=read('sitemap.xml').replace(/\r\n?/g,'\n').replace(/^[ \t]*<url><loc>https:\/\/daedongmap\.com\/menus\/(?:[a-f0-9]{16}\/)?<\/loc>.*<\/url>\n/gm,'');
    const loc=[...pages.keys()].map(k=>'  <url><loc>'+origin+'/menus/'+k.replace('index.html','')+'</loc></url>').join('\n');
    assert(xml.includes('</urlset>'));
    fs.writeFileSync(path.join(root,'sitemap.xml'),xml.replace('</urlset>',loc+'\n</urlset>'));
  }
  console.log(JSON.stringify(stats));
  return {sources,comparison,expectedOffers,stats,moves};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))build(process.argv[2]);

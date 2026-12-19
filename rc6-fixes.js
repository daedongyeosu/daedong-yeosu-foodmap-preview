const RC6_RAIN_MODE_URL='https://daedong-yeosu-admin.sisakim.chatgpt.site/api/rain-mode';
const RC6_REGION_CODE=window.DAEDONG_REGION?.code||'yeosu',RC6_IS_GOHEUNG=RC6_REGION_CODE==='goheung';
const RC6_REGION_NAME=window.DAEDONG_REGION?.shortName||'여수',RC6_DEFAULT_AREA=window.DAEDONG_REGION?.defaultArea||'여수시 전체';
let rc6Coordinates={},rc6BannerTargets={},rc6StorePriority={},rc6HeroCampaigns={campaigns:{},virtualStores:{}},rc6RainMode='normal',rc6CampaignVirtualStores=new Map(),rc6CampaignMenuSlides=new Map(),rc6StoreByIdBase=null,rc6ManagedStoreIds=new Set(),rc6SharedManagedStoreIds=new Set(),rc6DeprioritizedStoreIds=new Set(),rc6Pointer=null,rc6LocationCache={key:'',stores:[]},rc6ChannelSortingInstalled=false,rc6HeroRenderKey='',rc6HeroDayTimer=0,rc6HeroAutoplayTimer=0,rc6ActiveHeroDay='';
const rc6AppRegisteredStoresBase=appRegisteredStores;
const rc6PhoneStoresBase=fxPhoneStores;
const rc6DirectBrandsBase=fxDirectBrands;
const rc6OpenBrandHubBase=fxOpenBrandHub;
// Referral priority belongs to this document's URL, never to saved customer state.
const RC6_PARTNER_KEY=location.pathname==='/s'?'shared-yeosu':'';
let rc6PartnerStoreIds=new Set();
function rc6PartnerActive(){return !RC6_IS_GOHEUNG&&rc6PartnerStoreIds.size>0;}
function rc6PartnerTier(store){return rc6PartnerActive()&&!rc6PartnerStoreIds.has(String(store?.id??store?.store_id??''))?1:0;}
function rc6ApplyPartnerPriority(items){
 if(!rc6PartnerActive())return items;
 return items.map((item,index)=>({item,index,store:item?.store||item,quality:rc6DiscoveryTier(item?.store||item)})).sort((a,b)=>compareStoreBusinessStatus(a.store,b.store)||(a.store.rc6LocationBucket??9)-(b.store.rc6LocationBucket??9)||a.quality-b.quality||rc6PartnerTier(a.store)-rc6PartnerTier(b.store)||a.index-b.index).map(row=>row.item);
}
function rc6ConfigurePartnerPriority(){
 const profiles=rc6StorePriority.referralProfiles||{};
 const profile=Object.hasOwn(profiles,RC6_PARTNER_KEY)?profiles[RC6_PARTNER_KEY]:null;
 rc6PartnerStoreIds=new Set(!RC6_IS_GOHEUNG&&profile?.enabled===true?(profile.storeIds||[]).map(String):[]);
}
const rc6Verified=store=>Boolean(store&&store.coordinateVerified&&Number.isFinite(store.lat)&&Number.isFinite(store.lng));
async function rc6ApplyCoordinates(){for(let index=0;index<canonicalStores.length;index+=1){const store=canonicalStores[index],row=rc6Coordinates[String(store.id)],catalogLat=Number(store.lat),catalogLng=Number(store.lng),hasCatalogCoordinates=store.lat!==null&&store.lat!==''&&store.lng!==null&&store.lng!==''&&Number.isFinite(catalogLat)&&Number.isFinite(catalogLng);if(row&&row.status==='verified'&&Number.isFinite(Number(row.latitude))&&Number.isFinite(Number(row.longitude))){store.lat=Number(row.latitude);store.lng=Number(row.longitude);store.coordinateSource='verified-static';store.coordinateVerified=true;}else if(hasCatalogCoordinates){store.lat=catalogLat;store.lng=catalogLng;store.coordinateSource=store.coordinateSource||'verified-catalog';store.coordinateVerified=true;}else{store.lat=null;store.lng=null;store.coordinateSource='';store.coordinateVerified=false;}const inferred=storeNeighborhoods(store),coordinateNeighborhood=!store.verifiedDistrict&&rc6Verified(store)?closestNeighborhoodForCoordinates({lat:store.lat,lng:store.lng}):'';store.neighborhoods=[...new Set([...inferred,...(coordinateNeighborhood?[coordinateNeighborhood]:[])])];store.primaryNeighborhood=store.neighborhoods[0]||'';if((index+1)%48===0&&index+1<canonicalStores.length)await yieldToMainThread();}coordinateStores=canonicalStores.filter(rc6Verified);rc6LocationCache={key:'',stores:[]};}
function rc6ApplyStorePriority(){rc6ManagedStoreIds=new Set((rc6StorePriority.managedStoreIds||[]).map(String));rc6SharedManagedStoreIds=new Set((rc6StorePriority.sharedManagedStoreIds||[]).map(String));rc6DeprioritizedStoreIds=new Set((rc6StorePriority.deprioritizedStoreIds||[]).map(String));categoryPriorityOverrides={...LOCATION_CATEGORY_PRIORITY_OVERRIDES,...(rc6StorePriority.categoryPriorityOverrides||{})};canonicalStores.forEach(store=>{const id=String(store.id);store.managed=rc6ManagedStoreIds.has(id);store.sharedManaged=!store.managed&&rc6SharedManagedStoreIds.has(id);store.deprioritized=rc6DeprioritizedStoreIds.has(id);});rc6LocationCache={key:'',stores:[]};}
function rc6OwnershipTier(store){const id=String(store?.id??store?.store_id??'');return rc6PartnerActive()?(rc6PartnerStoreIds.has(id)?0:rc6DeprioritizedStoreIds.has(id)?3:2):rc6ManagedStoreIds.has(id)?0:rc6SharedManagedStoreIds.has(id)?1:rc6DeprioritizedStoreIds.has(id)?3:2;}
async function rc6LoadRainMode(){
 if(RC6_IS_GOHEUNG)return'normal';
 try{const response=await fetch(RC6_RAIN_MODE_URL,{cache:'no-store',headers:{accept:'application/json'},signal:AbortSignal.timeout(4500)});if(!response.ok)throw new Error('rain mode');const data=await response.json();return['normal','rain1','rain2','rain3'].includes(data?.mode)?data.mode:'normal';}catch{return'normal';}
}
function rc6RainManagedRatio(){return rc6RainMode==='rain1'?.7:rc6RainMode==='rain2'?.4:rc6RainMode==='rain3'?0:1;}
function rc6ApplyRainExposure(candidates,limit){
 const rows=[...candidates],ratio=rc6RainManagedRatio();
 if(rc6PartnerActive())return rc6ApplyPartnerPriority(rows);if(rc6RainMode==='normal')return rows;
 const result=[],statusGroups=[];
 sortStoresByBusinessStatus(rows).forEach(store=>{const status=[storeBusinessStatusPriority(store),store.rc6LocationBucket??9,typeof rc6DiscoveryTier==='function'?rc6DiscoveryTier(store):0].join(':'),last=statusGroups[statusGroups.length-1];if(!last||last.status!==status)statusGroups.push({status,stores:[store]});else last.stores.push(store);});
 for(const group of statusGroups){
  const managed=group.stores.filter(store=>rc6OwnershipTier(store)<2),general=group.stores.filter(store=>rc6OwnershipTier(store)>=2);
  let managedIndex=0,generalIndex=0,groupPosition=0;
  while(result.length<limit&&(managedIndex<managed.length||generalIndex<general.length)){
   const managedTarget=Math.round((groupPosition+1)*ratio),preferManaged=managedIndex<managedTarget;
   if(preferManaged&&managedIndex<managed.length)result.push(managed[managedIndex++]);
   else if(generalIndex<general.length)result.push(general[generalIndex++]);
   else if(managedIndex<managed.length)result.push(managed[managedIndex++]);
   groupPosition+=1;
  }
  if(result.length>=limit)break;
 }
 return result;
}
function rc6RandomizeGull(gull){const curve=()=>`${Math.round(-20+Math.random()*40)}px`,bank=()=>`${Math.round(-11+Math.random()*22)}deg`;['a','b','c','d','e'].forEach(key=>gull.style.setProperty(`--curve-${key}`,curve()));['start','a','b','c','d','end'].forEach(key=>gull.style.setProperty(`--bank-${key}`,bank()));gull.style.setProperty('--flap',`${(.44+Math.random()*.34).toFixed(2)}s`);}
function rc6Gulls(){const shell=document.querySelector('.yeosu-night-shell');if(!shell||shell.querySelector('.rc6-gulls'))return;const layer=document.createElement('div');layer.className='rc6-gulls';layer.setAttribute('aria-hidden','true');[[12,22,11,-2,.8],[20,29,13,-6,1],[27,18,9,-9,.7],[33,25,14,-3,.9]].forEach(([y,size,duration,delay,scale],i)=>{layer.insertAdjacentHTML('beforeend',`<svg class="rc6-gull" style="--y:${y}%;--size:${size}px;--duration:${duration}s;--delay:${delay}s;--scale:${scale};--x:${62+i*8}%" viewBox="0 0 32 14"><g class="rc6-gull-flap"><path d="M2 10 Q9 2 16 9 Q23 2 30 10"/></g></svg>`);const gull=layer.lastElementChild;rc6RandomizeGull(gull);gull.addEventListener('animationiteration',event=>{if(event.target===gull)rc6RandomizeGull(gull);});});shell.prepend(layer);}
const RC6_DAILY_HERO_LIMIT=15,RC6_DAILY_STORE_HERO_LIMIT=12;
const RC6_HERO_AUTOPLAY_MS=5500;
const RC6_MAIN_SPECIAL_HERO_KEYS=new Set(['18','19','20']);
const RC6_CAMPAIGN_STORE_HERO_LIMIT=14;
const RC6_CAMPAIGN_SPECIAL_HERO_KEYS=['18','19','20'];
const RC6_HERO_LOW_FEE_CHANNEL_KEYS=['direct','ondongne','mukkebi','ddangyo','phone'];
const RC6_HERO_REQUIRED_CHANNEL_KEYS=['mukkebi','ddangyo','phone'];
const RC6_NOTION_HERO_RETURN='daedongNotionHeroReturnV1';
function rc6EnsureHeroAutoplay(){
 if(rc6HeroAutoplayTimer)return;
 rc6HeroAutoplayTimer=setInterval(()=>{
  const root=document.querySelector('#heroCarousel');
  if(document.hidden||!root||!heroCarousel||heroCarousel.destroyed||heroCarousel.count<=1)return;
  const focused=document.activeElement;
  if(heroCarousel.dragStart!==null||(root.contains(focused)&&focused.matches(':focus-visible')))return;
  heroCarousel.move(1);
 },RC6_HERO_AUTOPLAY_MS);
}
function rc6ReadNotionHeroReturn(){
 try{const saved=JSON.parse(sessionStorage.getItem(RC6_NOTION_HERO_RETURN)||'null'),age=Date.now()-Number(saved?.savedAt||0);if(!saved?.notionUrl||!saved?.image||age<0||age>=30*60*1000){sessionStorage.removeItem(RC6_NOTION_HERO_RETURN);return null;}return saved;}catch{sessionStorage.removeItem(RC6_NOTION_HERO_RETURN);return null;}
}
function rc6RememberNotionHeroReturn(slide){
 const image=slide?.querySelector('img'),notionUrl=slide?.dataset.rc6BannerNotion;if(!image||!notionUrl)return;
 try{const url=new URL(notionUrl,location.href),rawImage=image.getAttribute('src')||image.currentSrc||'',inlineImage=/^data:image\/(?:png|jpe?g|webp|gif|avif);base64,/i.test(rawImage)&&rawImage.length<=500000,imageUrl=inlineImage?rawImage:new URL(rawImage,location.href);if(url.protocol!=='https:'||(!inlineImage&&imageUrl.origin!==location.origin))return;sessionStorage.setItem(RC6_NOTION_HERO_RETURN,JSON.stringify({notionUrl:url.href,image:inlineImage?rawImage:imageUrl.href,alt:image.getAttribute('alt')||'',displayIndex:Number(slide.dataset.heroIndex)||0,savedAt:Date.now()}));}catch{}
}
function rc6SeoulDay(now=new Date()){
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 const values={};for(const part of parts)if(part.type!=='literal')values[part.type]=part.value;
 const year=Number(values.year),month=Number(values.month),day=Number(values.day);
 return{key:[values.year,values.month,values.day].join('-'),number:Math.floor(Date.UTC(year,month-1,day)/86400000)};
}
function rc6HeroHash(value){let hash=2166136261;for(const char of String(value||'')){hash^=char.charCodeAt(0);hash=Math.imul(hash,16777619);}return hash>>>0;}
function rc6HeroGroupKey(entry){
 const store=entry.rankedStore||entry.store||{},bucket=Number.isFinite(store.rc6LocationBucket)?store.rc6LocationBucket:9,tier=Number.isFinite(store.rc6OwnershipTier)?store.rc6OwnershipTier:rc6OwnershipTier(store);
 const distance=Number(store.rc6NeighborhoodDistance),band=bucket===1&&Number.isFinite(distance)?Math.floor(distance*2):0;
 return [storeBusinessStatusPriority(store),bucket,tier,band].join(':');
}
function rc6RotateHeroGroup(items,seed,dayNumber){
 if(items.length<2)return items;
 const offset=(rc6HeroHash(seed)+dayNumber)%items.length;
 const rotated=[...items.slice(offset),...items.slice(0,offset)];
 return dayNumber%2?[rotated[0],...rotated.slice(1).reverse()]:rotated;
}
function rc6DailyHeroOrder(entries,day=rc6SeoulDay()){
 const groups=[];for(const entry of entries){const key=rc6HeroGroupKey(entry),last=groups[groups.length-1];if(!last||last.key!==key)groups.push({key,items:[entry]});else last.items.push(entry);}
 const locationKey=[state.location,state.addressLabel,state.coords?.lat??'',state.coords?.lng??''].join('|');
 return groups.flatMap(group=>rc6RotateHeroGroup(group.items,locationKey+'|'+group.key,day.number)).slice(0,RC6_DAILY_STORE_HERO_LIMIT);
}
function rc6SpecialHeroEntries(day=rc6SeoulDay()){
 if(RC6_IS_GOHEUNG)return[];
 const specials=Object.entries(rc6BannerTargets).filter(([key,target])=>RC6_MAIN_SPECIAL_HERO_KEYS.has(String(key))&&target.status==='notion'&&target.notionUrl&&target.image).map(([key,target],index)=>({banner:{desktop:target.image,mobile:target.image},index:HERO_BANNERS.length+index,key:`notion-${key}`,target,store:null,tier:3,kind:'notion'}));
 return rc6RotateHeroGroup(specials,'notion-specials',day.number);
}
function rc6InterleaveHeroEntries(managed,specials){
 if(!specials.length)return managed.slice(0,RC6_DAILY_HERO_LIMIT);
 const result=[],slots=[2,6,10];let specialIndex=0;
 managed.forEach((item,index)=>{result.push(item);if(specialIndex<specials.length&&index===slots[specialIndex])result.push(specials[specialIndex++]);});
 while(specialIndex<specials.length)result.push(specials[specialIndex++]);
 return result.slice(0,RC6_DAILY_HERO_LIMIT);
}
function rc6StaticHeroBannersByStore(){
 const byId=new Map();
 HERO_BANNERS.forEach((banner,index)=>{const key=String(index+1).padStart(2,'0'),target=rc6BannerTargets[key]||{};if(target.status==='mapped'&&target.storeId)byId.set(String(target.storeId),{banner,key,target});});
 return byId;
}
function rc6HeroEnabledChannelKeys(){
 return RC6_HERO_LOW_FEE_CHANNEL_KEYS.filter(key=>{
  const serviceButton=document.querySelector(`[data-order-key="${key}"]`);
  return !serviceButton?.disabled;
 });
}
function rc6HeroRequiredChannelKeys(){
 return rc6HeroEnabledChannelKeys().filter(key=>RC6_HERO_REQUIRED_CHANNEL_KEYS.includes(key));
}
function rc6HeroHasRequiredChannels(store, required=rc6HeroRequiredChannelKeys()){
 return required.every(key=>storeHasChannel(store,key));
}
function rc6HeroExternalOrderKeys(store){
 return store?EXTERNAL_APP_KEYS.filter(key=>storeHasChannel(store,key)):[];
}
function rc6HeroOrderFooter(store){
 const methods=rc6HeroEnabledChannelKeys().filter(key=>storeHasChannel(store,key)).map(key=>({key,label:APP_META[key]?.label||key}));
 const brand=fxBrandByStore.get(String(store.id));
 if(brand)methods.push({key:'brand',label:'브랜드앱',icon:brand.icon});
 const externalKeys=rc6HeroExternalOrderKeys(store);
 methods.push(...externalKeys.map(key=>{
  const iconName=key==='coupang'?'coupang-app-store':key;
  return {key,label:APP_META[key].label,icon:`assets/order-app-icons/${iconName}.png`};
 }));
 const labels=methods.map(item=>item.label).join(' · ');
 const items=methods.map(item=>{
  const icon=item.icon?`<img class="rc6-hero-order-icon" src="${escapeHtml(item.key==='brand'?mobilePhotoPath(item.icon):item.icon)}" alt="">`:appIcon(item.key,'rc6-hero-order-icon');
  return `<span class="rc6-hero-order-method">${icon}<b>${escapeHtml(item.label)}</b></span>`;
 }).join('');
 const mobileColumns=externalKeys.length?Math.min(3,methods.length):methods.length;
 const desktopColumns=externalKeys.length?Math.min(4,methods.length):methods.length;
 return methods.length?`<span class="rc6-hero-order-footer" style="--rc6-order-count:${desktopColumns};--rc6-mobile-order-count:${mobileColumns}" aria-label="이 가게에서 주문 가능한 주문 방법: ${escapeHtml(labels)}">${items}</span>`:'';
}
function rc6HeroSpecialFooter(){return '<span class="rc6-hero-order-footer rc6-hero-info-footer" aria-hidden="true"><span>여수 지역 소식 · 자세히 보기</span></span>';}
function rc6ManagedStoreHeroEntries(){
 const staticById=rc6StaticHeroBannersByStore();
 const required=rc6HeroRequiredChannelKeys();
 const candidates=stores.filter(store=>fxVisible(store)&&(rc6RainMode!=='normal'||rc6OwnershipTier(store)<2)&&rc6HeroHasRequiredChannels(store,required));
 return rc6ApplyRainExposure(rc6RankCandidatesByCustomerLocation(candidates),RC6_DAILY_STORE_HERO_LIMIT).map((rankedStore,index)=>{
  const id=String(rankedStore.id),preset=staticById.get(id),photo=preset?.banner?'':fxPhoto(rankedStore),banner=preset?.banner||(photo?{desktop:photo,mobile:photo}:null);
  if(!banner)return null;
  return{banner,index,key:preset?.key||`store-${id}`,target:preset?.target||{label:rankedStore.name},store:rankedStore,rankedStore,tier:rc6OwnershipTier(rankedStore),kind:'store',presentation:preset?'creative':'photo'};
 }).filter(Boolean);
}
function rc6CampaignStoreById(id){
 if(window.daedongDataApi?.isCustomerHiddenStoreId?.(id))return undefined;
 const store=rc6CampaignVirtualStores.get(String(id))||stores.find(item=>String(item.id)===String(id)||(item.mergedStoreIds||[]).some(alias=>String(alias)===String(id)));
 return window.daedongDataApi?.isCustomerHiddenStoreId?.(store?.id||store?.store_id)?undefined:store;
}
function rc6PrepareCampaignStores(){
 rc6CampaignVirtualStores=new Map();
 Object.entries(rc6HeroCampaigns?.virtualStores||{}).forEach(([id,raw],index)=>{
  if(window.daedongDataApi?.isCustomerHiddenStoreId?.(id))return;
  const store=normalizedStore({...raw,id,store_id:id},100000+index);
  if(raw?.trustedDetail===true)store.__secureDetailReady=true;
  rc6CampaignVirtualStores.set(String(id),store);
 });
 if(!rc6StoreByIdBase)rc6StoreByIdBase=fxStoreById;
 fxStoreById=id=>{
  if(window.daedongDataApi?.isCustomerHiddenStoreId?.(id))return undefined;
  const store=rc6CampaignVirtualStores.get(String(id))||rc6StoreByIdBase(id);
  return window.daedongDataApi?.isCustomerHiddenStoreId?.(store?.id||store?.store_id)?undefined:store;
 };
 window.daedongResolveHeroCampaignStoreId=rc6ResolveHeroCampaignStoreId;
}
function rc6HeroCampaignForEntryStoreId(id){
 const entryId=String(id||'');if(!entryId||window.daedongDataApi?.isCustomerHiddenStoreId?.(entryId))return null;
 const direct=rc6HeroCampaigns?.campaigns?.[entryId];
 if(direct)return window.daedongDataApi?.isCustomerHiddenStoreId?.(direct.storeId||entryId)?null:direct;
 const explicit=Object.values(rc6HeroCampaigns?.campaigns||{}).find(campaign=>!window.daedongDataApi?.isCustomerHiddenStoreId?.(campaign.storeId)&&(campaign.entryStoreIds||[]).map(String).includes(entryId));
 if(explicit)return explicit;
 // A canonical card may inherit a previously printed campaign QR. Keep the
 // curated campaign and its photos; resolve slide taps to the canonical store.
 const store=rc6CampaignStoreById(entryId);if(!store)return null;
 for(const alias of [store.id,...(store.mergedStoreIds||[])]){
  if(window.daedongDataApi?.isCustomerHiddenStoreId?.(alias))continue;
  const campaign=rc6HeroCampaigns?.campaigns?.[String(alias)];
  if(campaign&&!window.daedongDataApi?.isCustomerHiddenStoreId?.(campaign.storeId))return campaign;
 }
 return null;
}
function rc6ResolveHeroCampaignStoreId(id){
 const campaign=rc6HeroCampaignForEntryStoreId(id);
 return campaign?String(campaign.storeId||id||''):'';
}
function rc6RequestedHeroCampaign(){
 const params=new URLSearchParams(location.search);
 const requestedId=params.get('hero')||params.get('store');
 const campaign=rc6HeroCampaignForEntryStoreId(requestedId);
 if(!campaign)return null;
 const storeId=String(campaign.storeId||requestedId||'');
 const store=rc6CampaignStoreById(storeId);
 return store?{campaign,store}:null;
}
function rc6CampaignMenuImage(value){
 const image=String(value||'').trim();
 if(!image||/^(?:\.\/|\/)?assets\/logo\.png(?:[?#].*)?$/i.test(image)||/(?:^|\/)assets\/app-icons\/daedong-app-icon/i.test(image))return'';
 return image;
}
function rc6ExcludeHeroItem(name,category=''){
 const clean=value=>String(value||'').normalize('NFKC').toLowerCase().replace(/[\s()[\]{}·,._-]/gu,'');
 const n=clean(name),c=clean(category);
 // Keep meal bundles and dishes such as 맥주안주, 소주찜 and 콜라겐아구찜.
 const drink=/음료|주류|맥주|소주|막걸리|하이볼|와인|사케|위스키|생수|탄산수|토닉워터|콜라(?!겐|보)|펩시|사이다|환타|스프라이트|웰치스|밀키스|탐스제로|초록매실|솔의눈|리얼깔라만시|쿨피스|제로슈거|아메리카노|카페라떼|아이스티|레몬에이드|오렌지주스|참이슬|잎새주|처음처럼|복분자주|기네스|일품진로|칭따오|하이네켄|cassbeer|cocacola|pepsi|sprite|^beer$/u;
 const food=/치킨|피자|버거|샌드위치|닭|떡볶이|떡튀순|떡꼬치|밥|볶음|안주|김치|찜|면|구이|갈비|스테이크|고기|순대|족발|튀김|탕|찐빵|케이크|빙수|샤베트|돈까스|돈가스|오징어|소시지|샐러드|만두|콜라겐|콜라보|카스테라|제로콜라겐/u;
 if(food.test(n.replace(/무설탕|저당|설탕/g,'')))return false;
 if(/^(?:음료|주류|주류및음료|마실거리|술메뉴|탄산|커피|맥주|소주|drinks?|beverages?)/u.test(c))return true;
 return drink.test(n)||/^(?:카스|테라|켈리|진로|청하|새로|화요|참소주|한맥|클라우드|좋은데이|복분자|매화수|커피|물)(?:병|캔|페트|오리지널|라이트|후레쉬|fresh|제로|이즈백|\d|$)/u.test(n)||
  /^(?:일회용)?(?:수저|숟가락|젓가락|포크|나무젓가락|물티슈|종이컵|얼음컵|비닐봉투|포장용기|아이스팩|배달비|배달팁|포장비|보증금|리뷰이벤트|공지사항)(?:세트|추가|요청|필요|선택|안내|\d|$)/u.test(n);
}
function rc6BuildCampaignMenuSlides(menu,campaign,store){
 const items=Array.isArray(menu?.items)?menu.items:[],slides=[],seen=new Set();
 for(const item of items){
  const image=rc6CampaignMenuImage(item?.image),key=image.toLowerCase();
  if(!image||seen.has(key)||rc6ExcludeHeroItem(item.name,item.category))continue;
  seen.add(key);
  slides.push({storeId:String(campaign.storeId||store.id),image,title:campaign.title||store.name,meta:String(item?.name||'메뉴 사진').trim()||'메뉴 사진'});
  if(slides.length>=14)break;
 }
 return slides;
}
async function rc6LoadRequestedCampaignMenuSlides(){
 const requested=rc6RequestedHeroCampaign();if(!requested||typeof window.daedongDataApi?.menu!=='function')return;
 const{campaign,store}=requested,staticSlides=Array.isArray(campaign.slides)?campaign.slides.filter(slide=>slide?.image):[];
 // Curated batches must not be replaced by unreviewed/duplicate menu images.
 if(campaign.menuHydration==='curated-static'||staticSlides.length>=14)return;
 try{
  const menu=await window.daedongDataApi.menu(String(store.id)),menuSlides=rc6BuildCampaignMenuSlides(menu,campaign,store);
  if(menuSlides.length<=staticSlides.length)return;
  rc6CampaignMenuSlides.set(String(store.id),menuSlides);rc6HeroRenderKey='';rc6RenderHero();
 }catch(error){console.warn('가게전용 메뉴 배너 자동 채우기 실패',error);}
}
function rc6CampaignHeroEntries(){
 if(RC6_IS_GOHEUNG)return[];
 const requested=rc6RequestedHeroCampaign();if(!requested)return[];
 const{campaign,store}=requested;
 const hydratedSlides=rc6CampaignMenuSlides.get(String(store.id));
 const slideDefinitions=Array.isArray(hydratedSlides)&&hydratedSlides.length
  ?hydratedSlides
  :Array.isArray(campaign.slides)&&campaign.slides.length
  ?campaign.slides
  :(campaign.images||[]).map(image=>({storeId:campaign.storeId,image,title:campaign.title,meta:campaign.meta}));
 const campaignCopySlides=new Set((campaign.copySlides||[]).map(Number));
 const photos=slideDefinitions.map((slide,index)=>{
  const slideStore=rc6CampaignStoreById(slide.storeId||campaign.storeId),src=slide.image;
  if(!slideStore||!src)return null;
  return{
   banner:{desktop:src,mobile:src},index,key:`campaign-${store.id}-${slideStore.id}-${index+1}`,target:{label:slide.title||slideStore.name},store:slideStore,rankedStore:slideStore,tier:0,kind:'store',presentation:slide.presentation||'campaign-photo',campaignLabel:slide.label||campaign.label,campaignTitle:slide.title||slideStore.name,campaignMeta:slide.meta||[slideStore.area,slideStore.cat].filter(Boolean).join(' · '),campaignShowCopy:typeof slide.showCopy==='boolean'?slide.showCopy:(!campaignCopySlides.size||campaignCopySlides.has(index+1))
  };
 }).filter(Boolean).slice(0,RC6_CAMPAIGN_STORE_HERO_LIMIT);
 const specialKeys=RC6_CAMPAIGN_SPECIAL_HERO_KEYS;
 const specials=specialKeys.map(key=>({key:String(key),target:rc6BannerTargets[String(key)]})).filter(item=>item.target?.status==='notion'&&item.target.notionUrl&&item.target.image).map((item,index)=>({banner:{desktop:item.target.image,mobile:item.target.image},index:HERO_BANNERS.length+index,key:`campaign-notion-${item.key}`,target:item.target,store:null,tier:3,kind:'notion'}));
 const entries=[],slots=[3,7,11],photoQueue=[...photos],specialQueue=[...specials];
 photos.forEach((photo,index)=>{entries.push(photoQueue.shift());if(specialQueue.length&&index===slots[specials.length-specialQueue.length])entries.push(specialQueue.shift());});
 return entries.concat(specialQueue);
}
function rc6HeroEntries(){
 const campaignEntries=rc6CampaignHeroEntries().filter(entry=>entry.kind!=="store"||!rc6ExcludeHeroItem(entry.campaignMeta));if(campaignEntries.length)return campaignEntries;
 return rc6InterleaveHeroEntries(rc6DailyHeroOrder(rc6ManagedStoreHeroEntries()),rc6SpecialHeroEntries());
}
function rc6RenderHero(){
 const track=document.querySelector('#heroTrack'),hero=document.querySelector('.hero'),dots=document.querySelector('#heroCarousel .carousel-dots');if(!track)return;
 const notionReturn=rc6ReadNotionHeroReturn();
 const day=rc6SeoulDay(),entries=rc6HeroEntries(),renderKey=day.key+'|'+entries.map(item=>item.key+':'+rc6HeroExternalOrderKeys(item.store).join(',')).join('|')+'|'+[state.location,state.addressLabel,state.coords?.lat??'',state.coords?.lng??''].join('|');
 if(!entries.length){
  rc6HeroRenderKey='';
  if(!track.querySelector('img')){
   if(!track.querySelector('[data-hero-placeholder]'))track.innerHTML='<div class="carousel-slide hero-slide hero-loading-slide" data-hero-placeholder aria-hidden="true"><span class="hero-loading-sheen"></span></div>';
   dots?.replaceChildren();
   if(hero){hero.hidden=false;hero.setAttribute('aria-busy','true');}
  }
  return;
 }
 if(rc6HeroRenderKey===renderKey&&track.children.length)return;
 const viewportAnchor=fxCaptureDownstreamAnchor(hero);
 const previousHeroIndex=Number(heroCarousel?.logicalIndex?.()||0);rc6HeroRenderKey=renderKey;if(heroCarousel)heroCarousel.destroy();
 track.innerHTML=entries.map((item,displayIndex)=>{const{banner,target,store}=item,isNotion=item.kind==='notion',isPhoto=['photo','campaign-photo'].includes(item.presentation),isCampaign=item.presentation==='campaign-photo',showCampaignCopy=!isCampaign||item.campaignShowCopy!==false,label=isNotion?`${target.label} 자세히 보기`:`${store.name} 가게 상세 보기`,targetAttr=isNotion?`data-rc6-banner-notion="${escapeHtml(target.notionUrl)}"`:`data-rc6-banner-store="${escapeHtml(store.id)}"`;let media;if(isNotion){media=`<img src="${banner.desktop}" alt="${escapeHtml(label)}" width="1200" height="700" decoding="async" loading="${displayIndex?'lazy':'eager'}"${displayIndex?'':' fetchpriority="high"'}>${rc6HeroSpecialFooter()}`;}else if(isPhoto){const title=item.campaignTitle||store.name,meta=item.campaignMeta||[store.area,store.cat].filter(Boolean).join(' · '),copy=showCampaignCopy?`<span class="rc6-store-hero-copy"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(meta)}</span></span>`:'';media=`<span class="rc6-store-hero-media${isCampaign?' rc6-campaign-hero-media':''}${showCampaignCopy?'':' rc6-campaign-photo-only'}"><img src="${escapeHtml(banner.desktop)}" alt="${escapeHtml(title)}" width="1200" height="700" decoding="async" loading="${displayIndex?'lazy':'eager'}"${displayIndex?'':' fetchpriority="high"'} data-photo-kind="card" data-photo-store-id="${escapeHtml(store.id)}" data-photo-source="hero">${copy}</span>${rc6HeroOrderFooter(store)}`;}else{media=`<picture><source media="(max-width:520px)" srcset="${banner.mobile}"><img src="${banner.desktop}" alt="${escapeHtml(label)}" width="1200" height="700" decoding="async" loading="${displayIndex?'lazy':'eager'}"${displayIndex?'':' fetchpriority="high"'}></picture>${rc6HeroOrderFooter(store)}`;}return `<button type="button" class="carousel-slide hero-slide rc6-hero-target${isCampaign?' rc6-campaign-hero':''}" data-hero-index="${displayIndex}" ${targetAttr} aria-label="${escapeHtml(label)}">${media}</button>`}).join('');
 if(hero){
  hero.hidden=false;
  const firstImage=track.querySelector('img');
  const finishLoading=()=>hero.removeAttribute('aria-busy');
  if(!firstImage||firstImage.complete)finishLoading();
  else{
   hero.setAttribute('aria-busy','true');
   firstImage.addEventListener('load',finishLoading,{once:true});
   firstImage.addEventListener('error',finishLoading,{once:true});
  }
 }
 if(entries.length){heroCarousel=new InfiniteCarousel(document.querySelector('#heroCarousel'),{interval:0});if(notionReturn){const slides=[...track.querySelectorAll(':scope > [data-rc6-banner-notion]')],returnIndex=slides.findIndex(slide=>{try{return new URL(slide.dataset.rc6BannerNotion,location.href).href===notionReturn.notionUrl;}catch{return false;}});const displayIndex=returnIndex>=0?Number(slides[returnIndex].dataset.heroIndex):Number(notionReturn.displayIndex);if(Number.isInteger(displayIndex)&&displayIndex>=0&&displayIndex<entries.length&&heroCarousel.count>1){heroCarousel.current=displayIndex+1;heroCarousel.jump(false);}sessionStorage.removeItem(RC6_NOTION_HERO_RETURN);}else if(previousHeroIndex>0&&previousHeroIndex<entries.length&&heroCarousel.count>1){heroCarousel.current=previousHeroIndex+1;heroCarousel.jump(false);}rc6EnsureHeroAutoplay();}
 fxRestoreDownstreamAnchor(viewportAnchor);
}
function rc6WatchHeroDay(){
 rc6ActiveHeroDay=rc6SeoulDay().key;if(rc6HeroDayTimer)clearInterval(rc6HeroDayTimer);
 rc6HeroDayTimer=setInterval(()=>{const next=rc6SeoulDay().key;if(next===rc6ActiveHeroDay)return;rc6ActiveHeroDay=next;rc6HeroRenderKey='';rc6RenderHero();},60000);
}
function rc6HeroEvents(){const track=document.querySelector('#heroTrack'),shell=track?.closest('.carousel-shell');if(!track||!shell)return;const selector='[data-rc6-banner-store],[data-rc6-banner-notion]';track.addEventListener('pointerdown',e=>{const slide=e.target.closest(selector);if(!slide)return;rc6Pointer={id:e.pointerId,x:e.clientX,y:e.clientY,index:Number(slide.dataset.heroIndex),slide};},{capture:true});shell.addEventListener('pointerup',e=>{if(!rc6Pointer||rc6Pointer.id!==e.pointerId)return;const p=rc6Pointer;rc6Pointer=null;const releasedSlide=document.elementFromPoint(e.clientX,e.clientY)?.closest(selector);if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>8||releasedSlide!==p.slide)return;e.preventDefault();const storeId=p.slide.dataset.rc6BannerStore;if(storeId){const store=rc6CampaignStoreById(storeId);if(store){if(typeof rememberDaedongGhostClick==='function')rememberDaedongGhostClick(e);setTimeout(()=>openStore(store),0);}return;}const href=p.slide.dataset.rc6BannerNotion;if(!href)return;try{const url=new URL(href,location.href);if(url.protocol==='https:'){rc6RememberNotionHeroReturn(p.slide);location.assign(url.href);}}catch(error){console.warn('Invalid Notion banner URL',error);} });shell.addEventListener('pointercancel',()=>{rc6Pointer=null},{capture:true});}
function rc6UseCurrentLocation(){const button=document.querySelector('#gpsLocationBtn');if(!button)return;if(!navigator.geolocation){button.innerHTML='⌖ <span>이 기기는 위치 기능을 지원하지 않습니다</span>';return;}button.disabled=true;button.innerHTML='⌖ <span>현재 위치 확인 중…</span>';navigator.geolocation.getCurrentPosition(position=>{button.disabled=false;const accuracy=Number(position.coords.accuracy||Infinity);if(accuracy>1000){button.innerHTML='⌖ <span>선택한 주소·동네 기준으로 보여드려요</span>';state.rc6GpsMode='fallback';return;}button.innerHTML=`⌖ <span>${accuracy<=300?'현재 위치 확인 완료':'대략적인 현재 위치 확인 완료'}</span>`;chooseAddressBase('현재 위치',{area:RC6_DEFAULT_AREA,coords:{lat:position.coords.latitude,lng:position.coords.longitude},sortByDistance:true,type:'current'});state.locationAccuracy=accuracy;state.rc6GpsMode=accuracy<=300?'exact':'approximate';},error=>{button.disabled=false;state.rc6GpsMode='denied';button.innerHTML=`⌖ <span>${error.code===1?'선택한 주소·동네 기준으로 보여드려요':'현재 위치를 확인하지 못했습니다'}</span>`;},{enableHighAccuracy:true,timeout:10000,maximumAge:300000});}

function rc6DiversifyDistance(rows){const result=[],pending=[...rows];while(pending.length){let index=pending.findIndex(row=>!result.slice(-3).some(old=>rc5BrandKey(old.store)===rc5BrandKey(row.store)));if(index<0)index=0;result.push(pending.splice(index,1)[0]);}return result;}
function rc6ClosestNeighborhood(coords){return yeosuNeighborhoods.map(item=>({name:item.name,point:neighborhoodPoint(item.name)})).filter(item=>item.point).map(item=>({...item,distance:haversine(coords,item.point)})).sort((a,b)=>a.distance-b.distance)[0]?.name||'';}
function rc6LocationSourceRank(store){return store.locationSource==='verified-address'?1:store.locationSource==='store-name-branch'?2:store.locationSource==='notion-or-canonical-neighborhood'?3:4;}
function rc6OrderSignals(store){return{routeCount:new Set([...(store.channelKeys||[]),...(store.routes||[]).map(route=>route?.key).filter(Boolean)]).size,ownershipTier:rc6OwnershipTier(store)};}
// Reused by every location-based list. A logo or placeholder is not food evidence.
function rc6DiscoveryTier(store){
 const available=key=>!((store?.routes||[]).some(route=>route?.key===key&&route.customerUsable===false))&&storeHasChannel(store,key);
 const channels=Number(available('mukkebi'))+Number(available('ddangyo'));
 // Sort comparators and rail grouping revisit shallow copies of the same store.
 // Reuse photo evidence within this synchronous task only; the next event must
 // see newly hydrated, failed, reclassified or blocked photos/routes immediately.
 let cache=null,signature=null;
 if(store?.id&&typeof queueMicrotask==='function'){
  if(!rc6DiscoveryTier.taskCache){
   const next=new Map();rc6DiscoveryTier.taskCache=next;
   queueMicrotask(()=>{if(rc6DiscoveryTier.taskCache===next)rc6DiscoveryTier.taskCache=null;});
  }
  cache=rc6DiscoveryTier.taskCache;
  signature=[store.name,store.realBusinessName,store.legacyImage,store.legacyImages,store.legacyImages?.length,store.nativePhotos,store.nativePhotos?.length,store.__menuPhotoFallbacks,store.__menuPhotoFallbacks?.length,store.__failedPhotoPaths,store.__failedPhotoPaths?.size,channels,
   typeof photoResolver==='undefined'?null:photoResolver,
   typeof fxBrandPhotoPool==='undefined'?'':fxBrandPhotoPool.assignments?.[String(store.id)],
   typeof FX_APPROVED_BRAND_PHOTO_ASSIGNMENTS==='undefined'?'':FX_APPROVED_BRAND_PHOTO_ASSIGNMENTS[String(store.id)]];
  const previous=cache.get(String(store.id));
  if(previous&&signature.every((value,index)=>value===previous.signature[index]))return previous.tier;
 }
 const resolved=typeof photoResolver!=='undefined'?photoResolver?.resolve?.(store):null;
 const photo=typeof fxPhoto==='function'?fxPhoto(store,resolved):'';
 const classification=String(resolved?.classification||'');
 const food=Boolean(photo&&/^(?:food|menu|menu_food)$/.test(classification)&&!isOfficialStorePlaceholderImage(photo)&&!isQuarantinedCollectedPhoto(photo)&&!/(?:logo|app-icons|order-channels|brand-icons|placeholder)/i.test(photo));
 const tier=food?(channels===2?0:channels===1?1:2):(channels===2?3:channels===1?4:5);
 if(cache)cache.set(String(store.id),{signature,tier});
 return tier;
}
function rc6NearStores(){
 const customerHasCoords=Boolean(state.coords),selected=neighborhoodFor(state.location)||neighborhoodFor(state.addressLabel)||(customerHasCoords?rc6ClosestNeighborhood(state.coords):'');
 if(!selected&&!customerHasCoords)return[];const customerPoint=customerHasCoords?state.coords:neighborhoodPoint(selected);
 const cacheKey=[state.coords?.lat??'',state.coords?.lng??'',selected,state.location,state.addressLabel,canonicalStores.length,coordinateStores.length,rc6ManagedStoreIds.size,rc6SharedManagedStoreIds.size].join('|');if(rc6LocationCache.key===cacheKey)return rc6LocationCache.stores;
 const rows=canonicalStores.map(store=>{const names=store.neighborhoods?.length?store.neighborhoods:storeNeighborhoods(store),same=Boolean(selected&&names.includes(selected));const neighborhoodCandidates=names.map(name=>({name,point:neighborhoodPoint(name)})).filter(item=>item.point).map(item=>({...item,distance:customerPoint?haversine(customerPoint,item.point):Infinity})).sort((a,b)=>a.distance-b.distance);const candidate=same?selected:(neighborhoodCandidates[0]?.name||names[0]||'');const actual=customerPoint&&rc6Verified(store)?haversine(customerPoint,{lat:store.lat,lng:store.lng}):null;const neighborhoodDistance=same?0:(neighborhoodCandidates[0]?.distance??Infinity);const sourceRank=rc6LocationSourceRank(store),signals=rc6OrderSignals(store);const bucket=same?0:candidate?1:2;return{store,candidate,bucket,actual,neighborhoodDistance,sourceRank,...signals};}).sort((a,b)=>a.bucket-b.bucket||a.ownershipTier-b.ownershipTier||(a.bucket===0?(Number(a.actual===null)-Number(b.actual===null)||(a.actual??Infinity)-(b.actual??Infinity)||a.sourceRank-b.sourceRank):a.neighborhoodDistance-b.neighborhoodDistance)||b.routeCount-a.routeCount||a.store.name.localeCompare(b.store.name,'ko'));
 const grouped=[];rows.forEach(row=>{const key=`${row.bucket}:${row.ownershipTier}`,last=grouped[grouped.length-1];if(!last||last.key!==key)grouped.push({key,rows:[row]});else last.rows.push(row);});const ranked=grouped.flatMap(group=>rc6DiversifyDistance(group.rows)).map(row=>({...row.store,distance:row.actual,rc6SortDistance:row.actual??row.neighborhoodDistance,rc6LocationBucket:row.bucket,rc6OwnershipTier:row.ownershipTier,rc6NeighborhoodDistance:row.neighborhoodDistance,proximityLabel:row.actual!==null?'':row.bucket===0?`${selected}의 가게`:row.bucket===1?`${row.candidate} 주변 가게`:`${RC6_REGION_NAME}의 다른 추천 가게`,locationSource:row.store.locationSource,neighborhoodConfidence:row.store.neighborhoodConfidence}));rc6LocationCache={key:cacheKey,stores:ranked};return ranked;
}
function rc6RankCandidatesByCustomerLocation(candidates){
 const nearby=rc6NearStores(),rank=new Map(nearby.map((store,index)=>[String(store.id),index])),details=new Map(nearby.map(store=>[String(store.id),store]));
 const rows=candidates.map((store,index)=>{
  const id=String(store.id);
  const merged={...store,...details.get(id)};
  return{
   store:merged,index,status:storeBusinessStatusPriority(merged),
   quality:rc6DiscoveryTier(merged),bucket:merged.rc6LocationBucket??9,
   partner:rc6PartnerTier(merged),ownership:rc6OwnershipTier(merged),nearbyRank:rank.get(id)??Infinity
  };
 });
 return rows.sort((a,b)=>a.status-b.status||a.bucket-b.bucket||a.quality-b.quality||
  a.partner-b.partner||a.ownership-b.ownership||a.nearbyRank-b.nearbyRank||a.index-b.index).map(item=>item.store);
}
function rc6CategoryCandidates(){
 const brand=state.brandId?BRAND_BY_ID[state.brandId]:null;
 return stores.map(store=>({store,score:relevance(store,state.query)}))
  .filter(item=>item.score>0&&fxVisible(item.store))
  .filter(({store})=>storeMatchesCategory(store,state.category))
  .filter(({store})=>!brand||brandMatchesStore(store,brand))
  .sort((a,b)=>{
   const statusOrder=compareStoreBusinessStatus(a,b);if(statusOrder)return statusOrder;
   const aPin=Number.isFinite(Number(a.store.pinPosition))?Number(a.store.pinPosition):9999,bPin=Number.isFinite(Number(b.store.pinPosition))?Number(b.store.pinPosition):9999;
   if(aPin!==bPin)return aPin-bPin;
   if(a.store.forceBottom!==b.store.forceBottom)return a.store.forceBottom?1:-1;
   if(rc6OwnershipTier(a.store)!==rc6OwnershipTier(b.store))return rc6OwnershipTier(a.store)-rc6OwnershipTier(b.store);
   return b.score-a.score||a.store.name.localeCompare(b.store.name,'ko');
  }).map(item=>item.store);
}
function rc6DiversifyStoresByTier(input){const groups=[];input.forEach(store=>{const tier=[storeBusinessStatusPriority(store),store.rc6LocationBucket??9,rc6DiscoveryTier(store),rc6OwnershipTier(store)].join(':'),last=groups[groups.length-1];if(!last||last.tier!==tier)groups.push({tier,stores:[store]});else last.stores.push(store);});return groups.flatMap(group=>rc5Diversify(group.stores));}
function rc6CategoryStoresByCustomerLocation(){return applyCategoryPriorityOverrides(rc6DiversifyStoresByTier(rc6RankCandidatesByCustomerLocation(rc6CategoryCandidates())),state.category);}
function rc6InstallChannelLocationSorting(){
 if(rc6ChannelSortingInstalled)return;rc6ChannelSortingInstalled=true;
 appRegisteredStores=function rc6LocationAppStores(key){return rc6RankCandidatesByCustomerLocation(rc6AppRegisteredStoresBase(key));};
 fxPhoneStores=function rc6LocationPhoneStores(category='추천'){
  const items=rc6PhoneStoresBase(category),byId=new Map(items.map(item=>[String(item.store.id),item]));
  return applyCategoryPriorityOverrides(rc6RankCandidatesByCustomerLocation(items.map(item=>item.store)).map(store=>({...byId.get(String(store.id)),store})),category);
 };
 fxDirectBrands=function rc6LocationDirectBrands(){
  const nearby=rc6NearStores(),rank=new Map(nearby.map((store,index)=>[String(store.id),index]));
  return rc6DirectBrandsBase().map(brand=>{const stores=rc6RankCandidatesByCustomerLocation((brand.stores||[]).map(fxStoreById).filter(Boolean));return{...brand,stores:stores.map(store=>String(store.id)),rc6Nearest:Math.min(...stores.map(store=>rank.get(String(store.id))??Infinity))};}).sort((a,b)=>a.rc6Nearest-b.rc6Nearest||a.name.localeCompare(b.name,'ko'));
 };
 fxOpenBrandHub=function rc6LocationBrandHub(view='channels',value='',searchQuery=''){
  if(view!=='happy-stores'){rc6OpenBrandHubBase(view,value,searchQuery);return;}
  const ids=[...fxHappyByStore].filter(([,item])=>item.brandName===value).map(([id])=>id);
  const stores=rc6RankCandidatesByCustomerLocation(ids.map(fxStoreById).filter(fxVisible));
  const cards=stores.map(store=>`<button type="button" class="channel-store-card glass-action" data-channel-store-id="${escapeHtml(store.id)}"${fxChannelStoreSearchAttrs(store)}>${fxCardPhoto(store)}<span><strong>${escapeHtml(store.name)}</strong><small>${escapeHtml(store.area||RC6_REGION_NAME)} · ${escapeHtml(store.cat)}</small></span><b>›</b></button>`).join('');
  openModal(`<section class="happyorder-hub" data-channel-search-root><h2 id="modalTitle">해피오더 · ${escapeHtml(value)}</h2><p>주소 설정 후 주변 주문 가능 매장이 표시됩니다. 지역과 영업 상태에 따라 일부 매장은 표시되지 않을 수 있습니다.</p>${fxChannelSearchMarkup(stores.length,searchQuery)}<div class="channel-store-list">${cards}</div>${fxChannelSearchEmptyMarkup()}</section>`);fxActivateChannelSearch(searchQuery);
 };
}
function rc6NewnessRank(store){const timestamp=Date.parse(store?.addedAt||'');return Number.isFinite(timestamp)?timestamp:Number(store?.rawIndex)||0;}
function rc6RankNewStoresByCustomerLocation(candidates){const ranked=rc6RankCandidatesByCustomerLocation(candidates),groups=[];ranked.forEach(store=>{const status=storeBusinessStatusPriority(store),bucket=Number.isFinite(store.rc6LocationBucket)?store.rc6LocationBucket:9,tier=rc6OwnershipTier(store),quality=typeof rc6DiscoveryTier==='function'?rc6DiscoveryTier(store):0,key=`${status}:${bucket}:${quality}:${tier}`,last=groups[groups.length-1];if(!last||last.key!==key)groups.push({key,stores:[store]});else last.stores.push(store);});return groups.flatMap(group=>group.stores.sort((a,b)=>rc6NewnessRank(b)-rc6NewnessRank(a)||a.name.localeCompare(b.name,'ko')));}
function rc6LocationRankedRail(spec,originalRank){let ranked;if(spec.kind==='near')ranked=rc6RankCandidatesByCustomerLocation(rc6NearStores());else{let candidates=spec.kind==='new'?stores.filter(store=>fxVisible(store)&&rc2HasVerifiedRecommendationPhoto(store)):originalRank(spec);if(spec.kind==='local')candidates=candidates.filter(store=>['direct','mukkebi','ddangyo','ondongne'].some(key=>storeHasChannel(store,key)));ranked=spec.kind==='new'?rc6RankNewStoresByCustomerLocation(candidates):rc6RankCandidatesByCustomerLocation(candidates);}return rc6ApplyRainExposure(sortStoresByBusinessStatus(ranked),8);}
const rc6CommitAddressBase=commitAddressSelection;
function rc6CommitAddress(){if(addressDraft?.type!=='current'){rc6CommitAddressBase();return;}const coords=addressDraft.coords;if(!coords)return;state.location=RC6_DEFAULT_AREA;state.addressLabel='현재 위치';state.coords=coords;state.sortByDistance=true;sessionStorage.setItem('rc6LocationActive','1');document.querySelector('#locationText').textContent='현재 위치';hardClose();setTimeout(showHomeAfterAddressCommit,60);}
const rc6HeroDataPromise=Promise.all([fetchJson('data/store-coordinates.json',{}),fetchJson('data/banner-targets.json?v=native-pages-1',{}),fetchJson('data/store-priority.json?v=former-managed-bottom-1-baeknyeon-ended-1-shared-referral-2-lotteria-emart-priority-1',{}),fetchJson('data/hero-campaigns.json?v=store-campaign-standard-1-auto-menu-fill-all-1-domino-munsu-14-1-four-store-qr-1-four-store-14-plus-3-1-teum-campaign-1-three-store-campaign-1-haeinine-campaign-1-collected-shopinshop-1-managed-business-1-ajuker-munsu-14-1-shared102-menu-1-store-entry-status-20260913',{campaigns:{},virtualStores:{}}),rc6LoadRainMode()]);
async function rc6Initialize(){await window.daedongCatalogReady;[rc6Coordinates,rc6BannerTargets,rc6StorePriority,rc6HeroCampaigns,rc6RainMode]=await rc6HeroDataPromise;rc6PrepareCampaignStores();await rc6ApplyCoordinates();rc6ApplyStorePriority();rc6ConfigurePartnerPriority();rc4StoreHasRealCoordinates=rc6Verified;fxDistance=store=>state.coords&&rc6Verified(store)?haversine(state.coords,{lat:store.lat,lng:store.lng}):null;const originalRank=fxRankStores,originalFiltered=filteredStores,originalRenderStores=renderStores;fxRankStores=spec=>rc6LocationRankedRail(spec,originalRank);filteredStores=()=>{const base=originalFiltered(),orderedIds=(!state.query&&!state.brandId)?categoryPriorityOrderedStoreIds(state.category):[];if(!orderedIds.length)return applyCategoryPriorityOverrides(rc6RankCandidatesByCustomerLocation(base),state.category);const existing=new Set(base.map(store=>String(store.id))),forced=orderedIds.map(id=>stores.find(store=>String(store.id)===id)).filter(store=>store&&!existing.has(String(store.id))&&fxVisible(store)&&storeMatchesCategory(store,state.category));return applyCategoryPriorityOverrides(rc6RankCandidatesByCustomerLocation([...forced,...base]),state.category);};rc5CategoryStores=rc6CategoryStoresByCustomerLocation;rc4CategoryList=rc6CategoryStoresByCustomerLocation;rc6InstallChannelLocationSorting();useCurrentLocation=rc6UseCurrentLocation;commitAddressSelection=rc6CommitAddress;renderStores=function rc6RenderStores(options={}){rc6RenderHero();return originalRenderStores(options);};const preservePager=window.daedongHasHomeInteraction?.()===true,pagerSnapshot=preservePager?window.daedongCaptureStorePagerState?.():null;void rc6LoadRequestedCampaignMenuSlides();rc6WatchHeroDay();rc6HeroEvents();rc6Gulls();renderStores({resetCount:!preservePager});if(preservePager)window.daedongRestoreStorePagerState?.(pagerSnapshot);fxRenderRails();const build=document.querySelector('.build-mark');if(build){build.hidden=true;build.textContent='';}}

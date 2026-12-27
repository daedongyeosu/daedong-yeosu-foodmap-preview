import assert from 'node:assert/strict';

export const landingTag='<script defer src="/menus/search-landing.js?v=3"></script>';

// Project the same visitor IDs, exclusions, source classifier and retry queue used by
// the home page. No catalog, geolocation, order logic or third-party scripts.
export function landingScript(app){
  function part(from,to){
    const i=app.indexOf(from),j=app.indexOf(to,i+from.length);
    assert(i>=0&&j>i,'Missing analytics code: '+from);
    return app.slice(i,j);
  }
  const keys=['VISITOR_KEY','ANALYTICS_ENDPOINT','ANALYTICS_SESSION_KEY','ANALYTICS_QUEUE_KEY',
    'ANALYTICS_OWNER_EXCLUSION_KEY','ANALYTICS_OWNER_MODE_PARAM',
    'analyticsFallbackVisitorId','analyticsFallbackSessionId','analyticsInitialEntry','analyticsFlushPromise'];
  const declarations=keys.map(key=>{
    const line=app.split('\n').find(s=>s.startsWith('const '+key+' = ')||s.startsWith('let '+key+' = '));
    assert(line,'Missing analytics declaration: '+key);
    return line;
  });
  return ["(() => {","'use strict';",...declarations,
    "const ACTIVE_REGION={code:'yeosu'}, stores=[];",
    "function analyticsRegionContext(){return {};} ",
    part('function visitorKey()', 'function analyticsRegionPart('),
    part('function analyticsStoreIdentity(', 'function analyticsStoreForElement('),
    '('+start.toString()+')();','})();',''].join('\n');
}

function start(){
  if(!['daedongmap.com','preview.daedongmap.com','www.daedongmap.com'].includes(location.hostname))return;
  applyAnalyticsOwnerMode();
  if(analyticsOwnerExcluded()||document.prerendering){
    if(document.prerendering)document.addEventListener('prerenderingchange',start,{once:true});
    return;
  }
  const menu=location.pathname.match(/^\/menus\/([0-9a-f]{16})\/(?:index\.html)?$/);
  const details={surface:location.pathname.startsWith('/compare/')?'search_compare':'search_menu',
    storeId:menu?.[1]||'',storeName:menu?document.querySelector('h1')?.textContent:''};
  const entry=analyticsVisitContext();
  sendAnalyticsEvent('visit',details);
  if(menu)sendAnalyticsEvent('store_open',details);
  window.addEventListener('online',flushAnalyticsQueue);
  window.addEventListener('pagehide',beaconPendingAnalyticsEvents);
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='hidden')beaconPendingAnalyticsEvents();
    else void flushAnalyticsQueue();
  });
  if(location.pathname==='/compare/order/'){
    document.addEventListener('daedong:estimate-open',event=>{
      const storeId=event.detail?.storeId;
      if(/^[a-f0-9]{16}$/.test(storeId))sendAnalyticsEvent('store_open',{storeId,surface:'menu_calculator'});
    });
  }
  // The estimate form navigates without a link click. Carry only the same one-use source.
  document.addEventListener('submit',event=>{
    const form=event.target;
    if(event.defaultPrevented||form.target||form.method!=='get'||!form.matches('.delivery-case form'))return;
    const dest=new URL(form.action,location.href);
    const store=form.elements.namedItem('store')?.value;
    if(dest.origin!==location.origin||dest.pathname!=='/compare/order/'||!/^[0-9a-f]{16}$/.test(store))return;
    remember(dest,store);
  });
  document.addEventListener('click',event=>{
    const link=event.target.closest?.('a[href]');
    if(location.pathname==='/compare/order/'&&link?.dataset?.estimateApp&&!event.defaultPrevented){
      const {estimateApp:channel,storeId}=link.dataset;
      if(/^[a-f0-9]{16}$/.test(storeId)&&['baemin','mukkebi','ddangyo','coupang','yogiyo'].includes(channel)){
        sendAnalyticsEvent('order_click',{channel,storeId,surface:'menu_calculator'});
      }
      return;
    }
    if(!link||event.defaultPrevented||link.target||event.button!==0||
      event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const dest=new URL(link.href,location.href);
    if(dest.origin!==location.origin||dest.pathname===location.pathname||
      !/^\/(?:(?:menus|compare)\/(?:[a-z0-9-]+\/)?)?$/.test(dest.pathname))return;
    const store=dest.searchParams.get('store')||'';
    if(store&&!/^[0-9a-f]{16}$/.test(store))return;
    remember(dest,store);
  });
  function remember(dest,store){
    try{
      sessionStorage.setItem('daedongMenuNextV1',JSON.stringify({time:Date.now(),
        from:location.pathname,to:dest.pathname,store,source:entry.entrySource}));
    }catch{}
  }
}

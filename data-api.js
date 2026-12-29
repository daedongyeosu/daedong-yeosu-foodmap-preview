'use strict';

(() => {
  const ACTIVE_REGION = window.DAEDONG_REGION || {code: 'yeosu'};
  const IS_GOHEUNG = ACTIVE_REGION.code === 'goheung';
  const IS_OWNER_HOST = typeof location !== 'undefined' && location.origin === 'https://daedong-yeosu-admin.sisakim.chatgpt.site';
  const BASE_URL = IS_GOHEUNG ? '' : 'https://daedong-yeosu-data-api-preview.sisakim.workers.dev';
  const GOHEUNG_CATALOG_URL = 'data/goheung-catalog.json';
  const MAX_MENU_SEARCH_QUERY_LENGTH = 160;
  const CLIENT_HEADER = 'daedong-preview-web-v1-20260804';
  // Customer entries verified in the provider UI. Legacy preparing pages stay closed.
  const VERIFIED_DIRECT_ORDER_MERCHANTS = Object.freeze({
    '7bc7239e6b509c44': 'S503561',
    '04910f606ba038a6': 'S502168',
    'd86586aaef8454c9': 'S503551',
    '84c118675c0caa4c': 'S502719'
  });
  const SHOW_REVIEW_ORDER_CONDITIONS = !IS_GOHEUNG && typeof location !== 'undefined' &&
    (location.hostname === 'preview.daedongmap.com' ||
      (typeof location.search === 'string' && new URLSearchParams(location.search).get('menu-review') === '1'));
  const publicDeliveryConditionRequests = new Map();

  // Public GETs only. Share the caller's deadline and never replay mutations.
  async function readPublicWithRetry(url, options) {
    const first = await fetch(url, options);
    const signal = options.signal;
    if ((options.method || 'GET') !== 'GET' || signal?.aborted ||
        ![502, 503, 504].includes(first.status)) return first;
    const after = first.headers?.get?.('retry-after');
    const wait = !after ? 400 + Math.floor(Math.random() * 250)
      : /^\d+$/.test(after) ? Number(after) * 1000 : Date.parse(after) - Date.now();
    if (!Number.isFinite(wait) || wait > 2000) return first;
    await new Promise(resolve => {
      const done = () => {
        clearTimeout(timer);
        signal?.removeEventListener('abort', done);
        resolve();
      };
      const timer = setTimeout(done, Math.max(250, wait));
      signal?.addEventListener('abort', done, {once:true});
    });
    if (signal?.aborted) throw signal.reason || new DOMException('Aborted', 'AbortError');
    return fetch(url, options);
  }

  function loadPublicDeliveryConditions(storeId) {
    if (!/^[a-f0-9]{14,16}$/u.test(storeId)) return Promise.resolve({});
    const bucket = storeId[0];
    if (!publicDeliveryConditionRequests.has(bucket)) {
      const request = readPublicWithRetry('data/delivery-store-order-conditions/' + bucket + '.json', {
        cache: 'no-store', credentials: 'same-origin'
      }).then(response => response.ok ? response.json() : null)
        .then(payload => {
          if (!payload?.stores) publicDeliveryConditionRequests.delete(bucket);
          return payload?.stores || {};
        }).catch(() => {
          publicDeliveryConditionRequests.delete(bucket);
          return {};
        });
      publicDeliveryConditionRequests.set(bucket, request);
    }
    return publicDeliveryConditionRequests.get(bucket);
  }

  function publicMukkebiStoreId(address) {
    try {
      const url = new URL(address);
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.port) return '';
      let ids = [];
      if (url.hostname === 'live-api.mukkebi.com' && url.pathname === '/web/deep-link/shops/open') {
        ids = url.searchParams.getAll('shopId');
      } else if (['mukkebi.com', 'www.mukkebi.com'].includes(url.hostname) && url.pathname === '/shop.php') {
        ids = url.searchParams.getAll('data');
      } else if (['mukkebi.com', 'www.mukkebi.com', 'app.mukkebi.com'].includes(url.hostname)) {
        const match = url.pathname.match(/^\/store\/(\d+)\/?$/u);
        if (match) ids = [match[1]];
      }
      return ids.length === 1 && /^\d{1,15}$/u.test(ids[0]) ? ids[0] : '';
    } catch { return ''; }
  }

  // BBQ 여수문수점 must never inherit the Coupang Eats destination of 여수여서점.
  function excludedAliasRoute(storeId, aliasId, key) {
    return key === 'coupang' && storeId === 'f400a1ddbb30d59c' && aliasId === '28485eb47514f1a3';
  }

  function samePublicDeliveryStore(key, verifiedUrl, currentUrl) {
    if (verifiedUrl && verifiedUrl === currentUrl) return true;
    if (key !== 'mukkebi') return false;
    const id = publicMukkebiStoreId(verifiedUrl);
    return Boolean(id && id === publicMukkebiStoreId(currentUrl));
  }

  // Same provider and branch only. Never transfer fees or replace a target value.
  function mergedOrderHours(primary, route) {
    const key = route.key;
    if (route.enabled === false) return route;
    const source = primary?.routes?.find(r => r.key === key && r.enabled !== false);
    const facts = source?.deliveryConditions;
    if (!facts || (!samePublicDeliveryStore(key, source.url, route.url) &&
        !sharedCoupangHours(key, {...facts, storeUrl:source.url}, route.url))) return route;
    const current = route.deliveryConditions || {};
    const extra = {};
    if (!current.weekly && !current.publishedHours && (facts.weekly || facts.publishedHours)) {
      const {weekly, weeklyCheckedAt, closedSundays, closedPublicHolidays, publishedHours, publishedHoursCheckedAt} = facts;
      Object.assign(extra, {weekly, weeklyCheckedAt, closedSundays, closedPublicHolidays, publishedHours, publishedHoursCheckedAt});
    }
    if (current.minimum == null && Number.isSafeInteger(facts.minimum) && facts.minimum > 0 && facts.minimumCheckedAt) {
      extra.minimum = facts.minimum;
      extra.minimumCheckedAt = facts.minimumCheckedAt;
    }
    return Object.keys(extra).length ? {...route, deliveryConditions:{...current, ...extra}} : route;
  }

  function sharedCoupangHours(key, facts, currentUrl) {
    if (key !== 'coupang' || !facts) return null;
    function storeId(value) {
      try {
        const u = new URL(value);
        const ids = u.searchParams.getAll('storeId');
        if (u.origin !== 'https://web.coupangeats.com' || u.pathname !== '/share' ||
            u.username || u.password || u.hash || ids.length !== 1 || !/^[1-9]\d{0,14}$/.test(ids[0])) return '';
        for (const param of u.searchParams.keys()) {
          if (!['storeId', 'dishId', 'key'].includes(param) || u.searchParams.getAll(param).length !== 1) return '';
        }
        return u.searchParams.get('dishId') ? '' : ids[0];
      } catch { return ''; }
    }
    const id = storeId(facts.storeUrl);
    if (!id || id !== storeId(currentUrl)) return null;
    const result = {};
    if (facts.weekly && facts.weeklyCheckedAt) {
      result.weekly = facts.weekly;
      result.weeklyCheckedAt = facts.weeklyCheckedAt;
      if (facts.closedPublicHolidays === true) result.closedPublicHolidays = true;
      if (facts.closedSundays) result.closedSundays = facts.closedSundays;
    }
    if (Number.isSafeInteger(facts.minimum) && facts.minimum > 0 && facts.minimumCheckedAt) {
      result.minimum = facts.minimum;
      result.minimumCheckedAt = facts.minimumCheckedAt;
    }
    return Object.keys(result).length ? result : null;
  }


  async function withReviewDeliveryConditions(detail) {
    if (!SHOW_REVIEW_ORDER_CONDITIONS) return detail;
    const id = String(detail.id || detail.store_id || '');
    const facts = (await loadPublicDeliveryConditions(id))[id];
    if (!facts) return detail;
    const routes = (detail.routes || []).map(route => {
      const value = facts[route.key];
      if (route.enabled === false) return route;
      if (samePublicDeliveryStore(route.key, value?.storeUrl, route.url)) return {...route, deliveryConditions: value};
      const hours = sharedCoupangHours(route.key, value, route.url);
      return hours ? {...route, deliveryConditions: hours} : route;
    });
    return {...detail, routes};
  }

  function isDirectOrderStoreId(value) {
    return !IS_GOHEUNG && Object.hasOwn(VERIFIED_DIRECT_ORDER_MERCHANTS, String(value || ''));
  }
  function withVerifiedDirectOrderDetail(detail) {
    const id = String(detail?.id || detail?.store_id || '');
    if (!isDirectOrderStoreId(id)) return detail;
    const routes = (detail.routes || []).filter(route => !['direct','ondongne'].includes(route.key) && route.name !== '가게바로주문');
    return {...detail, routes: [...routes, {key:'direct', name:'가게바로주문', enabled:true,
      url:'https://ond.bursim.co.kr/shop/mns/?pageType=redirect&stCode=' + VERIFIED_DIRECT_ORDER_MERCHANTS[id],
      directOrderVerified:true}, {key:'ondongne', name:'온동네', enabled:true,
      url:'https://ond.bursim.co.kr/shop/mns/?pageType=redirect&stCode=' + VERIFIED_DIRECT_ORDER_MERCHANTS[id],
      directOrderVerified:true}]};
  }
  function withVerifiedDirectOrderHours(payload) {
    if (IS_GOHEUNG || !payload?.stores) return payload;
    const stores = {...payload.stores};
    for (const id of Object.keys(VERIFIED_DIRECT_ORDER_MERCHANTS)) {
      if (!stores[id]) continue;
      const previous = stores[id].hours || {};
      const weekly = Object.fromEntries(['sun','mon','tue','wed','thu','fri','sat'].map(day =>
        [day, [{open:day === 'sun' ? '15:00' : '11:00', close:'01:00'}]]));
      const displayLines = ['월–토 11:00–다음 날 01:00', '일요일 15:00–다음 날 01:00',
        ...(previous.closures || []).map(rule => rule.label).filter(Boolean)];
      stores[id] = {...stores[id], hours:{...previous, timezone:'Asia/Seoul', weekly, partialWeekly:false, displayLines}};
    }
    return {...payload, stores};
  }
  const JSON_HEADERS = Object.freeze({
    Accept: 'application/json',
    'X-Daedong-Client': CLIENT_HEADER
  });
  const REQUEST_TIMEOUT_MS = 25000;
  const NATIVE_BASE = 'https://daedong-yeosu-admin.sisakim.chatgpt.site/api/native/public';
  let nativeCatalogPromise = null;
  let nativePublishedIds = null;
  const nativeRequests = new Map();
  const nativeFailures = new Map();
  async function nativeRequest(path) {
    const failure=nativeFailures.get(path);
    if(failure&&failure.until>Date.now())throw failure.error;
    if(nativeRequests.has(path))return nativeRequests.get(path);
    const pending=(async()=>{
    const abort = createRequestAbort(null, 4000);
    try {
      const response = await fetch(NATIVE_BASE + path, {credentials:'omit', mode:'cors', cache:'no-store', signal:abort.signal});
      if (response.status === 404) return null;
      if (!response.ok) throw new Error('자체 게시 자료를 불러오지 못했습니다.');
      return await response.json();
    } finally { abort.cleanup(); }
    })().catch(error=>{nativeRequests.delete(path);nativeFailures.set(path,{error,until:Date.now()+15000});throw error;});
    nativeRequests.set(path,pending);
    return pending;
  }
  function nativeCatalog() {
    if (!nativeCatalogPromise) nativeCatalogPromise = (async()=>{
      const items=[]; let cursor=null;
      for(let page=0;page<100;page++) {
        const data=await nativeRequest('/catalog'+(cursor?'?cursor='+encodeURIComponent(cursor):''));
        if(!data||!Array.isArray(data.items))throw new Error('자체 게시 목록 형식 오류');
        items.push(...data.items);cursor=data.cursor;
        if(!cursor) {
          nativePublishedIds = new Set(items.map(item => item.id));
          return items;
        }
      }
      throw new Error('자체 게시 목록이 너무 큽니다.');
    })().catch(error=>{nativeCatalogPromise=null;console.warn('기존 가게 자료를 사용합니다.',error);return [];});
    return nativeCatalogPromise;
  }
  function mergeNativeCatalog(stores, published) {
    const updates=new Map(published.filter(p=>/^[a-f0-9]{16}$/.test(p.id)).map(p=>[p.id,p]));
    const merge=(store,p)=>{
      const channels=new Set(store.channelKeys||[]);
      for(const [key,enabled] of Object.entries(p.routeStates||{})){if(enabled)channels.add(key);else channels.delete(key);}
      return {...store,...p.fields,...(Object.hasOwn(p.fields||{},'category')?{categories:[p.fields.category]}:{}),...(p.photo&&!store.image?{image:p.photo,images:[p.photo]}:{}),...(p.hoursOverridden?{nativeHours:'',nativeHoursSet:true}:{}),id:p.id,store_id:p.id,channelKeys:[...channels],nativePublished:true};
    };
    const result=stores.map(store=>{const id=store.id||store.store_id,p=updates.get(id);updates.delete(id);return p?merge(store,p):store;});
    for(const p of updates.values())if(p.isNew)result.push(merge({name:p.name,hasMenu:false},p));
    return result;
  }
  function nativeStoreDetail(id) {
    // A successfully loaded, complete publication snapshot proves absence.
    // Do not repeat a slow 404 lookup for every unedited imported store.
    // A failed/unfinished catalog leaves this null and still checks the server.
    if (nativePublishedIds && !nativePublishedIds.has(id)) return Promise.resolve(null);
    return nativeRequest('/store/' + id);
  }
  function mergeNativeDetail(base, patch) {
    if(!patch)return base;
    const out={...base,id:patch.id,store_id:patch.id};
    for(const [key,value] of Object.entries(patch.fields||{})) {
      const target={hours:'nativeHours',description:'nativeDescription',mapUrl:'naverMap'}[key]||key;
      if(['name','phone','address','district','category','nativeHours','nativeDescription','naverMap'].includes(target))out[target]=value;
    }
    const routes=new Map((base?.routes||[]).map(r=>[r.key,r]));
    const labels={mukkebi:'먹깨비',ddangyo:'땡겨요',yogiyo:'요기요',coupang:'쿠팡이츠',baemin:'배달의민족',direct:'가게바로주문'};
    for(const [key,url] of Object.entries(patch.routes||{}))if(Object.hasOwn(labels,key)){if(url)routes.set(key,{...routes.get(key),key,name:labels[key],url});else routes.delete(key);}
    if(Object.hasOwn(patch.fields||{},'phone')){if(out.phone)routes.set('phone',{key:'phone',name:'전화주문',url:'tel:'+out.phone.replace(/[^+0-9]/g,'')});else routes.delete('phone');}
    out.routes=[...routes.values()];
    out.nativePhotos=patch.photos||[];
    out.nativeOverrideFields=Object.keys(patch.fields||{}).map(key=>({hours:'nativeHours',description:'nativeDescription',mapUrl:'naverMap'}[key]||key));
    out.nativeOverrideRoutes=[...Object.keys(patch.routes||{}),...(Object.hasOwn(patch.fields||{},'phone')?['phone']:[])];
    if(Object.hasOwn(patch.fields||{},'category'))out.categories=[out.category];
    if(Object.hasOwn(patch.fields||{},'hours'))out.nativeHoursSet=true;
    out.images=[...(base?.images||[]),...(patch.photos||[]).map(src=>({card:src,detail:src}))];
    if(!out.image&&patch.photos?.length){out.image=patch.photos[0];out.img=out.image;}
    return out;
  }
  // Customer-facing temporary visibility controls. Store detail/menu blobs remain
  // intact so a hidden store can be restored without rebuilding its data.
  const CUSTOMER_HIDDEN_STORE_IDS = new Set([
    '54f2213e2351b94c', // 오늘도분식: 무선2길 34 폐업
    '1ab061afcae3d295', // 같은 지점의 요기요 수집 ID
    '732120ab53b3f457', // 여수분식 문수점
    '8d21bc80dd49679e', // 빵위에치즈 여수점
    '19ebb8a649b24af5', // 1인피자 빵위에치즈 미니8 여수점
    '2da10529e7fb987c', // 탐나는피자 여수점 — 수집 가게
    '421ecef35a879687', // 탐나는피자 여수점 — 전용 지도
    'c59a5a8f5a91ce24', // 수해복마라탕 여수미평점
    '9e0a2da7ddfa3d93', // 다정아구 미평
    '40673a86169d791f', // 노랑통닭 여수밤바다점 폐업 확인
    '0938581ca9387225', // 빙동댕 여수학동점: 학동북4길 7 B동 102호 폐업
    '7b545b383a5c2bce', // 같은 폐업 지점의 요기요 수집 ID
    '5effc0df14254c10', // 화덕으로간고등어 여수시청점: 소호로 614 2층 201호 폐업
    '182fb256017eecf2', // 같은 폐업 지점의 요기요 수집 ID
    '65b83763aa42cb28', // 서교반점: 진남로 16, 폐업(자진)
    'a2701759862b4189', // 뚜레쥬르 여수학동점: 선소로 69, 폐업(자진)
    '878076bcf0ada520',  // 달콤왕가탕후루 여수웅천점: 예울마루로 37-16, 폐업
    '338efafbb9ecf571', // 귀한김치찜 여수웅천점: 예울마루로 37-26 2층 201호, 폐업
    '66e43657703c868c',  // 국밥관 여수웅천점: 같은 201호와 동일 폐업 사업자
    '5ced1ae09c5e6526',  // 회포차: 기존 사업자 2026-09-17 폐업
    '0685808639bae635',  // 착한족발보쌈: 기존 사업자 2026-10-25 폐업
    '7bf3b9c297c57f7a',  // 오므라이스 맛있는 집 여수점: 기존 사업자 2026-11-02 폐업
    '17c91d3e8eddd409',  // 오늘도 스테이크 여수점: 기존 사업자 2026-11-02 폐업
    '99a561268a2be748',  // 주문앱 사진 확인 불가 · 명성토참옻닭
    '3ece053a3750adbe',  // 주문앱 사진 확인 불가 · 크라운호프 웅천꿈에그린점
    '5a4ba8e07fb28714',  // 주문앱 사진 확인 불가 · 한꾸네 자연산막회
    '49887c44acb9ca39',  // 주문앱 사진 확인 불가 · 파운드미
    'ff4065c9a9506f66',  // 주문앱 사진 확인 불가 · 짚신매운갈비찜 여수봉산점
    '84f2cbb6b5a9c272',  // 주문앱 사진 확인 불가 · 미래식
    '8517596191afc63c',  // 주문앱 사진 확인 불가 · 단지분식
    'dad9ead5c56f0875',  // 주문앱 사진 확인 불가 · 죽림회포차
    '86db7a3c1cb2d6c1',  // 주문앱 사진 확인 불가 · 스테이크존 & 파스타 여수점
    '29235237e2434002'  // 주문앱 사진 확인 불가 · 귀한김치찜 여수점
  ]);
  const cache = new Map();
  const requestFailures = new Map();
  let goheungCatalogPromise = null;
  const CURATED_MENU_IMAGE_ROOTS = Object.freeze({
    a089d1d54720b48e: 'store-menu-content/a089d1d54720b48e'
  });
  // Only shipped files may be used as a fallback. Collector-generated menu IDs
  // are not asset filenames; a syntactically valid ID does not prove a JPG exists.
  const CURATED_MENU_IMAGE_IDS = Object.freeze({
    a089d1d54720b48e: new Set([
      'alien-stick', 'bacon-cheddar', 'bacon-potato', 'bulgogi', 'cajun-fries',
      'cass-500', 'chamisul-fresh', 'cheese-ball', 'cheese-spaghetti', 'cheese-stick',
      'cheese', 'chicken-tender', 'chipperoni', 'coca-cola-zero', 'coca-cola',
      'combination', 'corn-cheese', 'fire-chicken-spaghetti', 'four-flavor', 'four-set',
      'garlic-sauce', 'half-half', 'half-set', 'hawaiian', 'hot-sauce', 'hot-wings',
      'jinro', 'karaage', 'main', 'meat-bomb-pizza', 'meat-spaghetti', 'mini-hotdog',
      'parmesan', 'pepperoni', 'pickle', 'potato-potato', 'pulled-pork', 'pumpkin',
      'shrimp-pizza', 'shrimp-ring', 'side-l', 'side-m', 'side2-l', 'side2-m',
      'smoked-chicken', 'spicy-cheese-spaghetti', 'sprite', 'sweet-potato', 'taco',
      'terra-500', 'two-ll', 'two-ml', 'two-mm', 'vegetarian'
    ])
  });
  const STATIC_MENU_URLS = Object.freeze({
    '17d9bf1de3d671fd': 'data/haeinine-yeoseo-menu.json?v=haeinine-menu-preview-1',
    '34817ff59a6bc66d': 'data/wehalmae-yeoseo-menu.json?v=wehalmae-menu-preview-1',
    '421ecef35a879687': 'data/tamnaneun-pizza-menu.json?v=tamnaneun-dedicated-2'
  });

  const reviewedPhotoLinkRequests = new Map();
  function menuPhotoNameHash(value) {
    let hash = 2166136261;
    for (const char of String(value || '').normalize('NFKC').trim()) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
    return (hash >>> 0).toString(16);
  }
  function reviewedMenuPhotoLinks(storeId) {
    const id = String(storeId || '');
    if (!/^[a-f0-9]{16}$/.test(id)) return Promise.resolve(null);
    const bucket = id[0];
    if (!reviewedPhotoLinkRequests.has(bucket)) {
      const abort = createRequestAbort(null, 2500);
      const pending = Promise.resolve().then(() => fetch(`data/reviewed-menu-photo-links/${bucket}.json?v=all-menu-photos-20260913-norang-20260914-wehalmae-20260920-brand-safe-fill-20260920-coupang-exact-20261024`, {
        credentials: 'same-origin', signal: abort.signal
      })).then(response => {
        if (!response.ok) throw new Error('메뉴 사진 목록을 불러오지 못했습니다.');
        return response.json();
      })
        .catch(() => { reviewedPhotoLinkRequests.delete(bucket); return null; })
        .finally(() => abort.cleanup());
      reviewedPhotoLinkRequests.set(bucket, pending);
    }
    return reviewedPhotoLinkRequests.get(bucket);
  }
  async function reviewedMenuSearchPhotoLinks(payload) {
    const ids = [...new Map(Object.keys(payload?.stores || {})
      .filter(id => /^[a-f0-9]{16}$/.test(id)).map(id => [id[0], id])).values()];
    const inventory = {version: 1, stores: {}};
    let cursor = 0;
    // Search needs only result-store buckets. Bound fan-out and reuse detail loads.
    await Promise.all(Array.from({length: Math.min(4, ids.length)}, async () => {
      while (cursor < ids.length) {
        const data = await reviewedMenuPhotoLinks(ids[cursor++]);
        if (data?.stores) Object.assign(inventory.stores, data.stores);
      }
    }));
    return inventory;
  }
  function applyReviewedMenuPhotos(storeId, payload, inventory) {
    const entry = inventory?.stores?.[storeId];
    if (!entry || !payload || String(payload.storeId) !== String(storeId)) return payload;
    const supplements = entry.supplements;
    const normalizeName = value => String(value || '').normalize('NFKC').replace(/\s+/g, '');
    const sourceItems = (payload.items || []).map(item => {
      const patch = supplements?.items?.[item.id];
      if (!patch || patch.nameHash !== menuPhotoNameHash(item.name)) return item;
      return {...item,
        ...(!item.description && patch.description ? {description: patch.description} : {}),
        ...(patch.category && item.category === patch.sourceCategory ? {category: patch.category} : {})};
    });
    for (const item of supplements?.additions || []) {
      if (!sourceItems.some(existing => existing.id === item.id || normalizeName(existing.name) === normalizeName(item.name))) sourceItems.push({...item});
    }
    const items = sourceItems.map(item => {
      const photo = entry.items?.[item.id];
      if (!photo || photo.nameHash !== menuPhotoNameHash(item.name)) return item;
      if (photo.descriptionHash && photo.descriptionHash !== menuPhotoNameHash(item.description)) return item;
      // Keep newer photos; reviewed composition must still agree when guarded.
      if (item.image && item.image !== photo.source && item.image !== photo.image) return item;
      return {...item, image: photo.image};
    });
    const confirmedHero = entry.mainImage && items.some(item => item.image === entry.mainImage);
    return {...payload, items, mainImage: payload.mainImage || (confirmedHero ? entry.mainImage : '')};
  }
  function restoreReviewedMenuSearchPhotos(payload, inventory) {
    if (!payload?.stores || !inventory?.stores) return payload;
    const stores = {...payload.stores};
    for (const [storeId, record] of Object.entries(stores)) {
      if (!inventory.stores[storeId] || !Array.isArray(record?.i)) continue;
      stores[storeId] = {...record, i: record.i.map(item => {
        if (!Array.isArray(item)) return item;
        const photo = inventory.stores[storeId].items?.[item[0]];
        if (!photo || photo.nameHash !== menuPhotoNameHash(item[1])
          || (photo.descriptionHash && photo.descriptionHash !== menuPhotoNameHash(item[2]))
          || (item[3] && item[3] !== photo.source && item[3] !== photo.image)) return item;
        const next = item.slice(); next[3] = photo.image; return next;
      })};
    }
    return {...payload, stores};
  }

  function safeStoreId(value) {
    const id = String(value || '').toLowerCase();
    if (!/^[a-f0-9]{16}$/.test(id)) throw new Error('올바르지 않은 가게 식별자입니다.');
    return id;
  }

  function curatedMenuImage(storeId, itemId = '') {
    const owner = String(storeId || '').toLowerCase();
    const root = CURATED_MENU_IMAGE_ROOTS[owner];
    if (!root) return '';
    const id = String(itemId || '').trim();
    if (!id) return `${root}/main.jpg`;
    return CURATED_MENU_IMAGE_IDS[owner]?.has(id) ? `${root}/${id}.jpg` : '';
  }

  function restoreCuratedMenuImages(storeId, payload) {
    if (!payload || typeof payload !== 'object' || !CURATED_MENU_IMAGE_ROOTS[storeId]) return payload;
    const items = Array.isArray(payload.items) ? payload.items : [];
    return {
      ...payload,
      mainImage: String(payload.mainImage || '').trim() || curatedMenuImage(storeId),
      items: items.map(item => {
        if (!item || String(item.image || '').trim()) return item;
        const image = curatedMenuImage(storeId, item.id);
        return image ? {...item, image} : item;
      })
    };
  }

  function restoreCuratedMenuSearchImages(payload) {
    if (!payload?.stores || typeof payload.stores !== 'object') return payload;
    let changed = false;
    const stores = {...payload.stores};
    for (const storeId of Object.keys(CURATED_MENU_IMAGE_ROOTS)) {
      const record = stores[storeId];
      if (!record || !Array.isArray(record.i)) continue;
      let recordChanged = false;
      const items = record.i.map(item => {
        if (!Array.isArray(item) || String(item[3] || '').trim()) return item;
        const image = curatedMenuImage(storeId, item[0]);
        if (!image) return item;
        changed = true;
        recordChanged = true;
        const next = item.slice();
        next[3] = image;
        return next;
      });
      if (recordChanged) stores[storeId] = {...record, i: items};
    }
    return changed ? {...payload, stores} : payload;
  }

  function createRequestAbort(signal, timeoutMs) {
    const controller = new AbortController();
    const abort = () => controller.abort();
    if (signal?.aborted) abort();
    else signal?.addEventListener?.('abort', abort, {once: true});
    const timeoutId = window.setTimeout(abort, Math.max(1000, Number(timeoutMs) || REQUEST_TIMEOUT_MS));
    return {
      signal: controller.signal,
      cleanup() {
        window.clearTimeout(timeoutId);
        signal?.removeEventListener?.('abort', abort);
      }
    };
  }

  async function request(path, {cacheKey = '', signal, timeoutMs = REQUEST_TIMEOUT_MS} = {}) {
    if (IS_GOHEUNG) throw new Error('고흥 자료는 여수 API와 분리되어 있습니다.');
    if (cacheKey && cache.has(cacheKey)) return cache.get(cacheKey);
    const recentFailure = cacheKey ? requestFailures.get(cacheKey) : null;
    if (recentFailure && recentFailure.until > Date.now()) throw recentFailure.error;
    if (cacheKey) requestFailures.delete(cacheKey);
    const requestAbort = createRequestAbort(signal, timeoutMs);
    const ownerPath=IS_OWNER_HOST&&/^\/api\/store\/[a-f0-9]{16}(?:\/menu)?$/i.test(path)?'/api/online-shops/source/'+path.slice('/api/store/'.length):'';
    const read = ownerPath || !/^\/api\/(?:catalog(?:\/bootstrap)?|services|store\/[a-f0-9]{16}(?:\/menu)?)$/.test(path)
      ? fetch : readPublicWithRetry;
    const pending = read(ownerPath||`${BASE_URL}${path}`, {
      method: 'GET',
      mode: 'cors',
      credentials: ownerPath?'same-origin':'omit',
      cache: 'no-store',
      priority: cacheKey === 'catalog' ? 'high' : 'auto',
      headers: JSON_HEADERS,
      signal: requestAbort.signal
    }).then(async response => {
      if (!response.ok) {
        const error = new Error(`데이터를 불러오지 못했습니다. (${response.status})`);
        error.status = Number(response.status || 0);
        error.retryAfter = Math.max(0, Number(response.headers?.get?.('retry-after') || 0));
        throw error;
      }
      if (cacheKey) requestFailures.delete(cacheKey);
      return response.json();
    }).catch(error => {
      if (cacheKey) {
        cache.delete(cacheKey);
        if (Number(error?.status) === 429) {
          requestFailures.set(cacheKey, {
            error,
            until: Date.now() + Math.min(15000, Math.max(1000, Number(error.retryAfter || 1) * 1000))
          });
        }
      }
      throw error;
    }).finally(requestAbort.cleanup);
    if (cacheKey) cache.set(cacheKey, pending);
    return pending;
  }

  async function goheungCatalog() {
    if (!goheungCatalogPromise) {
      goheungCatalogPromise = fetch(`${GOHEUNG_CATALOG_URL}?request=${Date.now()}`, {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: {Accept: 'application/json'}
      }).then(async response => {
        if (!response.ok) throw new Error(`고흥 자료를 불러오지 못했습니다. (${response.status})`);
        const payload = await response.json();
        if (payload?.regionCode !== 'goheung' || !Array.isArray(payload?.stores)) {
          throw new Error('고흥 전용 자료가 아니므로 적용을 차단했습니다.');
        }
        return payload;
      }).catch(error => {
        goheungCatalogPromise = null;
        throw error;
      });
    }
    return goheungCatalogPromise;
  }

  function isCustomerHiddenStoreId(value) {
    return CUSTOMER_HIDDEN_STORE_IDS.has(String(value || '').trim().toLowerCase());
  }

  function customerVisibleStores(stores) {
    if (!Array.isArray(stores)) return [];
    return stores.filter(store => {
      const id = String(store?.id || store?.store_id || '').toLowerCase();
      return !CUSTOMER_HIDDEN_STORE_IDS.has(id);
    }).map(store => {
      const id = String(store?.id || store?.store_id || '').toLowerCase();
      const visible = STATIC_MENU_URLS[id] && store?.hasMenu !== true ? {...store, hasMenu: true} : store;
      return isDirectOrderStoreId(id) ? {...visible, channelKeys:[...new Set([...(visible.channelKeys || []),'direct','ondongne'])]} : visible;
    });
  }

  function customerVisibleMenuSearch(payload) {
    if (!payload?.stores || typeof payload.stores !== 'object') return payload;
    const stores = Object.fromEntries(
      Object.entries(payload.stores).filter(([storeId]) =>
        !CUSTOMER_HIDDEN_STORE_IDS.has(String(storeId || '').toLowerCase())
      )
    );
    return {...payload, stores};
  }

  function customerVisibleServices(services) {
    if (!services || typeof services !== 'object') return {};
    return withVerifiedDirectOrderHours(Object.fromEntries(
      Object.entries(services).filter(([storeId]) =>
        !CUSTOMER_HIDDEN_STORE_IDS.has(String(storeId || '').toLowerCase())
      )
    ));
  }

  function customerVisibleStoreId(value) {
    const id = safeStoreId(value);
    if (CUSTOMER_HIDDEN_STORE_IDS.has(id)) {
      throw new Error('현재 지도에 표시되지 않는 가게입니다.');
    }
    return id;
  }

  const catalog = options => IS_GOHEUNG
    ? goheungCatalog().then(payload => customerVisibleStores(payload.stores))
    : Promise.all([request('/api/catalog', {cacheKey: 'catalog', ...options}),nativeCatalog()]).then(([stores,published])=>customerVisibleStores(mergeNativeCatalog(stores,published)));
  const catalogBootstrap = options => IS_GOHEUNG
    ? goheungCatalog().then(payload => customerVisibleStores(payload.stores))
    : request('/api/catalog/bootstrap', {cacheKey: 'catalog-bootstrap', ...options}).then(customerVisibleStores);
  const services = options => IS_GOHEUNG
    ? goheungCatalog().then(payload => customerVisibleServices(payload.services || {}))
    : request('/api/services', {cacheKey: 'services', ...options}).then(customerVisibleServices);
  const detail = (storeId, options = {}) => {
    const id = customerVisibleStoreId(storeId);
    if (IS_GOHEUNG) return goheungCatalog().then(payload => {
      const value = payload.details?.[id];
      if (!value) throw new Error('해당 고흥 가게 상세자료를 확인 중입니다.');
      return value;
    });
    return Promise.all([
      request(`/api/store/${id}`, {cacheKey: `detail:${id}`, ...options}).catch(error=>{if(error.status===404)return null;throw error;}),
      nativeStoreDetail(id).catch(error=>{console.warn('자체 게시 내용 확인 실패',error);return null;})
    ]).then(([base,patch])=>{if(!base&&!patch)throw new Error('가게 상세자료를 찾지 못했습니다.');return withReviewDeliveryConditions(withVerifiedDirectOrderDetail(mergeNativeDetail(base,patch)));});
  };
  const menu = (storeId, options = {}) => {
    const id = customerVisibleStoreId(storeId);
    if (IS_GOHEUNG) return goheungCatalog().then(payload => {
      const value = payload.menus?.[id];
      if (!value) throw new Error('해당 고흥 가게 메뉴자료를 확인 중입니다.');
      return value;
    });
    const staticUrl = STATIC_MENU_URLS[id];
    if (staticUrl) {
      const reviewedPhotos = reviewedMenuPhotoLinks(id);
      return fetch(staticUrl, {cache: 'no-store', credentials: 'same-origin', signal: options.signal})
        .then(response => {
          if (!response.ok) throw new Error(`메뉴 자료를 불러오지 못했습니다. (${response.status})`);
          return response.json();
        })
        .then(async payload => applyReviewedMenuPhotos(id, restoreCuratedMenuImages(id, payload), await reviewedPhotos));
    }
    const reviewedPhotos = reviewedMenuPhotoLinks(id);
    return request(`/api/store/${id}/menu`, {cacheKey: `menu:${id}`, ...options})
      .then(async payload => applyReviewedMenuPhotos(id, restoreCuratedMenuImages(id, payload), await reviewedPhotos));
  };
  const yogiyoWebRoute = (storeId, coordinates = {}, options = {}) => {
    const id = customerVisibleStoreId(storeId);
    const lat = Number(coordinates.lat);
    const lng = Number(coordinates.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)
      || lat < 32 || lat > 39 || lng < 124 || lng > 132) {
      throw new Error('가게 위치를 확인할 수 없습니다.');
    }
    if (IS_GOHEUNG) throw new Error('고흥 요기요 주문경로는 준비 중입니다.');
    const latText = String(lat);
    const lngText = String(lng);
    return request(`/api/store/${id}/yogiyo-web?lat=${encodeURIComponent(latText)}&lng=${encodeURIComponent(lngText)}`, {
      cacheKey: `yogiyo-web:${id}:${latText}:${lngText}`,
      ...options
    });
  };
  const menuSearch = (query, options = {}) => {
    const value = String(query || '').trim();
    const normalized = value.normalize('NFKC');
    // Use the same letter-or-number guard as the API before forwarding punctuation.
    if (value.length > MAX_MENU_SEARCH_QUERY_LENGTH || !/[\p{L}\p{N}]/u.test(normalized)) return Promise.resolve({stores: {}});
    const key = normalized.toLowerCase();
    if (IS_GOHEUNG) return Promise.resolve({stores: {}});
    return request(`/api/menu-search?q=${encodeURIComponent(value)}`, {cacheKey: `search:${key}`, ...options})
      .then(customerVisibleMenuSearch)
      .then(restoreCuratedMenuSearchImages)
      .then(async payload => restoreReviewedMenuSearchPhotos(payload, await reviewedMenuSearchPhotoLinks(payload)));
  };

  window.daedongDataApi = Object.freeze({
    baseUrl: BASE_URL,
    regionCode: ACTIVE_REGION.code,
    isCustomerHiddenStoreId,
    isDirectOrderStoreId,
    excludedAliasRoute,
    mergedOrderHours,
    catalogBootstrap,
    catalog,
    services,
    detail,
    menu,
    yogiyoWebRoute,
    menuSearch
  });

  // Warm only the small first-paint catalog while the larger UI scripts download.
  // initialize() joins it, paints real cards, and starts the complete catalog
  // afterwards so the 2,000+ record transfer cannot delay the first useful view.
  const warmCatalog = typeof document !== 'undefined'
    && document.currentScript?.hasAttribute('data-catalog-warmup');
  if (warmCatalog && IS_GOHEUNG) goheungCatalog().catch(() => {});
  else if (warmCatalog) {
    request('/api/catalog/bootstrap', {cacheKey: 'catalog-bootstrap', timeoutMs: 8000}).catch(() => {});
  }
})();

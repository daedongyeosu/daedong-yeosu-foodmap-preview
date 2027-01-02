'use strict';

// Modal and menu layers restore the exact page offset themselves. Letting the
// browser also capture and restore scroll state on every same-document history
// step can serialize a large mobile DOM and stall the close/back interaction.
try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch {}

// A fresh visit must begin at the top, including a reused Kakao in-app-browser
// history entry. Only an explicitly marked order-app return may preserve the
// previous list/detail position; the early boot script validates that marker.
const DAEDONG_ENTRY_STARTED_WITH_EXTERNAL_RETURN = Boolean(globalThis.daedongEntryHadExternalReturn);
function resetFreshEntryScroll({force = false} = {}) {
  if (!force && DAEDONG_ENTRY_STARTED_WITH_EXTERNAL_RETURN) return;
  const scrollingElement = document.scrollingElement || document.documentElement;
  if (scrollingElement) scrollingElement.scrollTop = 0;
  if (document.body) document.body.scrollTop = 0;
  window.scrollTo(0, 0);
}
if (
  !DAEDONG_ENTRY_STARTED_WITH_EXTERNAL_RETURN &&
  typeof window !== 'undefined' &&
  typeof document !== 'undefined'
) {
  resetFreshEntryScroll();
  window.addEventListener('pageshow', resetFreshEntryScroll, {once: true});
}

// Chrome can reuse an already-running installed PWA when its launcher icon is
// tapped. This lifecycle belongs only to an installed/Android-wrapper launch.
// A regular browser, including Kakao's in-app browser, must never inherit its
// reload, focus, timer-gap, or opening-touch handlers.
function isInstalledAppLaunchContext() {
  const source = new URLSearchParams(globalThis.location?.search || '').get('source');
  const standaloneDisplay = typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone = globalThis.navigator?.standalone === true;
  return source === 'android-app' || standaloneDisplay || iosStandalone;
}
const DAEDONG_INSTALLED_APP_CONTEXT = isInstalledAppLaunchContext();
const DAEDONG_LAUNCH_RELOAD_MARKER = 'daedong-installed-launch-reloaded';
const DAEDONG_APP_BOOT_AT = typeof performance !== 'undefined' ? performance.now() : 0;
let daedongLaunchReloadComplete = false;
if (DAEDONG_INSTALLED_APP_CONTEXT) {
  try {
    daedongLaunchReloadComplete = sessionStorage.getItem(DAEDONG_LAUNCH_RELOAD_MARKER) === '1';
    if (daedongLaunchReloadComplete) sessionStorage.removeItem(DAEDONG_LAUNCH_RELOAD_MARKER);
  } catch {}
}

function settleInstalledAppAtHome() {
  const resetReopenedAppScroll = () => resetFreshEntryScroll({force: true});
  resetReopenedAppScroll();
  requestAnimationFrame(resetReopenedAppScroll);
  window.setTimeout(resetReopenedAppScroll, 120);
  window.setTimeout(resetReopenedAppScroll, 360);
  window.setTimeout(resetReopenedAppScroll, 900);
  window.setTimeout(resetReopenedAppScroll, 1800);
}

const DAEDONG_EXTERNAL_RETURN_GRACE_MS = 5000;
let daedongLastValidatedExternalReturnAt = 0;

function hasValidatedExternalReturnInFlight() {
  const sharedReturnAt = Number(globalThis.daedongLastValidatedExternalReturnAt || 0);
  if (sharedReturnAt > daedongLastValidatedExternalReturnAt) {
    daedongLastValidatedExternalReturnAt = sharedReturnAt;
  }
  if (globalThis.daedongPendingExternalReturn) {
    daedongLastValidatedExternalReturnAt = Date.now();
    return true;
  }
  const readReturn = globalThis.daedongReadEarlyExternalReturn;
  const hasSavedReturn = typeof readReturn === 'function' &&
    ['daedongExternalReturnRc2', 'daedongAppBrowserReturnV1']
      .some(key => Boolean(readReturn(key)));
  if (hasSavedReturn) {
    daedongLastValidatedExternalReturnAt = Date.now();
    return true;
  }
  return daedongLastValidatedExternalReturnAt > 0 &&
    Date.now() - daedongLastValidatedExternalReturnAt < DAEDONG_EXTERNAL_RETURN_GRACE_MS;
}

function installedAppQrTarget(rawTargetUrl = '') {
  try {
    const targetUrl = new URL(rawTargetUrl || location.href, location.href);
    if (targetUrl.origin !== location.origin) return null;
    const storeId = String(
      targetUrl.searchParams.get('hero')
      || targetUrl.searchParams.get('store')
      || ''
    ).trim();
    return storeId ? {targetUrl, storeId} : null;
  } catch {
    return null;
  }
}

function reconcileInstalledAppQrEntry(rawTargetUrl = '') {
  const target = installedAppQrTarget(rawTargetUrl);
  if (!target) return false;
  const activeStoreId = String(
    document.querySelector('#modal:not([hidden])')?.dataset.activeStoreId
    || document.querySelector('#modal:not([hidden]) .store-detail')?.dataset.storeId
    || ''
  ).trim();
  window.daedongDedicatedEntryStoreId = target.storeId;

  // A QR opened while the installed app is already alive can be delivered as
  // a second launch instead of a new document. The QR target is authoritative:
  // navigate to it, or reload when the browser changed the address but retained
  // the previous store modal.
  if (target.targetUrl.href !== location.href) {
    location.replace(target.targetUrl.href);
    return true;
  }
  if (activeStoreId && activeStoreId !== target.storeId) {
    location.reload();
    return true;
  }
  return false;
}

function resetInstalledAppLaunch(launchParams = null) {
  if (!DAEDONG_INSTALLED_APP_CONTEXT) return;
  const explicitQrTarget = launchParams?.targetURL || '';
  if (explicitQrTarget && reconcileInstalledAppQrEntry(explicitQrTarget)) return;
  if (hasValidatedExternalReturnInFlight()) return;
  if (!explicitQrTarget && reconcileInstalledAppQrEntry()) return;
  const clientAge = typeof performance !== 'undefined' ? performance.now() - DAEDONG_APP_BOOT_AT : 0;
  if (!daedongLaunchReloadComplete && clientAge > 1500) {
    try { sessionStorage.setItem(DAEDONG_LAUNCH_RELOAD_MARKER, '1'); } catch {}
    location.reload();
    return;
  }
  settleInstalledAppAtHome();
}

if (DAEDONG_INSTALLED_APP_CONTEXT && typeof window.launchQueue?.setConsumer === 'function') {
  window.launchQueue.setConsumer(launchParams => resetInstalledAppLaunch(launchParams));
}

// Some Android launchers merely foreground an existing standalone window and
// do not deliver a second LaunchQueue event. Treat a genuine hidden -> visible
// transition as an app-icon reopen as well. The explicit external-return flag
// above keeps order-app returns at the customer's previous store position.
if (DAEDONG_INSTALLED_APP_CONTEXT && typeof window !== 'undefined' && typeof document !== 'undefined') {
  // PWABuilder's Android wrapper can bring its existing Chrome Custom Tab task
  // to the foreground without dispatching launchQueue, focus, or a reliable
  // visibility transition. A repeated pageshow, a Page Lifecycle resume, and a
  // resumed timer gap cover those launcher-icon paths. The exact one-shot
  // order-app return token above remains the only reason to preserve position.
  let daedongPageShowCount = 0;
  window.addEventListener('pageshow', () => {
    daedongPageShowCount += 1;
    if (daedongPageShowCount === 1) return;
    resetInstalledAppLaunch();
  });
  document.addEventListener('resume', resetInstalledAppLaunch);

  let daedongInstalledAppWasHidden = document.visibilityState === 'hidden';
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      daedongInstalledAppWasHidden = true;
      return;
    }
    if (!daedongInstalledAppWasHidden) return;
    daedongInstalledAppWasHidden = false;
    resetInstalledAppLaunch();
  });

  // Some Android wrappers keep the document "visible" while their task is
  // backgrounded. Window blur/focus supplements the installed-app signals.
  let daedongInstalledAppWasBlurred = false;
  window.addEventListener('blur', () => {
    daedongInstalledAppWasBlurred = true;
  });
  window.addEventListener('focus', () => {
    if (!daedongInstalledAppWasBlurred) return;
    daedongInstalledAppWasBlurred = false;
    resetInstalledAppLaunch();
  });

  const DAEDONG_RESUME_GAP_MS = 2500;
  const DAEDONG_RESUME_HEARTBEAT_MS = 700;
  let daedongLastResumeHeartbeatAt = Date.now();
  let daedongResumeHeartbeatArmed = false;
  const armDaedongResumeHeartbeat = () => {
    daedongLastResumeHeartbeatAt = Date.now();
    daedongResumeHeartbeatArmed = true;
  };
  const detectDaedongResumeGap = () => {
    const now = Date.now();
    const gap = now - daedongLastResumeHeartbeatAt;
    daedongLastResumeHeartbeatAt = now;
    if (!daedongResumeHeartbeatArmed || gap < DAEDONG_RESUME_GAP_MS || document.visibilityState === 'hidden') return false;
    resetInstalledAppLaunch();
    return true;
  };
  if (document.readyState === 'complete') {
    window.setTimeout(armDaedongResumeHeartbeat, 5000);
  } else {
    window.addEventListener('load', () => {
      window.setTimeout(armDaedongResumeHeartbeat, 5000);
    }, {once: true});
  }
  // An Android wrapper can deliver the launcher tap before JavaScript timers
  // resume. This detector is intentionally absent from ordinary web pages.
  document.addEventListener('pointerdown', detectDaedongResumeGap, {capture: true, passive: true});
  document.addEventListener('touchstart', detectDaedongResumeGap, {capture: true, passive: true});
  window.setInterval(detectDaedongResumeGap, DAEDONG_RESUME_HEARTBEAT_MS);
}

const DAEDONG_TAP_MOVE_TOLERANCE = 10;
const DAEDONG_TAP_DEDUPE_WINDOW_MS = 80;
const DAEDONG_TAP_GHOST_WINDOW_MS = 700;
let daedongGhostClick = null;

function daedongEventPoint(event) {
  const point = event?.changedTouches?.[0] || event?.touches?.[0] || event;
  return {
    x: Number.isFinite(point?.clientX) ? point.clientX : 0,
    y: Number.isFinite(point?.clientY) ? point.clientY : 0
  };
}

function consumeDaedongEvent(event) {
  event?.preventDefault?.();
  event?.stopImmediatePropagation?.();
}

function rememberDaedongGhostClick(event) {
  const point = daedongEventPoint(event);
  daedongGhostClick = {
    x: point.x,
    y: point.y,
    until: performance.now() + DAEDONG_TAP_GHOST_WINDOW_MS
  };
}

// A synthetic click has no new pointer/touch start. If the customer really
// starts a second tap after a sheet replaced the first button, that is a new
// intent even when the new control happens to occupy nearly the same screen
// coordinates. Clear the coordinate-only guard before that real tap finishes.
function clearDaedongGhostClickOnNewPress() {
  daedongGhostClick = null;
}
document.addEventListener('pointerdown', clearDaedongGhostClickOnNewPress, true);
document.addEventListener('touchstart', clearDaedongGhostClickOnNewPress, {capture: true, passive: true});

document.addEventListener('click', event => {
  const guard = daedongGhostClick;
  if (!guard || performance.now() > guard.until) {
    daedongGhostClick = null;
    return;
  }
  const point = daedongEventPoint(event);
  if (Math.hypot(point.x - guard.x, point.y - guard.y) > 28) return;
  daedongGhostClick = null;
  consumeDaedongEvent(event);
}, true);

function installDaedongTapAction({selector, activate}) {
  const pointerStarts = new Map();
  const touchStarts = new Map();
  let activatedAt = -Infinity;
  let activatedTarget = null;

  const targetFor = event => event?.target?.closest?.(selector) || null;
  const moved = (start, point) => Math.hypot(point.x - start.x, point.y - start.y) > DAEDONG_TAP_MOVE_TOLERANCE;
  const activateOnce = (event, target) => {
    const now = performance.now();
    // Suppress the pointer/touch/click echoes of this control only. A native
    // app resume can be followed immediately by a different route's click;
    // the previous route must not swallow that new customer choice.
    if (target === activatedTarget && now - activatedAt < DAEDONG_TAP_DEDUPE_WINDOW_MS) {
      consumeDaedongEvent(event);
      return true;
    }
    if (activate(target, event) === false) return false;
    activatedAt = now;
    activatedTarget = target;
    rememberDaedongGhostClick(event);
    consumeDaedongEvent(event);
    return true;
  };

  document.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    const target = targetFor(event);
    if (!target) return;
    const point = daedongEventPoint(event);
    pointerStarts.set(event.pointerId, {target, ...point, dragged: false});
  }, true);
  document.addEventListener('pointermove', event => {
    const start = pointerStarts.get(event.pointerId);
    if (start && moved(start, daedongEventPoint(event))) start.dragged = true;
  }, true);
  const finishPointer = event => {
    const start = pointerStarts.get(event.pointerId);
    if (!start) return;
    pointerStarts.delete(event.pointerId);
    if (event.type === 'pointercancel' || start.dragged) return;
    const hit = document.elementFromPoint(event.clientX, event.clientY)?.closest?.(selector);
    if (hit !== start.target) return;
    activateOnce(event, start.target);
  };
  document.addEventListener('pointerup', finishPointer, true);
  document.addEventListener('pointercancel', finishPointer, true);

  document.addEventListener('touchstart', event => {
    if (event.touches?.length !== 1) return;
    const target = targetFor(event);
    const touch = event.changedTouches?.[0] || event.touches?.[0];
    if (!target || !touch) return;
    touchStarts.set(touch.identifier, {target, x: touch.clientX, y: touch.clientY, dragged: false});
  }, {capture: true, passive: true});
  document.addEventListener('touchmove', event => {
    for (const touch of [...(event.changedTouches || event.touches || [])]) {
      const start = touchStarts.get(touch.identifier);
      if (start && moved(start, {x: touch.clientX, y: touch.clientY})) start.dragged = true;
    }
  }, {capture: true, passive: true});
  const finishTouch = event => {
    for (const touch of [...(event.changedTouches || [])]) {
      const start = touchStarts.get(touch.identifier);
      if (!start) continue;
      touchStarts.delete(touch.identifier);
      if (event.type === 'touchcancel' || start.dragged) continue;
      const hit = document.elementFromPoint(touch.clientX, touch.clientY)?.closest?.(selector);
      if (hit !== start.target) continue;
      activateOnce(event, start.target);
      return;
    }
  };
  document.addEventListener('touchend', finishTouch, {capture: true, passive: false});
  document.addEventListener('touchcancel', finishTouch, {capture: true, passive: true});

  document.addEventListener('click', event => {
    const target = targetFor(event);
    if (target) activateOnce(event, target);
  }, true);
}

if (typeof window !== 'undefined') window.installDaedongTapAction = installDaedongTapAction;

const ASSET_VERSION = 'phone-route-restoration-1';
const ACTIVE_REGION = (typeof window !== 'undefined' && window.DAEDONG_REGION) || Object.freeze({code:'yeosu',shortName:'여수',cityName:'여수시',mapName:'여수맛지도',defaultArea:'여수시 전체',neighborhoodUrl:'data/yeosu-neighborhoods.json',storageKey:key=>key});
const REGION_SHORT_NAME = ACTIVE_REGION.shortName;
const REGION_CITY_NAME = ACTIVE_REGION.cityName;
const REGION_MAP_NAME = ACTIVE_REGION.mapName;
const REGION_DEFAULT_AREA = ACTIVE_REGION.defaultArea;
const regionStorageKey = key => typeof ACTIVE_REGION.storageKey === 'function' ? ACTIVE_REGION.storageKey(key) : key;
const PHOTO_MANIFEST_URL = 'data/photo-manifest.json?v=verified-menu-fallbacks-20261201';
const MOBILE_PHOTO_SUFFIX = '.mobile.webp';
const INITIAL_STORE_BATCH_SIZE = 16;
const PHOTO_POLICY_URL = 'data/photo-policy.json';
const NEIGHBORHOOD_URL = ACTIVE_REGION.neighborhoodUrl || 'data/yeosu-neighborhoods.json';
const EXTERNAL_APP_KEYS = ['yogiyo', 'coupang', 'baemin'];
const LOW_FEE_KEYS = ['online_store', 'direct', 'mukkebi', 'ddangyo', 'ondongne', 'brand', 'phone'];
const LOCAL_DETAIL_KEYS = ['online_store', 'direct', 'mukkebi', 'ddangyo', 'ondongne', 'brand'];
const DETAIL_ONLY_KEYS = ['phone', 'chak'];
const BLOCKED_STORE_ROUTE_KEYS = Object.freeze({
  '09de7c8235046632': new Set(['phone']),
  '0ad5341dc696d4f1': new Set(['phone']),
  // 더벤티 여수국동항점에 다른 가게(배스킨라빈스)의 주문·전화 경로가 연결된 원본 데이터 차단.
  '9ee73ce6168105ec': new Set(['direct', 'phone', 'yogiyo', 'coupang', 'baemin'])
});
const KNOWN_BLANK_DETAIL_PHOTO_IDS = new Set([
  '38088586441c38df8530.webp',
  'e8c5f7d70617bbedcbbe.webp',
  'd3477ed0d9edeba67c6f.webp',
  '9803efcb39118e4bfc9f.webp',
  'aca21bc9cc32528edfbd.webp'
]);
const FAVORITE_KEY = regionStorageKey('daedongFavoriteStoresV2');
const RECENT_KEY = regionStorageKey('daedongRecentStoresV2');
const FEEDBACK_QUEUE_KEY = 'daedongFeedbackQueueV1';
const VISITOR_KEY = 'daedongVisitorKeyV1';
const SELECTED_EXTERNAL_KEY = regionStorageKey('daedongSelectedExternalV1');
const SELECTED_ORDER_COMPAT_KEY = regionStorageKey('DaedongSelectedOrderApp');
const ADDRESS_KEY = regionStorageKey('daedongDeliveryAddressV2');
const ADDRESS_BOOK_KEY = regionStorageKey('daedongAddressBookV2');
const SAVED_LOCATION_KEY = regionStorageKey('savedLocation');
const LOCATION_KEY = regionStorageKey('location');
const EXTERNAL_APP_DEPARTURE_KEY = 'daedongExternalAppDepartureV1';
const FEEDBACK_ENDPOINT = 'https://daedong-yeosu-admin.sisakim.chatgpt.site/api/feedback';
const SMALL_BUSINESS_ASSOCIATION_URL = new URL('/info/small-business/', location.href).href;
const ANALYTICS_ENDPOINT = 'https://daedong-yeosu-admin.sisakim.chatgpt.site/api/events';
const ANALYTICS_SESSION_KEY = 'daedongAnalyticsSessionV1';
const ANALYTICS_QUEUE_KEY = 'daedongAnalyticsQueueV1';
const ANALYTICS_OWNER_EXCLUSION_KEY = 'daedongAnalyticsOwnerExcludedV1';
const ANALYTICS_OWNER_MODE_PARAM = 'owner_stats';
const ANALYTICS_REGION_1_ALIASES = new Map([
  ['서울', '서울특별시'], ['서울시', '서울특별시'], ['서울특별시', '서울특별시'],
  ['부산', '부산광역시'], ['부산시', '부산광역시'], ['부산광역시', '부산광역시'],
  ['대구', '대구광역시'], ['대구시', '대구광역시'], ['대구광역시', '대구광역시'],
  ['인천', '인천광역시'], ['인천시', '인천광역시'], ['인천광역시', '인천광역시'],
  ['광주', '광주광역시'], ['광주시', '광주광역시'], ['광주광역시', '광주광역시'],
  ['대전', '대전광역시'], ['대전시', '대전광역시'], ['대전광역시', '대전광역시'],
  ['울산', '울산광역시'], ['울산시', '울산광역시'], ['울산광역시', '울산광역시'],
  ['세종', '세종특별자치시'], ['세종시', '세종특별자치시'], ['세종특별자치시', '세종특별자치시'],
  ['경기', '경기도'], ['경기도', '경기도'],
  ['강원', '강원특별자치도'], ['강원도', '강원특별자치도'], ['강원특별자치도', '강원특별자치도'],
  ['충북', '충청북도'], ['충청북도', '충청북도'],
  ['충남', '충청남도'], ['충청남도', '충청남도'],
  ['전북', '전북특별자치도'], ['전라북도', '전북특별자치도'], ['전북특별자치도', '전북특별자치도'],
  ['전남', '전라남도'], ['전라남도', '전라남도'],
  ['경북', '경상북도'], ['경상북도', '경상북도'],
  ['경남', '경상남도'], ['경상남도', '경상남도'],
  ['제주', '제주특별자치도'], ['제주도', '제주특별자치도'], ['제주특별자치도', '제주특별자치도']
]);
let analyticsFallbackVisitorId = '';
let analyticsFallbackSessionId = '';
// Page-entry attribution must not change when a customer opens another store.
// Deliberately not persisted: a later direct visit is not a partner referral.
let analyticsInitialEntry = null;
let analyticsFlushPromise = null;

const APP_META = {
  online_store: {label: '맛지도 바로주문', icon: '🛵'},
  direct: {label: '가게바로주문', icon: '🏪'},
  mukkebi: {label: '먹깨비', icon: 'assets/mukkebi-v7.png'},
  ddangyo: {label: '땡겨요', icon: 'assets/ddangyo-v7.png'},
  ondongne: {label: '온동네', icon: 'assets/ondongne.png'},
  brand: {label: '브랜드앱', icon: 'images/momstouch.jpg'},
  phone: {label: '전화주문', icon: 'assets/ui/phone.svg'},
  chak: {label: 'CHAK 지역상품권', icon: '💳'},
  naver: {label: '네이버지도', icon: '🗺️'},
  naver_order: {label: '네이버 주문', icon: '🏪'},
  yogiyo: {label: '요기요'},
  coupang: {label: '쿠팡이츠'},
  baemin: {label: '배달의민족'}
};

const GLOBAL_EXTERNAL_APPS = {
  yogiyo: {label: '요기요'},
  coupang: {label: '쿠팡이츠'},
  baemin: {label: '배달의민족'}
};
const EXTERNAL_APP_NOTICE_TEXT = '앱 이름은 주문 경로 안내를 위해 표시되며, 여수맛지도와 해당 앱의 공식 제휴·후원을 의미하지 않습니다.';

function markExternalAppDeparture() {
  const payload = JSON.stringify({savedAt: Date.now()});
  try { sessionStorage.setItem(EXTERNAL_APP_DEPARTURE_KEY, '1'); } catch {}
  try { localStorage.setItem(EXTERNAL_APP_DEPARTURE_KEY, payload); } catch {}
}
if (typeof window !== 'undefined') window.daedongMarkExternalAppDeparture = markExternalAppDeparture;

const BRAND_GROUPS = [
  {name: '치킨·버거', brands: [
    ['momstouch', '맘스터치', ['맘스터치'], 'images/momstouch.jpg'],
    ['bbq', 'BBQ', ['bbq', '비비큐'], null], ['bhc', 'BHC', ['bhc'], null],
    ['kyochon', '교촌치킨', ['교촌'], null], ['nene', '네네치킨', ['네네치킨'], null],
    ['60chicken', '60계치킨', ['60계'], null], ['ajukeo', '아주커치킨', ['아주커'], 'images/ajukeo.jpg'],
    ['gyedong', '계동치킨', ['계동치킨'], 'images/gyedong.jpg'], ['goobne', '굽네치킨', ['굽네'], null],
    ['puradak', '푸라닭', ['푸라닭'], null], ['cheogajip', '처갓집양념치킨', ['처갓집'], null],
    ['burgerking', '버거킹', ['버거킹'], 'images/burgerking.png'], ['lotteria', '롯데리아', ['롯데리아'], 'images/lotteria.jpg'],
    ['mcdonalds', '맥도날드', ['맥도날드'], 'images/mcdonalds.jpg'],
    ['nobrandburger', '노브랜드버거', ['노브랜드버거', '노브랜드 버거'], 'images/nobrandburger.png'],
    ['frankburger', '프랭크버거', ['프랭크버거'], 'images/frankburger.png']
  ]},
  {name: '피자', brands: [
    ['dominos', '도미노피자', ['도미노피자', '도미노 피자'], null], ['pizzahut', '피자헛', ['피자헛'], null],
    ['papajohns', '파파존스', ['파파존스'], null], ['mrpizza', '미스터피자', ['미스터피자'], null]
  ]},
  {name: '카페·디저트', brands: [
    ['mega', '메가MGC커피', ['메가커피', '메가mgc', '메가MGC'], null], ['compose', '컴포즈커피', ['컴포즈'], null],
    ['ediya', '이디야커피', ['이디야'], null], ['paik', '빽다방', ['빽다방'], null],
    ['twosome', '투썸플레이스', ['투썸'], null], ['starbucks', '스타벅스', ['스타벅스'], null],
    ['baskin', '배스킨라빈스', ['배스킨라빈스', '베스킨라빈스'], null], ['dunkin', '던킨', ['던킨'], null]
  ]},
  {name: '한식·분식·기타', brands: [
    ['doozzim', '두찜', ['두찜'], 'images/doozzim.jpg'], ['bonjuk', '본죽', ['본죽'], null],
    ['sinjeon', '신전떡볶이', ['신전떡볶이'], null], ['yupdduk', '동대문엽기떡볶이', ['엽기떡볶이', '엽떡'], null],
    ['jaws', '죠스떡볶이', ['죠스떡볶이'], null], ['subway', '써브웨이', ['써브웨이', '서브웨이'], null]
  ]}
].map(group => ({name: group.name, brands: group.brands.map(([id, label, aliases, icon]) => ({id, label, aliases, icon}))}));
const BRAND_BY_ID = Object.fromEntries(BRAND_GROUPS.flatMap(group => group.brands).map(brand => [brand.id, brand]));
const NORMALIZED_BRAND_ALIASES = new WeakMap();
const SEARCH_BRAND_ALIAS_GROUPS = [
  ['BBQ', '비비큐', 'BBQ치킨', '비비큐치킨']
];

const CATEGORY_PREFERRED = ['한식', '치킨', '피자', '중식', '분식/도시락', '분식', '족발/보쌈', '회/해산물', '국밥/찜/탕/찌개/조림', '면요리', '고기/구이', '돈까스/일식', '카페/디저트', '햄버거', '야식/주점', '마라탕/양꼬치', '샐러드/건강식', '도시락/죽', '반찬', '베이커리/떡', '아시안', '패스트푸드', '퓨전', '기타'];
const CATEGORY_ICON_SPRITE = 'assets/ui/category-icons-color.svg?v=category-first-paint-1';
const CATEGORY_ICON_RULES = [
  [/^전체$/, 'all'], [/마라|양꼬치/, 'mala'], [/치킨|닭/, 'chicken'], [/피자/, 'pizza'],
  [/중식|짜장|짬뽕/, 'chinese'], [/분식.*도시락|도시락.*분식/, 'lunchbox'], [/분식|떡볶이/, 'snack'],
  [/족발|보쌈/, 'pork'], [/회|해산물|초밥|선어|수산/, 'seafood'], [/국밥|찜|탕|찌개|조림/, 'stew'],
  [/면|국수|냉면|우동|라멘/, 'noodles'], [/고기|구이|삼겹|갈비/, 'grill'], [/돈가스|돈까스|일식/, 'japanese'],
  [/카페|디저트|빙수|아이스크림|커피/, 'dessert'], [/야식|주점|술집/, 'night'],
  [/햄버거|버거|샌드위치|토스트|핫도그/, 'burger'], [/반찬/, 'banchan'], [/베이커리|빵|떡/, 'bakery'],
  [/한식/, 'korean']
];
const HERO_BANNERS = Array.from({length: 17}, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  const optimized = index === 0 ? 'images/01.webp' : `images/${number}.png`;
  return {desktop: optimized, mobile: optimized, fallback: `images/${number}.png`, alt: `${REGION_MAP_NAME} 배너 ${index + 1}`};
});
const PROMOS = [
  {kind: 'rider', title: '배송기사님 상시모집', desc: `${REGION_SHORT_NAME} 지역 베테랑 기사님을 기다립니다.`},
  {kind: 'store', title: '배달대행 가맹점 모집', desc: '가게 사장님을 위한 주문·홍보·배달 연결'},
  {kind: 'join', title: '먹깨비·땡겨요·온동네 가입 안내', desc: '저수수료 주문경로를 한 번에 연결하세요.'},
  {kind: 'new', title: '신규 오픈 가게 광고', desc: `새로 문을 연 ${REGION_SHORT_NAME} 가게를 빠르게 알립니다.`},
  {kind: 'notice', title: '소상공인협회 알림', desc: `${REGION_SHORT_NAME} 소상공인에게 필요한 소식을 전합니다.`}
];
const YEOSU_LIFE_CATEGORIES = ['전체', '혜택', '행사', '모집', '교통', '뉴스'];
// expiresAt is the exclusive end of display in Korea, not a promise of remaining stock.
const YEOSU_LIFE_NEWS = [
  {
    id: 'folk-saturday-202701', category: '행사', icon: '🐑', period: '1월 11일부터 전화 예약', expiresAt: '2027-01-30T14:00:00+09:00',
    title: '여수민속전시관 무료 토요 체험',
    summary: '1월 23일에는 미니 양을, 30일에는 복조리를 만듭니다. 두 체험 모두 토요일 오후 2시에 시작합니다.',
    detail: '여수민속전시관(율촌면 서부로 1442)에서 진행합니다. 1월 11일부터 061-683-2231로 선착순 예약을 받습니다.',
    warning: '접수 시작 시각과 남은 자리는 전화로 확인하세요. 1월 휴관일은 1·3·4·10·11·17·18·25일입니다.',
    source: '여수시 문화유산과', verified: '2026.12.28 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notice?idx=586555&mode=view', featured: true
  },
  {
    id: 'library-instructors-202701', category: '모집', icon: '🤖', period: '12월 28일 9시~1월 4일 18시', expiresAt: '2027-01-04T18:00:00+09:00',
    title: '이순신도서관 겨울방학 강사 5명 모집',
    summary: 'AI 코딩·로봇·드론 등 5개 강좌를 맡을 강사를 모집합니다. 강사 수당은 1회 12만 원입니다.',
    detail: '관련 전공·자격과 지도 경력 요건은 첨부 공고문을 확인하세요. 이순신도서관 4층 사무실(웅천6길 51)에 방문하거나 서명한 서류를 스캔해 aass2918@korea.kr로 보내세요.',
    warning: '1월 4일 오후 6시 도착분까지 받습니다. 주말 방문은 불가하며 우편 접수는 본문과 첨부 안내가 달라 도서관에 먼저 확인하세요. 061-659-2859',
    source: '여수시 도서관운영과', verified: '2026.12.25 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notify/new_notify?idx=81877&mode=view', featured: true
  },
  {
    id: 'jangcheok-sunset-202612', category: '행사', icon: '🌇', period: '12월 31일 15~19시', expiresAt: '2026-12-31T19:00:00+09:00',
    title: '소라면 장척마을 해넘이',
    summary: '장척마을 해넘이길에서 올해 마지막 노을을 감상하세요.',
    detail: '여수시가 안내한 일몰 시각은 오후 5시 28분입니다. 행사는 오후 3시부터 7시까지 해넘이길 일원에서 열립니다.',
    warning: '날씨에 따라 관람 여건이 달라질 수 있습니다. 문화예술과 061-659-4744.',
    source: '여수시 문화예술과', verified: '2026.12.24 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notice?idx=586430&mode=view', featured: true
  },
  {
    id: 'dongbaek-senior-202701', category: '뉴스', icon: '🏡', period: '1월 4일부터 등록 예정', expiresAt: '2027-01-05T00:00:00+09:00',
    title: '관문동 동백노인복지관 회원 등록 안내',
    summary: '여수시는 1월 4일부터 동백노인복지관에서 회원 등록을 받고 자율이용시설을 열 예정입니다.',
    detail: '복지관은 관문동 855번지에 있습니다. 평생학습·건강·여가 프로그램과 경로식당은 순차적으로 운영할 계획입니다.',
    warning: '등록 대상과 준비물, 이용 시간과 비용은 방문 전에 복지관에 확인하세요.',
    source: '여수시 거북선여수', verified: '2026.12.25 확인',
    url: 'https://news.yeosu.go.kr/news/articleView.html?idxno=42331', featured: true
  },
  {
    id: 'yulchon-golf-202701', category: '혜택', icon: '⛳', period: '1월 1일 하루', expiresAt: '2027-01-02T00:00:00+09:00',
    title: '율촌장도파크골프장 무료 개방',
    summary: '율촌면 여동리 390에 있는 파크골프장을 새해 첫날 무료로 개방합니다.',
    detail: '무료 개방일은 2027년 1월 1일 금요일입니다.',
    warning: '운영 시간과 예약 여부는 방문 전 망마관리팀 061-659-4672로 확인하세요.',
    source: '여수시 체육지원과', verified: '2026.12.24 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notice?idx=586435&mode=view', featured: true
  },
  {
    id: 'neighborhood-sunrise-202701', category: '행사', icon: '🌄', period: '1월 1일 6~9시', expiresAt: '2027-01-01T09:00:00+09:00',
    title: '무술목·오동도 등 20곳 새해 해돋이',
    summary: '새해 첫 일출은 오전 7시 36분입니다. 가까운 행사장을 찾아보세요.',
    detail: '돌산 무술목 해수욕장, 오동도 입구 광장, 만성리 검은모래 해변, 이순신공원 야외무대 등에서 열립니다. 전체 20곳은 원문 첨부 이미지에서 확인하세요.',
    warning: '떡국 나눔 등 프로그램은 장소별로 다를 수 있습니다. 문화예술과 061-659-4744.',
    source: '여수시 문화예술과', verified: '2026.12.24 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notice?idx=586430&mode=view', featured: true
  },
  {
    id: 'pocha-11-202701', category: '모집', icon: '🍲', period: '1월 5일 9~18시', expiresAt: '2027-01-05T18:00:00+09:00',
    title: '여수밤바다 낭만포차 운영자 18명 모집',
    summary: '1월 5일 하루만 웅천임시청사 1층 회의실에서 본인이 접수합니다. 정오부터 오후 1시까지는 쉽니다.',
    detail: '12월 22일 기준 여수에 6개월 이상 주민등록을 두고 계속 거주한 분이 대상입니다. 신분증과 신청 서류를 갖고 웅천11길 7로 방문하세요.',
    warning: '공고일에 본인·배우자 명의 사업자등록이 있거나 접수일에 국세·지방세 체납이 있으면 제외됩니다. 가족 중복 신청 제한과 운영자 부담 비용은 공고문을 확인하세요. 문의 061-659-4553.',
    source: '여수시 도시재생과', verified: '2026.12.24 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notice?idx=586434&mode=view'
  },
  {
    id: 'yeondo-ferry-202701', category: '교통', icon: '⛴️', period: '1월 1일 운항 시작 예정', expiresAt: '2027-01-08T00:00:00+09:00',
    title: '여수~연도 항로에 명가카페리호 투입 예정',
    summary: '새 여객선은 승객 150명과 차량 20대를 실을 수 있습니다.',
    detail: '여수시는 2027년 1월 1일부터 명가카페리호가 여수와 연도를 오갈 예정이라고 밝혔습니다.',
    warning: '출항 시각과 운임, 차량 선적 가능 여부는 출발 전에 선사에 확인하세요.',
    source: '여수시 거북선여수', verified: '2026.12.24 확인',
    url: 'https://news.yeosu.go.kr/news/articleView.html?idxno=42311'
  },
  {
    id: 'winter-library-202701', category: '모집', icon: '📚', period: '12월 29~31일 선착순 접수', expiresAt: '2027-01-01T00:00:00+09:00',
    title: '작은도서관 5곳 겨울방학 독서 강좌',
    summary: '초등학생과 성인을 위한 12개 강좌가 1~2월에 열립니다. 강좌마다 10명씩 모집합니다.',
    detail: '여문늘벗·꿈을키우는·화양열린·청솔글누리·국동 작은도서관에서 진행합니다. 여수시립도서관 누리집의 문화프로그램에서 신청하거나 해당 도서관에 전화 또는 방문하세요.',
    warning: '일부 강좌는 교재비나 재료비가 1만 2천~4만 원입니다. 강좌별 대상과 접수 마감 시각, 남은 자리는 해당 도서관에 확인하세요.',
    source: '여수시 도서관운영과', verified: '2026.12.23 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notice?idx=586248&mode=view'
  },
  {
    id: 'water-meter-202612', category: '뉴스', icon: '🚰', period: '겨울철 동파 예방', expiresAt: '2027-03-01T00:00:00+09:00',
    title: '수도계량기 동파·누수 신고 전화',
    summary: '여수시 상수도과 주간 061-659-4915, 야간 061-659-4944로 신고하세요.',
    detail: '계량기 보호통 안은 헌 옷 등으로 채우고 뚜껑 틈은 테이프로 막으세요. 오래 집을 비우거나 기온이 영하 5도 이하로 내려가면 수돗물을 조금씩 흘려보내세요.',
    warning: '얼어붙은 수도관에 바로 뜨거운 물을 부으면 계량기 유리가 깨질 수 있습니다. 미지근한 물부터 사용하세요.',
    source: '여수시 상수도과', verified: '2026.12.23 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notice?idx=586247&mode=view'
  },
  {
    id: 'wheelchair-202612', category: '혜택', icon: '♿', period: '연중 · 방문 전 전화', expiresAt: '2027-02-01T00:00:00+09:00',
    title: '여수시 휠체어 무료 대여',
    summary: '65세 이상 어르신과 장애인이 우선이며, 여유가 있으면 다른 여수시민도 빌릴 수 있습니다.',
    detail: '대여 기간은 1개월이며 한 번 연장하면 최대 2개월까지 이용할 수 있습니다. 본인 신분증을 지참해 동부도시보건지소 재활센터(동문로 99)를 방문하세요.',
    warning: '방문 전 061-659-4379로 대여 가능 여부를 꼭 확인하세요.',
    source: '여수시 보건사업과', verified: '2026.12.22 확인',
    url: 'https://news.yeosu.go.kr/news/articleView.html?idxno=42273', featured: true
  },
  {
    id: 'chak-dec26', category: '혜택', icon: '💳', period: '12월 · 한도 확인', expiresAt: '2027-01-01T00:00:00+09:00',
    title: '섬섬여수페이 12월 할인 확인',
    summary: '충전 10%, 가맹점에서 5천 원 이상 결제 시 10% 할인 행사입니다.',
    detail: '12월 2일 시작한 특별판매의 월 구매 한도는 50만 원, 보유 한도는 70만 원입니다. 카드·QR 결제 할인은 1인 최대 5만 원입니다. 실제 할인액은 영수증 대신 CHAK 이용 내역에서 확인하세요.',
    warning: '할인 예산은 소진될 수 있습니다. 현재 충전 할인율과 판매 여부는 CHAK 앱에서 반드시 확인하세요.',
    source: '여수시 경제일자리과', verified: '2026.12.17 확인',
    url: 'https://news.yeosu.go.kr/news/articleView.html?idxno=42066', featured: true, guide: 'chak'
  },
  {
    id: 'water-jobs-202701', category: '모집', icon: '💧', period: '1월 11~13일 18시까지', expiresAt: '2027-01-13T18:00:00+09:00',
    title: '여수시 정수장 시설관리원 3명 모집',
    summary: '2~9월 근무할 기간제 직원으로 둔덕·학용 2명(하루 8시간, 일급 94,080원), 개도 1명(4시간, 일급 47,040원)을 모집합니다.',
    detail: '접수일까지 여수시에 주민등록을 둔 만 18세 이상이 대상입니다. 개도 근무는 화정면 개도리 주민만 지원할 수 있습니다. 남성은 병역을 마쳤거나 면제받아야 합니다.',
    warning: '신월로 648 임시별관 상수도과에 방문(9~18시, 12~13시 제외)하거나 등기로 보내세요. 1월 13일 18시 도착분까지 인정합니다. 서류·자격 문의 061-659-4936',
    source: '여수시 상수도과', verified: '2026.12.28 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notify?idx=81911&mode=view', featured: true
  },
  {
    id: 'child-morning-202701', category: '뉴스', icon: '🏥', period: '2027년 1월 4일부터', expiresAt: '2027-02-01T00:00:00+09:00',
    title: '여수문화병원, 1월 4일부터 평일 아침 7시 소아 진료',
    summary: '새벽별어린이병원에서 경증 소아 환자를 진료합니다. 주말과 공휴일은 제외됩니다.',
    detail: '여수문화병원 소아청소년과는 대치3길 26(061-650-5000)에 있습니다. 협력 약국은 소화온누리약국(대치3길 24, 061-655-0900)입니다.',
    warning: '방문 전 병원에 접수 가능 여부를 확인하세요. 운영 문의는 여수시 보건행정과(061-659-4236)로 하세요.',
    source: '여수시 보건행정과', verified: '2026.12.18 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notice?idx=586135&mode=view', featured: true
  },
  {
    id: 'yeosuen-dec26', category: '혜택', icon: '🎟️', period: '12월 31일까지', expiresAt: '2027-01-01T00:00:00+09:00',
    title: '여수엔 음식점 20% 할인 쿠폰',
    summary: '여수엔 회원은 앱에서 음식점·관광지 등 7개 분야 쿠폰을 확인하세요.',
    detail: '여수엔에서 예약하거나 결제할 때 쿠폰을 적용하세요. 관광지는 30%, 특산품은 10%, 숙소는 최대 3만 원까지 할인하며 공영주차장 무료 이용권도 있습니다.',
    warning: '앱에서 사용 가능한 가맹점과 쿠폰별 한도, 남은 수량을 확인하세요.',
    source: '여수시 관광과', verified: '2026.12.17 확인',
    url: 'https://news.yeosu.go.kr/news/articleView.html?idxno=42078', featured: true
  },
  {
    id: 'export-meet-202701', category: '모집', icon: '🌏', period: '2027년 1월 7일 18시까지', expiresAt: '2027-01-07T18:00:00+09:00',
    title: '여수 수출상담회 참가기업 모집',
    summary: '여수에 본사나 공장이 있는 기업 30곳 안팎을 모집합니다. 단순 유통업체는 제외됩니다.',
    detail: '2027년 4월 20~21일 여수 엑스포컨벤션센터에서 해외 바이어와 상담합니다. 기본 부스와 통역 등을 지원하며 전시품 운송비와 숙식비 등은 기업이 부담합니다.',
    warning: '공고에서 품목과 필수 서류를 확인한 뒤 skak8908@korea.kr로 신청하세요. 문의 061-659-3471.',
    source: '여수시 경제일자리과', verified: '2026.12.22 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notify/new_notify?idx=81835&mode=view'
  },
  {
    id: 'village-202701', category: '모집', icon: '🏘️', period: '2027년 1월 13일 18시까지', expiresAt: '2027-01-13T18:00:00+09:00',
    title: '마을 돌봄·공동체 활동 지원 공모',
    summary: '주민 모임이나 단체는 5명 이상, 열매 단계는 10명 이상이어야 합니다.',
    detail: '여수시사회적경제마을통합지원센터(학동2길 7)의 사전 검토를 거쳐 방문·우편·이메일로 제출하세요. 거주지와 단계별 요건은 공고를 확인하세요.',
    warning: '평일 9~18시에 접수합니다. 우편과 이메일도 마감 시각까지 도착해야 합니다. 문의 061-651-9589.',
    source: '여수시', verified: '2026.12.22 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notify/new_notify?idx=81845&mode=view'
  },
  {
    id: 'water-panel-202701', category: '모집', icon: '💧', period: '2027년 1월 6일 18시까지', expiresAt: '2027-01-06T18:00:00+09:00',
    title: '여수시 수돗물평가위원 후보자 모집',
    summary: '수질 검사와 수도시설 운영에 의견을 낼 위원을 4명 이내로 모집합니다.',
    detail: '2026년 12월 18일 기준 주민등록상 주소가 여수시인 시민은 신청서와 이력서를 여수시 상수도과에 방문·우편·팩스·이메일로 제출할 수 있습니다.',
    warning: '우편은 마감 시각까지 소인이 찍혀야 합니다. 신청 양식과 중복 위촉 제한은 공고에서 확인하세요. 문의 061-659-4926.',
    source: '여수시 상수도과', verified: '2026.12.19 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notify?idx=81811&mode=view'
  },
  {
    id: 'sunrise-2027', category: '행사', icon: '🌅', period: '12월 31일 밤~1월 1일 아침', expiresAt: '2027-01-01T08:00:00+09:00',
    title: '향일암 일출제, 새해 첫 해돋이 함께 봐요',
    summary: '밤 11시 일출공원에서 시작해 자정에는 타종과 불꽃쇼가 이어집니다.',
    detail: '12월 31일 밤 11시 40분부터 소원 촛불과 새해 카운트다운을 진행합니다. 1월 1일 오전 7~8시에는 일출공원에서 공연과 해돋이, 떡 나눔이 예정돼 있습니다.',
    warning: '출발 전 여수시 공지에서 행사 변경과 교통 안내를 확인하세요.',
    source: '여수시 문화예술과', verified: '2026.12.17 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notice?idx=586036&mode=view', featured: true
  },
  {
    id: 'youth-bus-202612', category: '교통', icon: '🚌', period: '2026년 12월부터', expiresAt: '2027-02-01T00:00:00+09:00',
    title: '청소년 100원 버스, K-패스로 20원 환급',
    summary: '만 13~18세는 한 달에 대중교통을 15회 이상 이용하면 20%를 돌려받습니다.',
    detail: '대상 카드를 발급받고 모두의카드 앱에서 회원가입과 본인 인증, 카드 등록을 마치세요. 여수 100원 버스와 환급을 함께 적용하면 한 번에 80원을 부담합니다.',
    warning: '모든 교통카드에 자동 적용되지는 않습니다. 대상 카드와 등록 방법을 확인하세요.',
    source: '여수시 교통과', verified: '2026.12.17 확인',
    url: 'https://news.yeosu.go.kr/news/articleView.html?idxno=42178', featured: true
  },
  {
    id: 'parking-ungcheon', category: '교통', icon: '🅿️', period: '2027년 1월 개방 예정', expiresAt: '2027-01-01T00:00:00+09:00',
    title: '웅천동 모전마을 공영주차장 개방 예고',
    summary: '차량 62대를 세울 수 있는 지상 2층 주차장입니다.',
    detail: '여수시는 12월 28일 준공식을 열고 2027년 1월부터 시민에게 개방할 예정입니다.',
    warning: '준공식 당일에는 개방을 보장하지 않습니다. 실제 이용 시작일은 별도로 확인하세요.',
    source: '여수시 주차차량과', verified: '2026.12.17 확인',
    url: 'https://news.yeosu.go.kr/news/articleView.html?idxno=42247'
  },
  {
    id: 'paper-carton-2027', category: '뉴스', icon: '♻️', period: '2027년 1월 1일부터', expiresAt: '2027-02-01T00:00:00+09:00',
    title: '새해부터 공동주택 종이팩 별도 분리배출',
    summary: '여수시는 아파트 등 공동주택의 종이팩 별도 배출을 안내했습니다.',
    detail: '2027년 1월 1일부터 종이팩을 따로 배출합니다. 단지 내 수거함 위치를 미리 확인해 두세요.',
    warning: '배출 방법은 시청 안내문의 포스터를 확인하세요. 문의는 자원순환과 061-659-3834입니다.',
    source: '여수시 자원순환과', verified: '2026.12.17 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notice?idx=586005&mode=view', featured: true
  },
  {
    id: 'yeosu-recruit-board', category: '모집', icon: '📣', period: '수시 갱신',
    title: '여수시 모집·공고 한곳에서 확인',
    summary: '시민 참여, 지원사업, 채용과 각종 접수 공고를 여수시 원문에서 확인합니다.',
    detail: '모집 공고는 접수기간이 짧거나 조기 마감될 수 있어 공식 게시일과 마감일을 먼저 확인하는 것이 좋습니다.',
    warning: '여수맛지도는 핵심 내용을 요약하며 신청은 반드시 여수시 공식 원문을 기준으로 진행하세요.',
    source: '여수시청 고시공고', verified: '2026.12.17 확인',
    url: 'https://www.yeosu.go.kr/www/govt/news/notify/new_notify'
  },
  {
    id: 'yeosu-official-news', category: '뉴스', icon: '📰', period: '공식 사이트',
    title: '여수시 인터넷신문 거북선여수',
    summary: '여수시 정책, 시민 혜택과 지역 현장 소식을 공식 인터넷신문에서 확인하세요.',
    detail: '여수맛지도에서는 시민 생활과 관련이 큰 제목과 짧은 요약만 보여주고, 전체 내용은 원문으로 연결하는 방식입니다.',
    warning: '기사 전체 내용과 변경 사항은 여수시청 원문을 기준으로 확인하세요.',
    source: '여수시청 거북선여수', verified: '2026.12.17 확인',
    url: 'https://news.yeosu.go.kr/'
  }
];
function activeYeosuLifeNews(now = Date.now()) {
  return YEOSU_LIFE_NEWS.filter(item => !item.expiresAt || Date.parse(item.expiresAt) > now);
}
const CHAK_ANDROID_URL = 'https://play.google.com/store/apps/details?id=com.komscochak.m2.client';
const CHAK_IOS_URL = 'https://apps.apple.com/kr/app/%EC%A7%80%EC%97%AD%EC%83%81%ED%92%88%EA%B6%8C-chak/id6449449658';
const CHAK_YEOSU_GUIDE_URL = 'https://news.yeosu.go.kr/news/articleView.html?idxno=34946';
const EGEN_HOLIDAY_MEDICAL_URL = 'https://www.e-gen.or.kr/egen/holiday_medical.do';
const YEOSU_GAGE_URL = 'https://play.google.com/store/apps/details?id=com.yeosugage.app';
const USED_MARKET_LINKS = [
  { name: '당근', description: '우리 동네 중고거래와 나눔', url: 'https://www.daangn.com/' },
  { name: '번개장터', description: '전국 중고상품 검색과 안전결제', url: 'https://m.bunjang.co.kr/' },
  { name: '네이버 중고나라', description: '네이버 카페 중고거래 게시판', url: 'https://cafe.naver.com/joonggonara' }
];
const LOCAL_INFO_LINKS = [
  { name: '주변 공중화장실', description: '현재 위치 주변 화장실을 지도에서 검색', url: 'https://map.naver.com/p/search/%EA%B3%B5%EC%A4%91%ED%99%94%EC%9E%A5%EC%8B%A4' },
  { name: '여수까치정보', description: '부동산·구인·중고차·생활정보', url: 'https://www.iyosu.com/' },
  { name: '여수교차로', description: '여수 지역 생활정보와 일자리', url: 'https://www.yeosuro.com/' },
  { name: '벼룩시장', description: '전국 생활정보와 일자리 검색', url: 'https://www.findall.co.kr/' },
  { name: '여수시청', description: '공지·행사·채용 등 공식 시정소식', url: 'https://www.yeosu.go.kr/www/' },
  { name: '여수MBC', description: '여수·순천·광양 지역 뉴스', url: 'https://ysmbc.co.kr/' }
];
const CAR_INSURANCE_CONTACTS = [
  { name: '삼성화재', phone: '1588-5114' },
  { name: '현대해상', phone: '1588-5656' },
  { name: 'DB손해보험', phone: '1588-0100' },
  { name: 'KB손해보험', phone: '1544-0114' },
  { name: '메리츠화재', phone: '1566-7711' },
  { name: '한화손해보험', phone: '1566-8000' },
  { name: '롯데손해보험', phone: '1588-3344' },
  { name: '흥국화재', phone: '1688-1688' },
  { name: 'AXA손해보험', phone: '1566-1566' },
  { name: '캐롯손해보험', phone: '1566-0300' },
  { name: '하나손해보험', phone: '1566-3000' }
];
const PROMO_CAROUSEL_DETAILS = {
  rider: {
    title: '맛지도 배달대행 배송기사님 상시모집',
    externalUrl: '/delivery/',
    ariaLabel: '맛지도 배달대행 배송기사 모집 안내 보기'
  },
  store: {
    title: '맛지도 배달대행 가맹 문의',
    externalUrl: '/delivery/',
    ariaLabel: '맛지도 배달대행 가맹 및 홍보 안내 보기'
  },
  join: {
    phone: '010-4797-7803'
  },
  notice: ACTIVE_REGION.code === 'yeosu' ? {
    externalUrl: SMALL_BUSINESS_ASSOCIATION_URL,
    ariaLabel: '소상공인협회 공지 노션에서 자세히 보기',
    showCta: false
  } : null
};

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const readLocalJson = (key, fallback = []) => { try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch { return fallback; } };
const writeLocalJson = (key, value) => localStorage.setItem(key, JSON.stringify(value));
function favoriteIds() { return readLocalJson(FAVORITE_KEY, []).map(String); }
function isFavorite(id) { return favoriteIds().includes(String(id)); }
function toggleFavorite(id) {
  const value = String(id), current = favoriteIds();
  const next = current.includes(value) ? current.filter(item => item !== value) : [value, ...current].slice(0, 100);
  writeLocalJson(FAVORITE_KEY, next);
  document.querySelectorAll(`[data-favorite-store="${CSS.escape(value)}"]`).forEach(button => {
    const active = next.includes(value);
    button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
    const label = button.querySelector('[data-favorite-label]'); if (label) label.textContent = active ? '찜 해제' : '찜하기';
  });
  return next.includes(value);
}
function addRecentStore(store) {
  const current = readLocalJson(RECENT_KEY, []);
  writeLocalJson(RECENT_KEY, [{storeId: String(store.id), storeName: store.name, visitedAt: new Date().toISOString()}, ...current.filter(item => String(item.storeId) !== String(store.id))].slice(0, 50));
}
function visitorKey() {
  let key = localStorage.getItem(VISITOR_KEY);
  if (!key) { key = globalThis.crypto?.randomUUID?.() || `visitor-${Date.now()}-${Math.random().toString(36).slice(2)}`; localStorage.setItem(VISITOR_KEY, key); }
  return key;
}
function analyticsRandomId(prefix) {
  return globalThis.crypto?.randomUUID?.() || `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
function analyticsVisitorId() {
  try { return visitorKey(); }
  catch {
    if (!analyticsFallbackVisitorId) analyticsFallbackVisitorId = analyticsRandomId('visitor');
    return analyticsFallbackVisitorId;
  }
}
function analyticsSessionId() {
  try {
    let value = sessionStorage.getItem(ANALYTICS_SESSION_KEY);
    if (!value) { value = analyticsRandomId('session'); sessionStorage.setItem(ANALYTICS_SESSION_KEY, value); }
    return value;
  } catch {
    if (!analyticsFallbackSessionId) analyticsFallbackSessionId = analyticsRandomId('session');
    return analyticsFallbackSessionId;
  }
}
function analyticsOwnerExcluded() {
  if (typeof navigator !== 'undefined' && navigator.webdriver === true) return true;
  try { return localStorage.getItem(ANALYTICS_OWNER_EXCLUSION_KEY) === '1'; }
  catch { return false; }
}
function applyAnalyticsOwnerMode() {
  const params = new URLSearchParams(location.search);
  const mode = String(params.get(ANALYTICS_OWNER_MODE_PARAM) || '').trim().toLowerCase();
  if (mode !== 'exclude' && mode !== 'include') return;
  try {
    if (mode === 'exclude') {
      localStorage.setItem(ANALYTICS_OWNER_EXCLUSION_KEY, '1');
      localStorage.removeItem(ANALYTICS_QUEUE_KEY);
    }
    else localStorage.removeItem(ANALYTICS_OWNER_EXCLUSION_KEY);
  } catch {}
  params.delete(ANALYTICS_OWNER_MODE_PARAM);
  const query = params.toString();
  const cleanUrl = `${location.pathname}${query ? `?${query}` : ''}${location.hash}`;
  try { history.replaceState(history.state, '', cleanUrl); } catch {}
}
function analyticsEntryContext() {
  if (analyticsInitialEntry) return analyticsInitialEntry;
  const params = new URLSearchParams(location.search);
  const explicit = String(params.get('source') || params.get('utm_source') || '').trim().toLowerCase();
  const storeId = String(params.get('hero') || params.get('store') || '').trim();
  let entrySource = 'direct';
  const shared = /^\/s(?:\/index\.html|\/)?$/.test(location.pathname);
  const m = params.has('m'), q = params.has('q');
  const tag = String(params.get('utm_medium') || '').trim().toLowerCase();
  const sms = ['delivery_sms','driver_sms','sms','lms','mms'].includes(explicit)
    || ['sms','mms','lms'].includes(tag);
  const qr = ['qr','flyer_qr','store_qr','store_qr_legacy'].includes(explicit) || tag === 'qr';
  const medium = (m || sms) === (q || qr) ? '' : (m || sms) ? 'sms' : 'qr';
  // Store a category only. Do not persist the referring URL, path or keywords.
  function knownSource(value, campaign) {
    const host = value.toLowerCase().replace(/\.$/, '');
    const match = (...roots) => roots.some(root => host === root || host.endsWith('.' + root));
    if (campaign && ['blog_naver','blog_tistory','blog_wordpress','blog_blogger','ai_kakao','ai_kt','ai_skt'].includes(host)) return host;
    if (match('blog.naver.com')) return 'blog_naver';
    if (match('tistory.com')) return 'blog_tistory';
    if (match('blogspot.com','blogger.com')) return 'blog_blogger';
    if (match('wordpress.com')) return 'blog_wordpress';
    if (match('ai4all.kakao.com')) return 'ai_kakao';
    if (match('all.adot.ai')) return 'ai_skt';
    if (match('eeumcube.daum.net')) return 'ai_kt';
    if (campaign && ['chatgpt','openai','gemini','perplexity','claude','copilot','grok'].includes(host))
      return 'ai_' + (host === 'openai' ? 'chatgpt' : host);
    if (campaign && ['google','naver','daum','bing'].includes(host)) return 'search_' + host;
    if (match('com.samsung.android.messaging','com.google.android.apps.messaging','com.android.mms')) return 'map_sms';
    if (match('chatgpt.com', 'chat.openai.com', 'com.openai.chatgpt')) return 'ai_chatgpt';
    if (match('gemini.google.com', 'bard.google.com', 'com.google.android.apps.bard')) return 'ai_gemini';
    if (match('perplexity.ai')) return 'ai_perplexity';
    if (match('claude.ai')) return 'ai_claude';
    if (match('copilot.microsoft.com')) return 'ai_copilot';
    if (match('grok.com')) return 'ai_grok';
    const exact = (...names) => names.includes(host);
    if (match('search.naver.com') || exact('com.nhn.android.search') || (campaign && exact('naver.com'))) return 'search_naver';
    if (exact('google.com','www.google.com','google.co.kr','www.google.co.kr','google.co.jp','www.google.co.jp','google.co.uk','www.google.co.uk','com.google.android.googlequicksearchbox')) return 'search_google';
    if (match('search.daum.net') || (campaign && exact('daum.net'))) return 'search_daum';
    if (exact('bing.com','www.bing.com','cn.bing.com')) return 'search_bing';
    if (match('duckduckgo.com', 'search.yahoo.com', 'search.yahoo.co.jp', 'zum.com')) return 'search_other';
    if (match('bit.ly','bitly.com')) return 'legacy-bitly';
    return '';
  }
  let ref = '';
  try {
    const url = new URL(document.referrer);
    if (['https:', 'http:', 'android-app:'].includes(url.protocol)) {
      if (url.origin === location.origin) {
        if (/^\/(menus|compare|guide|delivery|en\/guide)(\/|$)/.test(url.pathname)) ref = 'site_info';
      } else ref = knownSource(url.hostname, false) || 'external_web';
    }
  } catch {}
  const conflict = (m || sms) && (q || qr);
  if (conflict) entrySource = shared ? 'partner_link' : 'direct';
  else if (medium === 'sms') entrySource = shared ? 'partner_sms' : 'map_sms';
  else if (medium === 'qr') entrySource = shared ? 'partner_qr'
    : ['store_qr','store_qr_legacy'].includes(explicit) ? explicit : 'map_qr';
  else if (shared) entrySource = ref === 'map_sms' ? 'partner_sms' : 'partner_link';
  else if (explicit === 'bitly' || explicit === 'legacy-bitly') entrySource = 'legacy-bitly';
  else {
    const known = knownSource(explicit, true) || (ref === 'map_sms' ? ref : '');
    if (known) entrySource = known;
    else if (params.has('hero')) entrySource = 'store_link';
    else if (ref) entrySource = ref;
    else if (params.has('store')) entrySource = 'shared_link';
  }
  analyticsInitialEntry = Object.freeze({entrySource, storeId});
  return analyticsInitialEntry;
}
function analyticsRegionPart(value, depth) {
  const region = String(value || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  if (!region || !/^[가-힣0-9·\s-]+$/.test(region)) return '';
  if (depth === 1) return ANALYTICS_REGION_1_ALIASES.get(region) || '';
  if (depth === 2) return /(?:시|군|구)$/.test(region) ? region : '';
  return /(?:동|읍|면|리|가)$/.test(region) ? region : '';
}
function analyticsCoarseRegion(input = {}) {
  const text = [input.address, input.label, input.area].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  let region1 = analyticsRegionPart(input.region1, 1);
  let region2 = analyticsRegionPart(input.region2, 2);
  let region3 = analyticsRegionPart(input.region3, 3);
  if (!region1) {
    region1 = ANALYTICS_REGION_1_ALIASES.get(text.split(/\s+/)[0]) || '';
  }
  if (!region2) {
    const match = text.match(/([가-힣]+시(?:\s+[가-힣]+구)?|[가-힣]+군|[가-힣]+구)(?=\s|$)/);
    region2 = analyticsRegionPart(match?.[1], 2);
  }
  if (!region3) {
    const matches = [...text.matchAll(/([가-힣0-9]+(?:동|읍|면|리|가))(?=\s|$)/g)];
    region3 = analyticsRegionPart(matches.at(-1)?.[1], 3);
  }
  const area = analyticsRegionPart(input.area, 3);
  if (!region3 && area) region3 = area;
  if (region3 && !region2 && (text.includes(REGION_SHORT_NAME) || input.area === region3)) {
    region1 ||= '전라남도';
    region2 = REGION_CITY_NAME;
  }
  const rawSource = String(input.regionSource || '').trim();
  const allowedSources = new Set(['address_search', 'browser_geolocation', 'map_selection', 'saved_address']);
  const regionSource = allowedSources.has(rawSource)
    ? rawSource
    : input.type === 'current'
      ? 'browser_geolocation'
      : input.type === 'map'
        ? 'map_selection'
        : input.type === 'postcode'
          ? 'address_search'
          : 'saved_address';
  return {region1, region2, region3, regionSource};
}
function analyticsRegionContext() {
  const selected = readLocalJson(ADDRESS_KEY, null) || readLocalJson(SAVED_LOCATION_KEY, null) || {};
  return analyticsCoarseRegion(selected);
}
function analyticsStoreIdentity(value, fallbackName = '') {
  const requestedId = String(value || '').trim().toLowerCase();
  if (!/^[a-f0-9]{16}$/.test(requestedId)) return {storeId: '', storeName: ''};
  const campaignId = String(window.daedongResolveHeroCampaignStoreId?.(requestedId) || requestedId).toLowerCase();
  const store = stores.find(item => String(item.id) === campaignId || (item.mergedStoreIds || []).some(id => String(id) === requestedId));
  return {
    storeId: String(store?.id || campaignId),
    storeName: String(store?.name || fallbackName || '').slice(0, 120)
  };
}
let analyticsVisitEntry = null;
function analyticsVisitContext() {
  if (analyticsVisitEntry) return analyticsVisitEntry;
  const entry = analyticsEntryContext();
  const {entrySource, storeId} = entry;
  // A single internal navigation from a menu/comparison page is part of its visit.
  // Discard stale handoffs on every entry; never infer a source from past sessions.
  try {
    const key = 'daedongMenuNextV1';
    const pending = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    if (pending && entrySource === 'site_info') {
      const next = JSON.parse(pending);
      const age = Date.now() - next.time;
      const from = new URL(document.referrer);
      if (age >= 0 && age < 30000 && from.origin === location.origin &&
          /^\/(menus|compare)\//.test(from.pathname) && next.from === from.pathname &&
          next.to === location.pathname && next.store === storeId &&
          /^(?:ai_(?:chatgpt|gemini|perplexity|claude|copilot|grok|skt|kt|kakao)|blog_(?:naver|tistory|blogger|wordpress)|search_(?:google|naver|daum|bing|other)|direct|site_info|external_web|map_sms|map_qr|store_qr(?:_legacy)?|legacy-bitly|shared_link|store_link)$/.test(next.source)) {
        analyticsVisitEntry = Object.freeze({entrySource: next.source, storeId, continuation: true});
        return analyticsVisitEntry;
      }
    }
  } catch {}
  analyticsVisitEntry = entry;
  return entry;
}
function analyticsQueueRead() {
  try {
    const value = JSON.parse(localStorage.getItem(ANALYTICS_QUEUE_KEY) || '[]');
    return Array.isArray(value) ? value.filter(item => item?.eventId).slice(-100) : [];
  } catch { return []; }
}
function analyticsQueueWrite(queue) {
  try { localStorage.setItem(ANALYTICS_QUEUE_KEY, JSON.stringify(queue.slice(-100))); return true; }
  catch { return false; }
}
async function analyticsDeliver(payload) {
  const response = await fetch(ANALYTICS_ENDPOINT, {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: {'Content-Type': 'text/plain;charset=UTF-8'},
    mode: 'cors',
    credentials: 'omit',
    keepalive: true
  });
  if (!response.ok) throw new Error(`analytics-${response.status}`);
}
function flushAnalyticsQueue() {
  if (analyticsOwnerExcluded() || analyticsFlushPromise) return analyticsFlushPromise;
  analyticsFlushPromise = (async () => {
    for (;;) {
      const queue = analyticsQueueRead();
      const payload = queue[0];
      if (!payload) break;
      try { await analyticsDeliver(payload); }
      catch { break; }
      const remaining = analyticsQueueRead().filter(item => item.eventId !== payload.eventId);
      analyticsQueueWrite(remaining);
    }
  })().finally(() => { analyticsFlushPromise = null; });
  return analyticsFlushPromise;
}
function beaconPendingAnalyticsEvents() {
  if (analyticsOwnerExcluded()) return;
  for (const payload of analyticsQueueRead().slice(0, 10)) {
    try {
      navigator.sendBeacon?.(ANALYTICS_ENDPOINT, new Blob([JSON.stringify(payload)], {type: 'text/plain;charset=UTF-8'}));
    } catch {}
  }
}
function sendAnalyticsEvent(eventType, details = {}) {
  if (ACTIVE_REGION.code !== 'yeosu') return;
  if (analyticsOwnerExcluded()) return;
  const entry = analyticsVisitContext();
  if (eventType === 'visit' && entry.continuation) return;
  const region = analyticsRegionContext();
  const store = analyticsStoreIdentity(details.storeId || entry.storeId, details.storeName);
  const payload = {
    eventId: analyticsRandomId('event'),
    eventType,
    visitorId: analyticsVisitorId(),
    sessionId: analyticsSessionId(),
    entrySource: entry.entrySource,
    storeId: store.storeId,
    storeName: store.storeName,
    channel: String(details.channel || '').slice(0, 40),
    surface: String(details.surface || '').slice(0, 60),
    region1: region.region1,
    region2: region.region2,
    region3: region.region3,
    regionSource: region.regionSource,
    clientTime: new Date().toISOString()
  };
  const queue = analyticsQueueRead();
  queue.push(payload);
  if (analyticsQueueWrite(queue)) void flushAnalyticsQueue();
  else void analyticsDeliver(payload).catch(() => {});
}
function analyticsStoreForElement(element) {
  const id = String(
    element?.dataset?.phoneRouteStoreId ||
    element?.dataset?.storeId ||
    element?.closest?.('[data-store-id]')?.dataset?.storeId ||
    $('#modal')?.dataset?.activeStoreId ||
    ''
  );
  const store = stores.find(item => String(item.id) === id);
  return {storeId: id, storeName: store?.name || ''};
}
function analyticsChannelForElement(element) {
  const raw = String(
    element?.dataset?.routeKey ||
    element?.dataset?.communityOriginal ||
    element?.dataset?.detailOnly ||
    element?.dataset?.menuOrder ||
    element?.dataset?.menuExternalKey ||
    element?.dataset?.menuStickyOrder ||
    element?.dataset?.menuStickyExternal ||
    element?.dataset?.finalAppChannel ||
    (element?.hasAttribute?.('data-phone-route-store-id') || element?.hasAttribute?.('data-rc3-final-phone') ? 'phone' : '')
  );
  return raw === 'happy' ? 'happyorder' : raw === 'coupang-eats' ? 'coupang' : raw;
}
const analyticsRouteEvents = new WeakSet();
function trackAnalyticsRouteClick(event) {
  if (analyticsRouteEvents.has(event)) return;
  if (!(event.target instanceof Element)) return;
  const route = event.target.closest(
    'a[data-route-key],a[data-community-original],a[data-final-app-channel],a[data-detail-only],a[data-phone-route-store-id],a[data-rc3-final-phone],a[data-menu-order][href],a[data-menu-external-key][href],a[data-menu-sticky-order][href],a[data-menu-sticky-external][href]'
  );
  if (!route) return;
  const channel = analyticsChannelForElement(route);
  if (!channel) return;
  analyticsRouteEvents.add(event);
  const store = analyticsStoreForElement(route);
  const menuSurface = route.dataset.menuStickyOrder || route.dataset.menuStickyExternal ? 'menu_sticky'
    : route.dataset.menuOrder || route.dataset.menuExternalKey ? 'menu_sheet' : '';
  globalThis.daedongSearchPath?.order(store.storeId, channel);
  sendAnalyticsEvent(['naver', 'chak'].includes(channel) ? 'utility_click' : 'order_click', {
    ...store,
    channel,
    surface: menuSurface || (route.closest('#feeGuidePanel') ? 'order_guide' : 'store_detail')
  });
}
function selectedOrderSnapshot() {
  const candidates = [window.DaedongSelectedOrderApp, readLocalJson(SELECTED_EXTERNAL_KEY, null), readLocalJson(SELECTED_ORDER_COMPAT_KEY, null)];
  const selected = candidates.find(item => item && EXTERNAL_APP_KEYS.includes(item.key || item.appKey) && item.storeId && item.url);
  if (!selected) return null;
  const normalized = {...selected, key: selected.key || selected.appKey, appKey: selected.key || selected.appKey};
  window.DaedongSelectedOrderApp = normalized;
  return normalized;
}
function selectedExternalForStore(store) {
  const selected = selectedOrderSnapshot();
  if (!selected || String(selected.storeId) !== String(store.id) || Date.now() - Number(selected.selectedAt || 0) > 30 * 60 * 1000) return null;
  const route = routeFor(store, selected.key);
  const preservedUrl = safeHref(selected.url);
  if (!route || preservedUrl === '#') return null;
  return {...route, url: preservedUrl};
}
function rememberSelectedExternal(store, key) {
  const route = routeFor(store, key); if (!route) return null;
  const payload = {key, appKey:key, appName:APP_META[key]?.label || route.name, storeId:String(store.id), storeName:store.name, url:route.url, selectedAt:Date.now()};
  writeLocalJson(SELECTED_EXTERNAL_KEY, payload);
  writeLocalJson(SELECTED_ORDER_COMPAT_KEY, payload);
  window.DaedongSelectedOrderApp = payload;
  return payload;
}
function hydrateSelectedOrderApp() { const selected = selectedOrderSnapshot(); if (selected) window.DaedongSelectedOrderApp = selected; }

function isExplicitOutsideYeosuCurrent(item = {}) {
  if (String(item.type || '').trim() !== 'current') return false;
  const region2 = String(item.region2 || '').trim();
  if (ACTIVE_REGION.code !== 'yeosu') return Boolean(region2) && !region2.includes(REGION_SHORT_NAME);
  return Boolean(region2) && !/(?:여수|yeosu)/i.test(region2);
}
function normalizeOutsideYeosuCurrent(item) {
  if (!item || typeof item !== 'object' || !isExplicitOutsideYeosuCurrent(item)) return item;
  if (ACTIVE_REGION.code === 'yeosu') {
    return {
      ...item,
      label: '여수 외 지역 · 전체 가게 보기',
      address: '여수 외 지역 · 전체 가게 보기',
      area: '여수시 전체',
      coords: null,
      sortByDistance: false
    };
  }
  return {
    ...item,
    label: `${REGION_SHORT_NAME} 외 지역 · 전체 가게 보기`,
    address: `${REGION_SHORT_NAME} 외 지역 · 전체 가게 보기`,
    area: REGION_DEFAULT_AREA,
    coords: null,
    sortByDistance: false
  };
}
function loadSavedLocation() {
  try {
    const saved = normalizeOutsideYeosuCurrent(JSON.parse(localStorage.getItem(SAVED_LOCATION_KEY) || 'null'));
    if (!saved || typeof saved !== 'object') return null;
    const lat = Number(saved.coords?.lat), lng = Number(saved.coords?.lng);
    return {
      label: String(saved.label || saved.address || '').trim() || REGION_DEFAULT_AREA,
      area: String(saved.area || '').trim() || REGION_DEFAULT_AREA,
      address: String(saved.address || saved.label || '').trim(),
      detail: String(saved.detail || '').trim(),
      coords: Number.isFinite(lat) && Number.isFinite(lng) ? {lat, lng} : null,
      sortByDistance: Boolean(saved.sortByDistance && Number.isFinite(lat) && Number.isFinite(lng))
    };
  } catch { return null; }
}
const savedLocation = loadSavedLocation();
const LOCATION_CATEGORY_PRIORITY_OVERRIDES = {
  "피자": {
    "scope": "selected-neighborhoods",
    "neighborhoods": [
      "여서동",
      "문수동",
      "오림동"
    ],
    "orderedStoreIds": [
      "dc638b23f8cf3c5b",
      "a089d1d54720b48e",
      "abb76aa470e26f7a"
    ],
    "rotation": "time-cycle",
    "rotationIntervalMs": 60000,
    "labels": {
      "dc638b23f8cf3c5b": "도미노피자 문수점",
      "a089d1d54720b48e": "외계인피자 여수점",
      "abb76aa470e26f7a": "피자스쿨 여문점"
    }
  }
};
const state = {
  query: '', category: '전체', brandId: '', visibleCount: INITIAL_STORE_BATCH_SIZE,
  location: savedLocation?.area || localStorage.getItem(LOCATION_KEY) || REGION_DEFAULT_AREA,
  addressLabel: savedLocation?.label || localStorage.getItem(LOCATION_KEY) || REGION_DEFAULT_AREA,
  coords: savedLocation?.coords || null,
  sortByDistance: savedLocation?.sortByDistance || false
};
let allStores = [];
let stores = [];
let canonicalStores = [];
let searchableStores = [];
let coordinateStores = [];
let categories = [];
let heroCarousel = null;
let promoCarousel = null;
let detailCarousel = null;
let photoResolver = null;
const menuPhotoFallbackCache = new Map();
let addressDraft = null;
let yeosuNeighborhoods = [];
let neighborhoodByName = new Map();
let categoryPriorityOverrides = {...LOCATION_CATEGORY_PRIORITY_OVERRIDES};
let modalHistoryActive = false;
let ignoreNextPop = 0;
function suppressNextModalPop() {
  ignoreNextPop += 1;
}
window.daedongSuppressNextModalPop = suppressNextModalPop;
let resolveCatalogReady;
window.daedongCatalogReady = new Promise(resolve => { resolveCatalogReady = resolve; });
function finishCatalogReady(value) {
  resolveCatalogReady?.(value);
  resolveCatalogReady = null;
  if (!DAEDONG_ENTRY_STARTED_WITH_EXTERNAL_RETURN) {
    window.daedongReleaseFreshEntryTop?.();
  }
}
function hydrateDeferredHomeImages() {
  document.querySelectorAll('img[data-deferred-src]').forEach(image => {
    image.src = image.dataset.deferredSrc;
    delete image.dataset.deferredSrc;
  });
}

function mobilePhotoPath(path) {
  const value = String(path || '').trim();
  if (!value || /^(?:data:|https?:|\/?assets\/reviewed-menu-photos\/)/i.test(value)
      || /\.(?:webp|avif)(?:\?|$)/i.test(value)) return value;
  return value.replace(/\.(?:png|jpe?g|gif)(\?.*)?$/i, `${MOBILE_PHOTO_SUFFIX}$1`);
}

let deferredPhotoObserver = null;
function loadDeferredPhoto(image) {
  const source = image?.dataset?.photoSrc;
  if (!source) return;
  image.src = source;
  delete image.dataset.photoSrc;
  deferredPhotoObserver?.unobserve(image);
}
function observeDeferredPhotos(root = document) {
  const images = [...(root.querySelectorAll?.('img[data-photo-src]') || [])];
  if (!images.length) return;
  if (!('IntersectionObserver' in window)) {
    images.forEach(loadDeferredPhoto);
    return;
  }
  deferredPhotoObserver ||= new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) loadDeferredPhoto(entry.target);
    });
  }, {rootMargin: '420px 0px'});
  images.forEach(image => deferredPhotoObserver.observe(image));
}
function photoSourceAttributes(source, {deferred = false} = {}) {
  const safe = escapeHtml(mobilePhotoPath(source));
  return deferred ? `data-photo-src="${safe}"` : `src="${safe}"`;
}
window.setTimeout(() => {
  if (!resolveCatalogReady) return;
  console.warn('가게목록 준비 시간이 초과되어 나머지 화면을 먼저 엽니다.');
  finishCatalogReady([]);
}, 24000);

function normalize(value) { return String(value ?? '').trim().toLowerCase().replace(/[\s·&()\-_/.,]/g, ''); }
function canonicalDuplicateStoreName(value) {
  const withoutNeighborhoodSuffix = String(value || '').replace(/\s*\(([^()]*(?:동|읍|면|리|지구))\)\s*$/u, '');
  const normalizedName = normalize(withoutNeighborhoodSuffix);
  const cityMarker = normalize(typeof REGION_SHORT_NAME === 'string' ? REGION_SHORT_NAME : '여수');
  if (!cityMarker || !normalizedName.endsWith('점')) return normalizedName;
  const markerIndex = normalizedName.indexOf(cityMarker, 2);
  if (markerIndex < 2) return normalizedName;
  const branchName = normalizedName.slice(markerIndex + cityMarker.length);
  return branchName.endsWith('점') && branchName.length > 1
    ? `${normalizedName.slice(0, markerIndex)}${branchName}`
    : normalizedName;
}
function isYogiyoMenuPhotoPath(path) {
  return /\/assets\/yogiyo-menu\//i.test(String(path || ''));
}
function isKnownBlankDetailPhotoPath(path) {
  const clean = String(path || '').split(/[?#]/, 1)[0];
  return KNOWN_BLANK_DETAIL_PHOTO_IDS.has(clean.slice(clean.lastIndexOf('/') + 1).toLowerCase());
}
function isOfficialStorePlaceholderImage(path) {
  const clean = String(path || '').split(/[?#]/, 1)[0].replace(/\\/g, '/');
  return /(?:^|\/)assets\/logo\.png$/i.test(clean)
    || /(?:^|\/)assets\/app-icons\/daedong-app-icon(?:-maskable)?-(?:192|512)\.png$/i.test(clean);
}
function isQuarantinedCollectedPhoto(path) {
  const clean = String(path || '').split(/[?#]/, 1)[0].replace(/\\/g, '/');
  return /\/api\/media\/coupang-menu\/v1\/[a-f0-9]{64}\.jpg$/i.test(clean);
}
function photoCropAuditAttributes(path) {
  return isYogiyoMenuPhotoPath(path)
    ? ' crossorigin="anonymous" data-photo-crop-audit="yogiyo-menu"'
    : '';
}
const detailPhotoAuditAttributes = photoCropAuditAttributes;
function isYogiyoOnlyCollectorStore(store) {
  const keys = [...new Set((Array.isArray(store?.channelKeys) ? store.channelKeys : []).map(String).filter(Boolean))];
  return keys.length === 1 && keys[0] === 'yogiyo';
}
function duplicateStoreLocationKey(store) {
  // Display corrections must never change prior store identities or merge targets.
  if(store?.verifiedDistrict)return normalize(store.catalogNeighborhood || store.catalogArea || "");
  return normalize(store?.primaryNeighborhood || store?.neighborhoods?.[0] || store?.area || '');
}
function duplicateStoreRichness(store) {
  return (store?.managed ? 1000 : 0)
    + (store?.sharedManaged ? 500 : 0)
    + ((store?.channelKeys?.length || 0) * 20)
    + (Number.isFinite(store?.lat) && Number.isFinite(store?.lng) ? 100 : 0)
    + (store?.legacyImage ? 10 : 0);
}
function mergeDuplicateStore(primary, duplicate) {
  const routeMap = new Map((primary.routes || []).map(route => [route.key || route.name, route]));
  for (const route of duplicate.routes || []) {
    const key = route.key || route.name;
    if (!routeMap.has(key)) routeMap.set(key, route);
  }
  const primaryCategory = String(primary.cat || '').trim();
  const duplicateCategory = String(duplicate.cat || '').trim();
  const category = !primaryCategory || primaryCategory === '기타' ? duplicateCategory || primaryCategory : primaryCategory;
  const primaryCategories = (primary.categories || []).filter(value => value && value !== '기타');
  const mergedCategories = primaryCategories.length
    ? primaryCategories
    : [...new Set([...(primary.categories || []), ...(duplicate.categories || [])].filter(Boolean))];
  return Object.assign(primary, {
    address: primary.address || duplicate.address || '',
    phone: primary.phone || duplicate.phone || '',
    naverMap: primary.naverMap && primary.naverMap !== '#' ? primary.naverMap : duplicate.naverMap,
    legacyImage: primary.legacyImage || duplicate.legacyImage || '',
    legacyImages: uniquePaths([...(primary.legacyImages || []), ...(duplicate.legacyImages || [])]),
    routes: [...routeMap.values()],
    channelKeys: [...new Set([...(primary.channelKeys || []), ...(duplicate.channelKeys || [])])],
    categories: mergedCategories,
    cat: category || '기타',
    hasMenu: Boolean(primary.hasMenu || duplicate.hasMenu),
    searchAliases: [...new Set([...(primary.searchAliases || []), duplicate.name, ...(duplicate.searchAliases || [])].filter(Boolean))],
    mergedStoreIds: [...new Set([...(primary.mergedStoreIds || []), duplicate.id, ...(duplicate.mergedStoreIds || [])].map(String).filter(Boolean))]
  });
}
function mergeYogiyoCollectorDuplicates(list) {
  const groups = new Map();
  for (const store of Array.isArray(list) ? list : []) {
    const name = canonicalDuplicateStoreName(store?.name);
    const area = duplicateStoreLocationKey(store);
    if (!name || !area) continue;
    const key = `${name}:${area}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(store);
  }
  const hidden = new Set();
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const collectors = group.filter(isYogiyoOnlyCollectorStore);
    const established = group.filter(store => !isYogiyoOnlyCollectorStore(store));
    if (!collectors.length || !established.length) continue;
    const primary = established.sort((a, b) => duplicateStoreRichness(b) - duplicateStoreRichness(a))[0];
    for (const duplicate of collectors) {
      mergeDuplicateStore(primary, duplicate);
      hidden.add(duplicate);
    }
  }
  return list.filter(store => !hidden.has(store));
}
function canonicalSearchAliases(raw) {
  const explicit = Array.isArray(raw.searchAliases) ? raw.searchAliases : [];
  const identity = normalize([raw.name, raw.realBusinessName, raw.brandName].filter(Boolean).join(' '));
  const brandAliases = SEARCH_BRAND_ALIAS_GROUPS.flatMap(group => group.some(alias => identity.includes(normalize(alias))) ? group : []);
  return [...new Set([...explicit, ...brandAliases].map(value => String(value).trim()).filter(Boolean))];
}
function escapeHtml(value) { return String(value ?? '').replace(/[&<>'"]/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'}[char])); }
function categoryIconId(name) {
  const value = String(name || '');
  return CATEGORY_ICON_RULES.find(([pattern]) => pattern.test(value))?.[1] || 'other';
}
function categoryIcon(name, className = 'category-inline-icon') {
  return `<svg class="${className}" aria-hidden="true"><use href="${CATEGORY_ICON_SPRITE}#${categoryIconId(name)}"></use></svg>`;
}
function categoryButtonMarkup(name) {
  return `<button type="button" class="category glass-action ${state.category === name ? 'active' : ''}" data-cat="${escapeHtml(name)}">${categoryIcon(name, 'category-main-icon')}<span>${escapeHtml(name)}</span></button>`;
}
function safeHref(value) { let raw=String(value??'').trim();if(/^http:\/\/(?:www\.)?mukkebi\.com\//i.test(raw))raw=raw.replace(/^http:/i,'https:');if(!/^(?:https?:|tel:)/i.test(raw))return '#';try { const url = new URL(raw); return ['http:', 'https:', 'tel:'].includes(url.protocol) ? url.href : '#'; } catch { return '#'; } }
const DDANGYO_SHORT_HOST = 'fdofd.ddangyo.com';
const DDANGYO_RESOLVE_URL = 'https://fdofd.ddangyo.com/shorturl/view';
const DDANGYO_ANDROID_PACKAGE = 'com.shinhan.o2o';
const DDANGYO_RETRY_INTENT_KEY = 'daedongDdangyoRetryIntentV1';
function isAndroidBrowser() { return /Android/i.test(String(navigator.userAgent || '')); }
function ddangyoShortCode(value) {
  try {
    const url = new URL(String(value || ''));
    if (url.hostname !== DDANGYO_SHORT_HOST || !/\/gateway1\.html$/i.test(url.pathname)) return '';
    return String(url.search || '').replace(/^\?/, '').split('&')[0].trim();
  } catch { return ''; }
}
function ddangyoDirectOrigin(value) {
  let url;
  try { url = new URL(String(value || '')); } catch { return ''; }
  if (url.origin !== `https://${DDANGYO_SHORT_HOST}` || url.username || url.password || url.hash) return '';
  const query = url.searchParams;
  const storeId = query.get('patsto_no') || '';
  if (query.get('menuUrl') !== '/otc/sh/SH010M01.xml' || !/^\d{1,12}$/.test(storeId) ||
      query.get('service_type') !== '0') return '';
  if (url.pathname === '/gateway2.html') {
    const menuId = query.get('menu_id') || '';
    if (query.size !== 6 || query.get('gb') !== 'RE010S01' || query.get('ord_tp_cd') !== '01' ||
        !/^\d{1,12}$/.test(menuId)) return '';
    return `menuUrl=/otc/sh/SH010M01.xml&patsto_no=${storeId}&service_type=0&gb=RE010S01&menu_id=${menuId}&ord_tp_cd=01`;
  }
  const storeName = query.get('patsto_nm') || '';
  if (url.pathname !== '/index.html' || query.size !== 5 || query.get('w2xPath') !== '/cm/xml/main.xml' ||
      !storeName.trim()) return '';
  const nameParam = new URLSearchParams({patsto_nm: storeName}).toString().replace(/\+/g, '%20').replace(/\*/g, '%2A');
  return `menuUrl=/otc/sh/SH010M01.xml&patsto_no=${storeId}&${nameParam}&service_type=0`;
}
function ddangyoHelpUrl(originUrl = '', routeUrl = '') {
  const url = new URL('ddangyo-open-help.html', location.href);
  url.searchParams.set('v', 'ddangyo-retry-touch-1');
  if (originUrl) url.searchParams.set('origin', originUrl);
  if (routeUrl) url.searchParams.set('route', routeUrl);
  return url.href;
}
async function resolveDdangyoOriginUrl(routeUrl) {
  const directOrigin = ddangyoDirectOrigin(routeUrl);
  if (directOrigin) return directOrigin;
  const shortCode = ddangyoShortCode(routeUrl);
  if (!shortCode) throw new Error('invalid ddangyo short link');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const response = await fetch(DDANGYO_RESOLVE_URL, {
      method: 'POST', mode: 'cors', cache: 'no-store',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({dma_request:{short_url:shortCode}}), signal: controller.signal
    });
    if (!response.ok) throw new Error(`ddangyo resolve HTTP ${response.status}`);
    const data = await response.json();
    const originUrl = String(data?.result?.dma_short_url_info?.origin_url || '').trim();
    if (!originUrl.includes('menuUrl=') || !originUrl.includes('patsto_no=')) throw new Error('ddangyo store route unavailable');
    if (/[#;]/.test(originUrl) || !/^[-A-Za-z0-9%._~=&/?+]+$/.test(originUrl)) throw new Error('unsafe ddangyo route');
    return originUrl;
  } finally { clearTimeout(timer); }
}
function ddangyoAndroidIntent(originUrl, routeUrl = '') {
  const directMenu = originUrl.includes('&menu_id=') && ddangyoDirectOrigin(routeUrl) === originUrl;
  const fallback = encodeURIComponent(directMenu ? routeUrl : ddangyoHelpUrl(originUrl, routeUrl));
  return `intent://o2o/deeplink/${originUrl}#Intent;scheme=ddangyo;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=${DDANGYO_ANDROID_PACKAGE};S.browser_fallback_url=${fallback};end;`;
}
async function openDdangyoRoute(routeUrl) {
  const onLinkFailure = globalThis.daedongSearchPath?.onFailure('ddangyo');
  const href = safeHref(routeUrl);
  if (href === '#') throw new Error('invalid ddangyo route');
  if (!isAndroidBrowser()) { location.assign(href); return; }
  try {
    // Keep an exact menu tap synchronous, even when browser storage is disabled.
    const direct = ddangyoDirectOrigin(href);
    if (direct && direct.includes('&menu_id=')) {
      location.assign(ddangyoAndroidIntent(direct, href));
      return;
    }
    const originUrl = direct || await resolveDdangyoOriginUrl(href);
    const intent = ddangyoAndroidIntent(originUrl, href);
    try { sessionStorage.setItem(DDANGYO_RETRY_INTENT_KEY, intent); } catch {}
    try { localStorage.setItem(DDANGYO_RETRY_INTENT_KEY, intent); } catch {}
    location.assign(intent);
  } catch (error) {
    console.warn('땡겨요 앱 연결주소를 준비하지 못했습니다.', error);
    onLinkFailure?.();
    location.assign(ddangyoDirectOrigin(href) ? href : ddangyoHelpUrl('', href));
  }
}
function handleDdangyoOrderLinkClick(event) {
  if (!isAndroidBrowser() || !(event.target instanceof Element)) return;
  const link = event.target.closest('a[href]');
  if (link?.matches('a[data-community-original][target="_blank"]')) return;
  if (!link) return;
  const key = String(link.dataset.routeKey || link.dataset.communityOriginal || link.dataset.finalAppChannel || '');
  if (key !== 'ddangyo') return;
  const href = safeHref(link.getAttribute('href'));
  if (href === '#') return;
  event.preventDefault(); event.stopImmediatePropagation();
  trackAnalyticsRouteClick(event);
  markExternalAppDeparture();
  if (typeof rc2RememberExternalReturn === 'function') rc2RememberExternalReturn(link);
  void openDdangyoRoute(href);
}
document.addEventListener('click', handleDdangyoOrderLinkClick, true);
const KAKAO_SAME_TAB_ORDER_KEYS = new Set(['mukkebi','ddangyo','ondongne','brand','happy','yogiyo','coupang','baemin']);
const ANDROID_ROUTE_PACKAGES = Object.freeze({
  mukkebi: 'mukkebi.user.app.android',
  yogiyo: 'com.fineapp.yogiyo',
  coupang: 'com.coupang.mobile.eats',
  baemin: 'com.sampleapp',
  naver: 'com.nhn.android.nmap'
});
const KAKAO_APP_FALLBACK_PARAM = '__ddappfallback';
function kakaoPreviewFallbackUrl(key) {
  if (key !== 'coupang' || !isKakaoInAppBrowser()) return '';
  try {
    const fallbackUrl = new URL(location.href);
    fallbackUrl.searchParams.set(KAKAO_APP_FALLBACK_PARAM, key);
    return fallbackUrl.href;
  } catch {
    return '';
  }
}
function coupangDirectStoreIntent(url, browserFallbackUrl) {
  if (
    url.hostname.toLowerCase() !== 'web.coupangeats.com'
    || url.pathname.replace(/\/+$/, '') !== '/share'
  ) return '';
  const storeId = String(url.searchParams.get('storeId') || '');
  const rawDishId = String(url.searchParams.get('dishId') || '');
  if (!/^\d{1,12}$/.test(storeId) || (rawDishId && !/^\d{1,12}$/.test(rawDishId))) return '';
  if (rawDishId && url.origin === 'https://web.coupangeats.com' && !url.username && !url.password && !url.hash &&
      url.searchParams.getAll('storeId').length === 1 && url.searchParams.getAll('dishId').length === 1) {
    return `intent://MenuDetail?storeId=${storeId}&dishId=${rawDishId}#Intent;scheme=coupangeats;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=${ANDROID_ROUTE_PACKAGES.coupang};S.browser_fallback_url=${encodeURIComponent(browserFallbackUrl)};end;`;
  }
  const dishId = rawDishId || 'null';
  // Coupang Eats only registers the public web host for its auth callback.
  // Its store links are resolved by the web fallback into this installed-app
  // route. Build that route directly so Kakao never inserts the
  // third-party resolver page into the customer's Android Back stack.
  return `intent://storedetail/?storeId=${encodeURIComponent(storeId)}&dishId=${encodeURIComponent(dishId)}#Intent;scheme=coupangeats;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=${ANDROID_ROUTE_PACKAGES.coupang};S.browser_fallback_url=${encodeURIComponent(browserFallbackUrl)};end;`;
}
function mukkebiDirectStoreIntent(url, browserFallbackUrl) {
  if (
    url.hostname.toLowerCase() !== 'live-api.mukkebi.com'
    || url.pathname.replace(/\/+$/, '') !== '/web/deep-link/shops/open'
  ) return '';
  const shopId = String(url.searchParams.get('shopId') || '');
  if (!/^\d{1,12}$/.test(shopId)) return '';
  // Mukkebi's launcher opens store details with the mkb://params contract.
  // Sending its HTTPS resolver back through the app package loses the original
  // tap before the resolver can launch the custom scheme and falls through to
  // Google Play even when the app is installed.
  return `intent://params?twinny=${encodeURIComponent(shopId)}&isShop=Y#Intent;scheme=mkb;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=${ANDROID_ROUTE_PACKAGES.mukkebi};S.browser_fallback_url=${encodeURIComponent(browserFallbackUrl)};end;`;
}
const VERIFIED_BAEMIN_SHORT_SHOPS = new Map([
  // Existing QR destination for 정국 국찌개전문점, verified on the installed Baemin app.
  ['/y3000MZCYXj75', '14508282']
]);

function baeminAndroidMenuIntent(url, browserFallbackUrl) {
  if (url.origin !== 'https://www.baemin.com' || url.pathname !== '/shopDetail/menuDetail' ||
      url.username || url.password) return '';
  const shop = url.searchParams.getAll('shopDetail_shopNo');
  const menuShop = url.searchParams.getAll('menuDetail_shopNo');
  const menu = url.searchParams.getAll('menuDetail_menuNo');
  if (shop.length !== 1 || menuShop.length !== 1 || menu.length !== 1 ||
      shop[0] !== menuShop[0] || !/^\d{1,12}$/.test(shop[0]) || !/^\d{1,12}$/.test(menu[0])) return '';
  // This is the app destination returned by Baemin's official share page.
  const query = new URLSearchParams({
    shopDetail_shopNo: shop[0],
    menuDetail_shopNo: shop[0],
    menuDetail_menuNo: menu[0],
    bm_rfr: 'SHARE',
    shopDetail_campaignId: '-1',
    shopDetail_referrer: '22',
    menuDetail_referrer: '22'
  });
  return `intent://home/menuDetail?${query}#Intent;scheme=baemin;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=${ANDROID_ROUTE_PACKAGES.baemin};S.browser_fallback_url=${encodeURIComponent(browserFallbackUrl)};end;`;
}

function baeminAndroidStoreUrl(url) {
  if (url.username || url.password) return null;
  let shopNo = '';
  if (url.origin === 'https://www.baemin.com' && url.pathname === '/shopDetail') {
    const numbers = url.searchParams.getAll('shopDetail_shopNo');
    if (numbers.length === 1) shopNo = numbers[0];
  } else if (url.origin === 'https://s.baemin.com') {
    shopNo = VERIFIED_BAEMIN_SHORT_SHOPS.get(url.pathname) || '';
  }
  if (!/^\d{1,12}$/.test(shopNo)) return null;
  return new URL('https://www.baemin.com/shopDetail?shopDetail_shopNo=' + shopNo);
}

function androidPackageIntent(key, href) {
  if (!isAndroidBrowser() || !ANDROID_ROUTE_PACKAGES[key]) return '';
  try {
    let url = new URL(href, location.href);
    if (!['http:', 'https:'].includes(url.protocol)) return '';
    // The Yogiyo Android package handles the store redirect, not this short-link host.
    if (key === 'yogiyo' && url.origin === 'https://ws.yogiyo.co.kr' &&
        /^\/[a-z0-9]+$/i.test(url.pathname) && !url.username && !url.password && !url.search && !url.hash) return '';
    if (key === 'yogiyo' && url.origin === 'https://yogiyo.airbridge.io' &&
        url.pathname === '/push.page/vendor_detail' && url.searchParams.has('menu_id')) {
      const shop = url.searchParams.getAll('shop_id');
      const menu = url.searchParams.getAll('menu_id');
      const name = url.searchParams.getAll('product_name');
      if (url.username || url.password || url.hash || shop.length !== 1 || menu.length !== 1 || name.length !== 1 ||
          !/^\d{1,12}$/.test(shop[0]) || !/^\d{1,12}$/.test(menu[0]) || !name[0].trim()) return '';
      const query = new URLSearchParams({shop_id: shop[0], menu_id: menu[0], product_name: name[0], ref: 'web'});
      const fallback = `https://www.yogiyo.co.kr/mobile/#/${shop[0]}/${menu[0]}/`;
      return `intent://push.page/vendor_detail?${query}#Intent;scheme=yogiyolink;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=${ANDROID_ROUTE_PACKAGES.yogiyo};S.browser_fallback_url=${encodeURIComponent(fallback)};end;`;
    }
    // Kakao on Samsung can retain the fallback page as an extra browser
    // history entry even after Coupang Eats opens successfully. Returning
    // through that third-party page leaves the old Preview Activity visible
    // but unable to deliver taps. Keep the fallback in the already-tokenized
    // Preview document so Android Back returns to a fresh first-party surface.
    const browserFallbackUrl = kakaoPreviewFallbackUrl(key) || url.href;
    if (key === 'baemin') {
      const menuIntent = baeminAndroidMenuIntent(url, browserFallbackUrl);
      if (menuIntent) return menuIntent;
      url = baeminAndroidStoreUrl(url);
      if (!url) return '';
    }
    if (key === 'coupang') {
      const directStoreIntent = coupangDirectStoreIntent(url, browserFallbackUrl);
      if (directStoreIntent) return directStoreIntent;
    }
    if (key === 'mukkebi') {
      if (url.origin === 'https://app.mukkebi.com' && /^\/store\/\d{1,12}\/menu\/\d{1,12}$/u.test(url.pathname) &&
          !url.username && !url.password && !url.search && !url.hash) return '';
      const directStoreIntent = mukkebiDirectStoreIntent(url, browserFallbackUrl);
      if (directStoreIntent) return directStoreIntent;
    }
    const scheme = url.protocol.slice(0, -1);
    const path = `${url.host}${url.pathname}${url.search}${url.hash}`;
    return `intent://${path}#Intent;scheme=${scheme};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=${ANDROID_ROUTE_PACKAGES[key]};S.browser_fallback_url=${encodeURIComponent(browserFallbackUrl)};end;`;
  } catch {
    return '';
  }
}
async function launchMobileRoute(key, href) {
  if (key === 'ddangyo') {
    await openDdangyoRoute(href);
    return;
  }
  try { window.location.assign(androidPackageIntent(key, href) || href); }
  catch (error) { globalThis.daedongSearchPath?.onFailure(key)?.(); throw error; }
}
window.daedongLaunchMobileRoute = launchMobileRoute;
function isKakaoInAppBrowser() { return /KAKAOTALK/i.test(String(navigator.userAgent || '')); }
function handleKakaoOrderLinkClick(event) {
  if (!isKakaoInAppBrowser() || !(event.target instanceof Element)) return;
  const link = event.target.closest('a[href]');
  if (link?.matches('a[data-community-original][target="_blank"]')) return;
  if (!link) return;
  const key = String(link.dataset.routeKey || link.dataset.communityOriginal || link.dataset.finalAppChannel || '');
  if (!KAKAO_SAME_TAB_ORDER_KEYS.has(key)) return;
  const href = safeHref(link.getAttribute('href'));
  if (href === '#') return;
  event.preventDefault();
  event.stopImmediatePropagation();
  trackAnalyticsRouteClick(event);
  markExternalAppDeparture();
  if (typeof rc2RememberExternalReturn === 'function') rc2RememberExternalReturn(link);
  void window.daedongLaunchMobileRoute(key, href);
}
document.addEventListener('click', handleKakaoOrderLinkClick, true);
const MOBILE_SAME_TAB_ORDER_KEYS = new Set(['mukkebi','ddangyo','ondongne','brand','happy','yogiyo','coupang','baemin']);
function mobileOrderRouteKey(link) {
  const raw = String(
    link?.dataset?.routeKey ||
    link?.dataset?.communityOriginal ||
    link?.dataset?.finalAppChannel ||
    link?.dataset?.menuOrder ||
    link?.dataset?.menuStickyOrder ||
    link?.dataset?.menuStickyExternal ||
    link?.dataset?.menuExternalKey ||
    ''
  );
  return raw === 'coupang-eats' ? 'coupang' : raw;
}
function handleMobileOrderLinkClick(event) {
  if (!/(?:android|iphone|ipad|ipod)/i.test(String(navigator.userAgent || '')) || !(event.target instanceof Element)) return;
  const link = event.target.closest('a[href]');
  if (link?.matches('a[data-community-original][target="_blank"]')) return;
  if (!link || !MOBILE_SAME_TAB_ORDER_KEYS.has(mobileOrderRouteKey(link))) return;
  const href = safeHref(link.getAttribute('href'));
  if (href === '#') return;
  event.preventDefault();
  event.stopImmediatePropagation();
  trackAnalyticsRouteClick(event);
  markExternalAppDeparture();
  if (typeof rc2RememberExternalReturn === 'function') rc2RememberExternalReturn(link);
  void window.daedongLaunchMobileRoute(mobileOrderRouteKey(link), href);
}
document.addEventListener('click', handleMobileOrderLinkClick, true);
function handleAndroidMapLinkClick(event) {
  if (!isAndroidBrowser() || !(event.target instanceof Element)) return;
  const link = event.target.closest('a[href][data-detail-only="naver"],a[href][data-route-key="naver"]');
  if (!link) return;
  const href = safeHref(link.getAttribute('href'));
  if (href === '#') return;
  event.preventDefault();
  event.stopImmediatePropagation();
  markExternalAppDeparture();
  if (typeof rc2RememberExternalReturn === 'function') rc2RememberExternalReturn(link);
  void launchMobileRoute('naver', href);
}
document.addEventListener('click', handleAndroidMapLinkClick, true);
function routeKey(name) {
  const text = normalize(name);
  if (text.includes('가게바로')) return 'direct';
  if (text.includes('먹깨비')) return 'mukkebi';
  if (text.includes('땡겨요')) return 'ddangyo';
  if (text.includes('온동네')) return 'ondongne';
  if (text.includes('브랜드앱')) return 'brand';
  if (text.includes('전화')) return 'phone';
  if (text.includes('chak') || text.includes('지역상품권')) return 'chak';
  if (text.includes('요기요')) return 'yogiyo';
  if (text.includes('쿠팡')) return 'coupang';
  if (text.includes('배달의민족') || text === '배민') return 'baemin';
  return 'brand';
}
function parseCoordinate(value) {
  if (value === null || value === undefined || String(value).trim() === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
let neighborhoodSearchSnapshot = null;
let neighborhoodSearchIndex = [];
function neighborhoodsFor(value='') {
  const text=normalize(value);if(!text)return[];
  // Neighborhood JSON is replaced as one snapshot at catalog initialization.
  // Compile its unchanged aliases once, not for every field of every store.
  if (neighborhoodSearchSnapshot !== yeosuNeighborhoods) {
    neighborhoodSearchSnapshot = yeosuNeighborhoods;
    neighborhoodSearchIndex = yeosuNeighborhoods.map(item => ({
      name: item.name,
      aliases: [item.name, ...(item.aliases || [])].map(normalize),
      stem: normalize(item.name).replace(/동$/, '')
    }));
  }
  return neighborhoodSearchIndex.filter(item=>{
    if(item.aliases.some(alias=>text.includes(alias)))return true;
    return item.stem.length>=2&&text.includes(item.stem);
  }).map(item=>item.name);
}
function neighborhoodFor(value='') { return neighborhoodsFor(value)[0] || ''; }
function neighborhoodPoint(name) { const item=neighborhoodByName.get(name);return item&&Number.isFinite(Number(item.latitude))&&Number.isFinite(Number(item.longitude))?{lat:Number(item.latitude),lng:Number(item.longitude)}:null; }
function districtCoordinate(value) {
  const points=neighborhoodsFor(value).map(neighborhoodPoint).filter(Boolean);if(!points.length)return null;
  return {lat:points.reduce((sum,point)=>sum+point.lat,0)/points.length,lng:points.reduce((sum,point)=>sum+point.lng,0)/points.length};
}
function closestNeighborhoodForCoordinates(coords) {
  if (!coords || !Number.isFinite(Number(coords.lat)) || !Number.isFinite(Number(coords.lng))) return '';
  const point = {lat:Number(coords.lat), lng:Number(coords.lng)};
  return yeosuNeighborhoods
    .map(item => ({name:item.name, point:neighborhoodPoint(item.name)}))
    .filter(item => item.point)
    .map(item => ({...item, distance:haversine(point,item.point)}))
    .sort((a,b)=>a.distance-b.distance)[0]?.name || '';
}
function normalizedNeighborhoodNames(...values) {
  return [...new Set(values.flatMap(value => {
    if (Array.isArray(value)) return value.flatMap(item => neighborhoodsFor(item));
    return neighborhoodsFor(value);
  }).filter(Boolean))];
}
function imagePathFromValue(value) {
  if (typeof value === 'string') return value.trim();
  if (!value || typeof value !== 'object') return '';
  return String(value.detail || value.card || value.src || value.url || '').trim();
}
function uniquePaths(values) { return [...new Set(values.map(imagePathFromValue).filter(Boolean))]; }
function storeCategories(store) {
  const explicit = Array.isArray(store?.categories) ? store.categories.map(value => String(value || '').trim()).filter(Boolean) : [];
  return [...new Set(explicit.length ? explicit : [String(store?.cat || store?.category || '').trim()].filter(Boolean))];
}
function storeMatchesCategory(store, category) {
  return category === '전체' || category === '추천' || storeCategories(store).includes(category);
}
function categoriesFromStores(list) {
  const available = new Set((Array.isArray(list) ? list : []).flatMap(storeCategories));
  const ordered = categories.filter(category => available.has(category));
  return [...ordered, ...[...available].filter(category => !ordered.includes(category)).sort((a, b) => a.localeCompare(b, 'ko'))];
}
function customerNeighborhoodForPriority() {
  const selected = neighborhoodFor(state.location) || neighborhoodFor(state.addressLabel);
  if (selected || !state.coords) return selected;
  return yeosuNeighborhoods
    .map(item => ({name: item.name, point: neighborhoodPoint(item.name)}))
    .filter(item => item.point)
    .map(item => ({...item, distance: haversine(state.coords, item.point)}))
    .sort((a, b) => a.distance - b.distance)[0]?.name || '';
}
function categoryPriorityRule(category) {
  const rule = categoryPriorityOverrides?.[String(category || '')];
  if (!rule) return null;
  const scopedNeighborhoods = (rule.neighborhoods || []).map(String);
  if (scopedNeighborhoods.length && !scopedNeighborhoods.includes(customerNeighborhoodForPriority())) return null;
  return rule;
}
function categoryPriorityOrderedIdsForRule(rule, now = Date.now()) {
  const ids = (rule?.orderedStoreIds || []).map(String);
  if (rule?.rotation !== 'time-cycle' || ids.length < 2) return ids;
  const interval = Math.max(1000, Number(rule.rotationIntervalMs) || 60000);
  const offset = Math.floor(Number(now) / interval) % ids.length;
  return [...ids.slice(offset), ...ids.slice(0, offset)];
}
function categoryPriorityOrderedStoreIds(category) {
  return categoryPriorityOrderedIdsForRule(categoryPriorityRule(category));
}
function storeBusinessStatusPriority(store) {
  const rank = window.daedongStoreServiceInfo?.statusPriority?.(store);
  return Number.isFinite(rank) ? rank : 2;
}
function compareStoreBusinessStatus(a, b) {
  return storeBusinessStatusPriority(a?.store || a) - storeBusinessStatusPriority(b?.store || b);
}
function sortStoresByBusinessStatus(list) {
  return (Array.isArray(list) ? list : [])
    .map((item, index) => ({item, index, status: storeBusinessStatusPriority(item?.store || item)}))
    .sort((a, b) => a.status - b.status || a.index - b.index)
    .map(row => row.item);
}
function applyCategoryPriorityOverrides(list, category) {
  const input = Array.isArray(list) ? list : [];
  if (typeof rc6PartnerActive === 'function' && rc6PartnerActive()) return rc6ApplyPartnerPriority(input);
  const rule = categoryPriorityRule(category);
  if (!rule) return input;
  const ordered = new Map(categoryPriorityOrderedIdsForRule(rule).map((id, index) => [id, index]));
  const top = new Set((rule.topStoreIds || []).map(String));
  const bottom = new Set((rule.bottomStoreIds || []).map(String));
  return input.map((item, index) => {
    const store = item?.store || item;
    const id = String(store?.id || store?.store_id || '');
    const orderedRank = ordered.get(id);
    const tier = orderedRank !== undefined ? orderedRank : ordered.size + (top.has(id) ? 0 : bottom.has(id) ? 2 : 1);
    const bucket = store?.rc6LocationBucket ?? 9;
    const quality = typeof rc6DiscoveryTier === 'function' ? rc6DiscoveryTier(store) : 0;
    return {item, index, tier, bucket, quality};
  }).sort((a, b) => compareStoreBusinessStatus(a.item, b.item) || a.bucket - b.bucket || a.quality - b.quality || a.tier - b.tier || a.index - b.index).map(row => row.item);
}
function isCustomerUsableExternalRoute(key, value) {
  if (!EXTERNAL_APP_KEYS.includes(key)) return true;
  try {
    const url = new URL(value);
    if (/.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(url.pathname)) return false;
    const host = url.hostname.toLowerCase();
    const genericHosts = {
      baemin: new Set(['baemin.com', 'www.baemin.com']),
      yogiyo: new Set(['yogiyo.co.kr', 'www.yogiyo.co.kr']),
      coupang: new Set(['coupangeats.com', 'www.coupangeats.com', 'coupang.com', 'www.coupang.com'])
    };
    if (!genericHosts[key]?.has(host)) return true;
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const genericPaths = key === 'yogiyo' ? new Set(['/', '/mobile']) : new Set(['/']);
    if (!genericPaths.has(path)) return true;
    const meaningfulQuery = [...url.searchParams.values()].some(item => String(item || '').trim());
    const meaningfulHash = decodeURIComponent(url.hash || '').replace(/^#\/?/, '').trim();
    return Boolean(meaningfulQuery || meaningfulHash);
  } catch { return false; }
}
function isPlaceholderAreaLabel(value) {
  const normalized = normalize(value);
  return !normalized || /^(?:홈화면|전체|전체동네|동네미확인|미확인|없음)$/i.test(normalized);
}
function isReviewedNaverOrderRoute(route, storefront, url) {
  const placeId = String(storefront.verifiedNaverPlaceId || '');
  return route.key === 'naver_order' && /^\d+$/.test(placeId)
    && storefront.naverMap === 'https://map.naver.com/p/entry/place/' + placeId
    && /^https:\/\/m\.booking\.naver\.com\/order\/bizes\/[1-9]\d*\/items\/[1-9]\d*(?:\?theme=place&lang=ko&area=ple)?$/.test(url);
}
function normalizedStore(raw, index) {
  const activeCityName = typeof REGION_CITY_NAME !== 'undefined' ? REGION_CITY_NAME : '여수시';
  const activeShortName = typeof REGION_SHORT_NAME !== 'undefined' ? REGION_SHORT_NAME : '여수';
  const sourceRoutes = Array.isArray(raw?.routes) ? raw.routes : [];
  const routes = sourceRoutes
    .filter(route => route && route.enabled !== false && route.url && safeHref(route.url) !== '#')
    .map(route => {
      const url = safeHref(route.url);
      if (route.key === 'naver_order') {
        return isReviewedNaverOrderRoute(route, raw, url)
          ? {...route, name: APP_META.naver_order.label, url, customerUsable: true}
          : null;
      }
      const placeId = String(raw.verifiedNaverPlaceId || '');
      const reviewedMap = route.key === 'naver' && /^\d+$/.test(placeId) &&
        url === raw.naverMap && url === 'https://map.naver.com/p/entry/place/' + placeId;
      const key = reviewedMap ? 'naver' : routeKey(route.name);
      return {...route, key, url, customerUsable: isCustomerUsableExternalRoute(key, url)};
    }).filter(Boolean);
  const rawArea = String(raw.district || raw.area || '').trim();
  const rawLat = parseCoordinate(raw.latitude ?? raw.lat);
  const rawLng = parseCoordinate(raw.longitude ?? raw.lng);
  const lat = rawLat !== null && rawLng !== null ? rawLat : null;
  const lng = rawLat !== null && rawLng !== null ? rawLng : null;
  const coordinateSource = rawLat !== null && rawLng !== null ? 'store' : '';
  const legacyImages = uniquePaths([raw.image, raw.img, ...(Array.isArray(raw.images) ? raw.images : [])]);
  const id = String(raw.store_id || raw.id || index);
  const name = raw.name || '이름 없는 가게';
  const brandName = raw.brandName || '';
  const branchName = raw.branchName || '';
  const primaryCategory = raw.category || raw.cat || '기타';
  const categoryValues = [...new Set(
    (Array.isArray(raw.categories) && raw.categories.length ? raw.categories : [primaryCategory])
      .map(value => String(value || '').trim())
      .filter(Boolean)
  )];
  const searchAliases = canonicalSearchAliases(raw);
  const addressNeighborhoods=new RegExp(activeCityName).test(String(raw.address||''))?neighborhoodsFor(raw.address):[];
  const branchText=[branchName,name].filter(Boolean).join(' '), branchNeighborhoods=/점|지점|항|지구/.test(branchText)?neighborhoodsFor(branchText):[];
  const notionNeighborhoods=isPlaceholderAreaLabel(rawArea)?[]:neighborhoodsFor(rawArea);
  const suppliedNeighborhoods=normalizedNeighborhoodNames(raw.neighborhoods||[]);
  const coordinateNeighborhood=lat!==null&&lng!==null?closestNeighborhoodForCoordinates({lat,lng}):'';
  const baseNeighborhoods=addressNeighborhoods.length
    ? addressNeighborhoods
    : [...new Set([...suppliedNeighborhoods,...branchNeighborhoods,...notionNeighborhoods,...(coordinateNeighborhood?[coordinateNeighborhood]:[])])];
  // Ignore stale assignments after a rename or a newer catalog district.
  const review=activeCityName==='여수시' && typeof window!=='undefined' && window.DAEDONG_VERIFIED_AREAS?.[id];
  const verifiedDistrict=review && review[0]===name && review[1]===rawArea ? review[2] : '';
  const inferredNeighborhoods=verifiedDistrict
    ? [verifiedDistrict.replace(/(돌산)읍$|(소라|율촌)면$/,(_,a,b)=>a||b),...review.slice(3)]
    : baseNeighborhoods;
  const locationSource=verifiedDistrict||addressNeighborhoods.length?'verified-address':suppliedNeighborhoods.length?'catalog-neighborhood':branchNeighborhoods.length?'store-name-branch':notionNeighborhoods.length?'notion-or-canonical-neighborhood':coordinateNeighborhood?'catalog-coordinate-neighborhood':'unresolved';
  const catalogArea=!rawArea||isPlaceholderAreaLabel(rawArea)?baseNeighborhoods[0]||activeShortName:rawArea;
  const area=verifiedDistrict||catalogArea;
  const searchIndex = normalize([name, raw.realBusinessName, brandName, branchName, area, primaryCategory, ...categoryValues, ...searchAliases, ...(raw.shopInShopNames || [])].filter(Boolean).join(' '));
  return {
    id, store_id: id, name, realBusinessName: raw.realBusinessName || '',
    notionPageId: raw.notionPageId || '', notionUrl: raw.notionUrl || '', brandName, branchName, searchAliases, searchIndex,
    shopInShopNames: raw.shopInShopNames || [], area, ...(verifiedDistrict?{verifiedDistrict,catalogArea,catalogNeighborhood:baseNeighborhoods[0]}:{}), cat: primaryCategory, categories: categoryValues,
    address: raw.address || '', phone: raw.phone || '', naverMap: safeHref(raw.naverMap || ''),
    inquiryPhone: typeof raw.inquiryPhone === 'string' ? raw.inquiryPhone : '',
    nativeHours: String(raw.nativeHours || ''), nativeDescription: String(raw.nativeDescription || ''),
    nativeHoursSet: raw.nativeHoursSet === true, nativePhotos: Array.isArray(raw.nativePhotos) ? raw.nativePhotos : [],
    legacyImage: legacyImages[0] || '', legacyImages,
    tags: [raw.category, area, raw.address, ...(raw.shopInShopNames || [])].filter(Boolean), routes,
    managed: Boolean(raw.managed), sharedManaged: Boolean(raw.sharedManaged), deprioritized: Boolean(raw.deprioritized), pinPosition: raw.pinPosition,
    forceBottom: Boolean(raw.forceBottom), lat, lng, coordinateSource,
    channelKeys: Array.isArray(raw.channelKeys) ? [...new Set(raw.channelKeys.map(String))] : routes.map(route => route.key),
    hasMenu: Boolean(raw.hasMenu),
    neighborhoods: inferredNeighborhoods, primaryNeighborhood:inferredNeighborhoods[0]||'', locationSource, neighborhoodConfidence: locationSource==='store-name-branch'?'high':inferredNeighborhoods.length?'verified':'none', sourceType:raw.source?.type||'',
    addedAt:raw.addedAt||raw.createdAt||raw.importedAt||'',
    mergedStoreIds:Array.isArray(raw.mergedStoreIds)?[...new Set(raw.mergedStoreIds.map(String).filter(Boolean))]:[]
  };
}
function storeText(store) { return store.searchIndex || normalize([store.name, store.realBusinessName, ...store.shopInShopNames, store.area, store.cat, ...store.tags].join(' ')); }
function nativeStoreInformation(store) {
  const phone = store.inquiryPhone || '';
  const validPhone = /^(?:02\d{7,8}|0(?:3[1-3]|4[1-4]|5[1-5]|6[1-4])\d{7,8}|010\d{8}|070\d{8}|080\d{7,8}|050\d{8,9}|1[568]\d{6})$/.test(phone);
  const phoneHref = 'tel:' + phone;
  const hasSameOrderNumber = String(store.phone || '').replace(/\D/g, '') === phone || routeFor(store, 'phone')?.url === phoneHref;
  const inquiry = validPhone && !hasSameOrderNumber
    ? `<a class="detail-quick-link" data-store-inquiry-phone href="${phoneHref}"><span>매장 문의</span><span>${phone}</span></a>`
    : '';
  if (!store.nativeDescription && !store.nativeHours && !inquiry) return '';
  return `<section class="store-native-information" aria-label="매장 안내">${store.nativeDescription?`<h3>가게 소개 · 메뉴 안내</h3><p style="white-space:pre-line">${escapeHtml(store.nativeDescription)}</p>`:''}${store.nativeHours?`<h3>영업시간 · 쉬는 날</h3><p style="white-space:pre-line">${escapeHtml(store.nativeHours)}</p>`:''}${inquiry}</section>`;
}
function storeRouteIsBlocked(store, key) {
  return Boolean(BLOCKED_STORE_ROUTE_KEYS[String(store?.id || store?.store_id || '')]?.has(String(key || '')));
}
function routeFor(store, key) {
  if (storeRouteIsBlocked(store, key)) return undefined;
  return (Array.isArray(store?.routes) ? store.routes : []).find(route => route?.key === key && route?.customerUsable !== false);
}
function storeHasChannel(store, key) {
  if (key === 'direct' && window.daedongDataApi?.isDirectOrderStoreId?.(store?.id || store?.store_id) !== true) return false;
  if (storeRouteIsBlocked(store, key)) return false;
  if (routeFor(store, key)) return true;
  if (store?.__secureDetailReady === true && EXTERNAL_APP_KEYS.includes(key)) return false;
  return Boolean(store?.channelKeys?.includes?.(key));
}
function brandMatchesStore(store, brand) {
  const text = storeText(store);
  let aliases = NORMALIZED_BRAND_ALIASES.get(brand);
  if (!aliases) {
    aliases = brand.aliases.map(normalize);
    NORMALIZED_BRAND_ALIASES.set(brand, aliases);
  }
  return aliases.some(alias => text.includes(alias));
}
function brandCount(brand) { return stores.filter(store => brandMatchesStore(store, brand)).length; }
function haversine(a, b) {
  const R = 6371;
  const toRad = value => value * Math.PI / 180;
  const dLat = toRad(b.lat - a.lat), dLng = toRad(b.lng - a.lng);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

// Visually reviewed existing, same-store food files. No new cross-branch assignment.
const REVIEWED_LEGACY_FOOD_PHOTOS = Object.freeze({
  '3f441930b8d18783': 'assets/store-photos/2822d52b9ee44f/02.webp',
  '759915faca1feb20': 'assets/notion-store-photos/759915faca1feb/01.webp',
  '3a09685a7db0f853': 'assets/store-photos/5334f14198255c/01.webp',
  '91806c266ead3108': 'assets/notion-store-photos/91806c266ead31/01.webp',
  'e6339c85e31322fa': 'assets/store-photos/0f59ba073431d3/01.webp',
  '382dd89b36993ff8': 'assets/store-photos/330bf81fa8c3d9/02.webp',
  'f58bf8f877dcacd5': 'assets/store-photos/eb8e7638188ad4/01.webp',
  '27fc5651d1d3feb0': 'assets/store-photos/d09cb724f1bfd5/01.webp',
  '36856e4f20cae7d0': 'assets/store-photos/1142f3ea797a19/01.webp',
  '7777fc7f051bf178': 'assets/store-photos/57c217b5f456a8/02.webp'
});
class PhotoResolver {
  constructor(manifest, policy) {
    this.manifest = manifest || {entries: []};
    this.policy = policy || {};
    this.blockedPhotoKeywords = (this.policy.blockedPathKeywords || []).map(normalize);
    this.photoPathValidity = new Map();
    this.verifiedMenuFallbacks = this.manifest.verifiedMenuFallbacks || {};
    this.byId = new Map();
    this.byName = new Map();
    for (const entry of this.manifest.entries || []) {
      if (entry.storeId) this.byId.set(String(entry.storeId), entry);
      for (const key of [entry.storeName, ...(entry.aliases || [])].filter(Boolean)) this.byName.set(normalize(key), entry);
    }
  }
  entryFor(store) { return this.byId.get(store.id) || this.byName.get(normalize(store.name)) || this.byName.get(normalize(store.realBusinessName)); }
  classificationAllowed(entry) {
    if (!entry || entry.blocked === true) return false;
    const classification = String(entry.classification || '').toLowerCase();
    if ((this.policy.blockedClassifications || []).includes(classification)) return false;
    return !(this.policy.requireExplicitAllowForPackageEntries !== false && entry.source !== 'notion' && !(this.policy.allowedClassifications || []).includes(classification));
  }
  suspiciousPath(path, store) {
    const names = [store?.name, store?.realBusinessName];
    const hay = normalize([path, ...names].join(' '));
    return this.blockedPhotoKeywords.some(blocked => {
      if (blocked !== '통장' || !hay.includes('통장어탕')) return hay.includes(blocked);
      // In a restaurant name, 통장어탕 means whole-eel soup.
      const namesWithoutEelSoup = names.map(name => normalize(name).replaceAll('통장어탕', ''));
      return normalize([path, ...namesWithoutEelSoup].join(' ')).includes(blocked);
    });
  }
  validPath(path, store) {
    const value = String(path || '').trim();
    const key = JSON.stringify([value, store?.name ?? '', store?.realBusinessName ?? '']);
    if (this.photoPathValidity.has(key)) return this.photoPathValidity.get(key);
    const valid = Boolean(value && !isKnownBlankDetailPhotoPath(value)
      && !isOfficialStorePlaceholderImage(value) && !isQuarantinedCollectedPhoto(value)
      && !this.suspiciousPath(value, store) && /\.(png|jpe?g|webp|gif|avif)(\?|$)/i.test(value)
      && !/\.(pdf|docx?|xlsx?|txt)(\?|$)/i.test(value));
    // Only cache the static policy check. Failed downloads and new gallery
    // paths still go through usablePaths on every render.
    if (this.photoPathValidity.size >= 4096) this.photoPathValidity.clear();
    this.photoPathValidity.set(key, valid);
    return valid;
  }
  usablePaths(paths, store) {
    const failed = store?.__failedPhotoPaths;
    const allowed = uniquePaths(paths).filter(path => this.validPath(path, store));
    if (!(failed instanceof Set) || !failed.size) return allowed.map(mobilePhotoPath);
    return allowed
      .map(path => {
        const mobile = mobilePhotoPath(path);
        return mobile !== path && failed.has(photoUrlKey(mobile)) ? path : mobile;
      })
      .filter(path => !failed.has(photoUrlKey(path)));
  }
  reviewedLegacyFood(store, src) {
    const original = typeof REVIEWED_LEGACY_FOOD_PHOTOS !== 'undefined' ? REVIEWED_LEGACY_FOOD_PHOTOS[String(store?.id)] : '';
    return Boolean(original && this.usablePaths([original], store).includes(src));
  }
  resolveGallery(store) {
    const entry = this.entryFor(store);
    if (entry && this.classificationAllowed(entry)) {
      const paths = this.usablePaths([entry.src, ...(entry.additionalSrcs || []), ...(entry.gallery || []), ...(store.nativePhotos || [])], store);
      if (paths.length) return paths.map(src => ({src, source: entry.source || 'manifest', classification: entry.classification}));
    }
    const legacy = this.usablePaths(store.legacyImages || [store.legacyImage], store);
    if (legacy.length) return legacy.map(src => ({src, source: 'verified-legacy-direct-file', classification: this.reviewedLegacyFood(store, src) ? 'food' : 'legacy_unclassified'}));
    const verifiedMenuPaths = Object.hasOwn(this.verifiedMenuFallbacks, store.id)
      ? this.verifiedMenuFallbacks[store.id]
      : [];
    return this.usablePaths([...(store.__menuPhotoFallbacks || []), ...verifiedMenuPaths], store)
      .map(src => ({src, source: 'verified-menu-fallback', classification: 'menu'}));
  }
  resolve(store) { return this.resolveGallery(store)[0] || null; }
  markup(store, kind = 'card', options = {}) {
    const photo = this.resolve(store);
    if (!photo) return placeholderMarkup(kind);
    const cls = kind === 'detail' ? 'detail-photo' : 'store-photo';
    return `<img class="${cls}"${photoCropAuditAttributes(photo.src)} ${photoSourceAttributes(photo.src, options)} alt="${escapeHtml(store.name)}" loading="${kind === 'detail' ? 'eager' : 'lazy'}" decoding="async"${kind === 'detail' ? ' fetchpriority="high"' : ''} data-photo-kind="${kind}" data-photo-store-id="${escapeHtml(store.id)}" data-photo-source="${escapeHtml(photo.source)}">`;
  }
  galleryMarkup(store) {
    const photos = this.resolveGallery(store);
    if (!photos.length) return placeholderMarkup('detail');
    if (photos.length === 1) {
      const photo = photos[0];
      return `<div class="detail-single-photo"><img class="detail-photo"${detailPhotoAuditAttributes(photo.src)} src="${escapeHtml(photo.src)}" alt="${escapeHtml(store.name)} 사진 1" loading="eager" decoding="async" fetchpriority="high" data-photo-kind="detail" data-photo-store-id="${escapeHtml(store.id)}" data-photo-source="${escapeHtml(photo.source)}"></div>`;
    }
    return `<div id="detailPhotoCarousel" class="carousel-controller detail-photo-carousel" data-original-count="${photos.length}">
      <div class="carousel-shell detail-photo-frame">
        <button class="carousel-arrow prev" type="button" data-carousel-prev aria-label="이전 가게사진">‹</button>
        <div class="carousel-track">${photos.map((photo, index) => `<article class="carousel-slide detail-photo-slide"><img class="detail-photo"${detailPhotoAuditAttributes(photo.src)} src="${escapeHtml(photo.src)}" alt="${escapeHtml(store.name)} 사진 ${index + 1}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async"${index === 0 ? ' fetchpriority="high"' : ''} data-photo-kind="detail" data-photo-store-id="${escapeHtml(store.id)}" data-photo-source="${escapeHtml(photo.source)}"></article>`).join('')}</div>
        <button class="carousel-arrow next" type="button" data-carousel-next aria-label="다음 가게사진">›</button>
      </div><div class="carousel-dots" aria-label="가게사진 위치"></div></div>`;
  }
}
function placeholderMarkup(kind = 'card') {
  const cls = kind === 'detail' ? 'detail-photo-placeholder' : 'photo-placeholder-card';
  return `<div class="${cls}" role="img" aria-label="사진 준비 중"><span>🍽️</span><b>검수된 음식 사진 준비 중</b></div>`;
}
function photoUrlKey(value) {
  const source = String(value || '').trim();
  if (!source) return '';
  try { return new URL(source, document.baseURI).href; } catch { return source; }
}
function storeForPhoto(image) {
  const storeId = String(
    image.dataset.photoStoreId
    || image.closest('[data-store-id]')?.dataset.storeId
    || image.closest('.store-card')?.dataset.id
    || $('#modal')?.dataset.activeStoreId
    || ''
  );
  return allStores.find(store => String(store.id) === storeId)
    || stores.find(store => String(store.id) === storeId)
    || null;
}
async function loadMenuPhotoFallbacks(store) {
  if (!store?.id || store.hasMenu !== true || typeof window.daedongDataApi?.menu !== 'function') return [];
  const storeId = String(store.id);
  if (!menuPhotoFallbackCache.has(storeId)) {
    menuPhotoFallbackCache.set(storeId, Promise.resolve(window.daedongDataApi.menu(storeId))
      .then(menu => uniquePaths([menu?.mainImage, ...(menu?.items || []).map(item => item?.image)])
        .filter(path => photoResolver.validPath(path, store)))
      .catch(() => []));
  }
  const photos = await menuPhotoFallbackCache.get(storeId);
  store.__menuPhotoFallbacks = photos;
  return photos;
}
function recoverVisibleDetailPhoto(store) {
  const modal = $('#modal');
  const detail = $('#modalContent .store-detail[data-store-id]');
  if (!store || !modal || modal.hidden || String(modal.dataset.activeStoreId || '') !== String(store.id) || String(detail?.dataset.storeId || '') !== String(store.id)) return false;
  const resolved = photoResolver.resolve(store);
  const menuEntry = detail.querySelector('[data-store-menu-preview]');
  if (resolved && menuEntry && !menuEntry.querySelector('img')) {
    menuEntry.insertAdjacentHTML('afterbegin', `<img src="${escapeHtml(resolved.src)}" alt="" data-photo-kind="menu-entry" data-photo-store-id="${escapeHtml(store.id)}" data-photo-source="${escapeHtml(resolved.source)}">`);
  }
  const placeholder = detail.querySelector('.detail-photo-placeholder');
  if (!placeholder) return Boolean(resolved);
  const markup = photoResolver.galleryMarkup(store);
  if (!markup || markup.includes('detail-photo-placeholder')) return false;
  const currentPhotoSurface = placeholder.closest('.detail-single-photo, .detail-photo-carousel') || placeholder;
  currentPhotoSurface.replaceWith(document.createRange().createContextualFragment(markup));
  const carouselRoot = $('#detailPhotoCarousel');
  if (carouselRoot) {
    detailCarousel?.destroy?.();
    detailCarousel = new InfiniteCarousel(carouselRoot,{interval:0});
  }
  return true;
}

function auditDetailPhotoCrop(image) {
  if (!image?.matches?.('img[data-photo-crop-audit="yogiyo-menu"]') || image.dataset.detailPhotoCropChecked === 'true') return;
  if (!image.complete || !image.naturalWidth || !image.naturalHeight) return;
  image.dataset.detailPhotoCropChecked = 'true';
  try {
    const targetRatio = 5 / 4;
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    const sourceRatio = width / height;
    let sx = 0, sy = 0, sw = width, sh = height;
    if (sourceRatio < targetRatio) {
      sh = width / targetRatio;
      sy = (height - sh) / 2;
    } else if (sourceRatio > targetRatio) {
      sw = height * targetRatio;
      sx = (width - sw) / 2;
    }
    const sampleWidth = 160;
    const sampleHeight = 128;
    const canvas = document.createElement('canvas');
    canvas.width = sampleWidth;
    canvas.height = sampleHeight;
    const context = canvas.getContext('2d', {willReadFrequently: true});
    if (!context) return;
    context.drawImage(image, sx, sy, sw, sh, 0, 0, sampleWidth, sampleHeight);
    const pixels = context.getImageData(0, 0, sampleWidth, sampleHeight).data;
    const darkRows = [];
    for (let y = 0; y < sampleHeight; y += 1) {
      let dark = 0;
      for (let x = 0; x < sampleWidth; x += 1) {
        const offset = (y * sampleWidth + x) * 4;
        if (pixels[offset] <= 24 && pixels[offset + 1] <= 24 && pixels[offset + 2] <= 24 && pixels[offset + 3] >= 230) dark += 1;
      }
      darkRows.push(dark / sampleWidth >= 0.90);
    }
    const searchLimit = Math.max(1, Math.ceil(sampleHeight * 0.04));
    const start = darkRows.slice(0, searchLimit).findIndex(Boolean);
    if (start < 0) return;
    let run = 0;
    for (const dark of darkRows.slice(start)) {
      if (!dark) break;
      run += 1;
    }
    if (run / sampleHeight < 0.02) return;
    const bandEnd = sy + ((start + run + 1) / sampleHeight) * sh;
    const visibleBottom = sy + sh;
    const desiredTop = Math.min(visibleBottom - 1, bandEnd + sh * 0.01);
    const zoom = Math.min(1.75, Math.max(1.05, sh / Math.max(1, visibleBottom - desiredTop)));
    image.style.setProperty('--detail-photo-zoom', zoom.toFixed(3));
    image.classList.add('detail-photo-auto-cropped');
  } catch (error) {
    console.warn('가게사진 검은 여백 자동 보정 생략', error);
  }
}
function finalImageFallback(image) {
  if (!image.isConnected) return;
  if (image.dataset.photoKind === 'menu-entry') {
    image.remove();
    return;
  }
  image.replaceWith(document.createRange().createContextualFragment(placeholderMarkup(image.dataset.photoKind || 'card')));
}
// Keep the advertised dish paired with its own photo on transient HTTP failures.
const retriedCampaignPhotos = new WeakSet();
function retryCampaignPhoto(image) {
  if (image.dataset.photoSource !== 'hero' || !image.isConnected ||
      retriedCampaignPhotos.has(image) || !image.closest('#heroTrack .rc6-campaign-hero')) return false;
  const src = image.src;
  if (!src || (image.currentSrc && image.currentSrc !== src)) return false;
  const entries = window.performance?.getEntriesByName?.(src, 'resource');
  const status = entries?.[entries.length - 1]?.responseStatus;
  if (![502, 503, 504].includes(status)) return false;
  retriedCampaignPhotos.add(image);
  window.setTimeout(() => {
    if (image.isConnected && image.src === src && !image.naturalWidth) image.src = src;
  }, 650);
  return true;
}

async function handleImageError(image) {
  if (retryCampaignPhoto(image)) return;
  // Dish images own their bounded retries; a store-gallery fallback could
  // replace one menu's photo with a different dish and race that loader.
  if (image.dataset.menuImageManaged === '1') return;
  if (!image.matches('[data-photo-kind]') || image.dataset.photoRecoveryPending === 'true') return;
  const store = storeForPhoto(image);
  if (!store) {
    finalImageFallback(image);
    return;
  }
  if (!(store.__failedPhotoPaths instanceof Set)) store.__failedPhotoPaths = new Set();
  store.__failedPhotoPaths.add(photoUrlKey(image.currentSrc || image.src));
  image.dataset.photoRecoveryPending = 'true';

  // The original file is already known when only its mobile WebP derivative
  // failed. Switch immediately instead of leaving a broken image visible while
  // the optional menu-photo API request is in flight.
  const immediateNext = photoResolver.resolveGallery(store)
    .find(photo => !store.__failedPhotoPaths.has(photoUrlKey(photo.src)));
  if (immediateNext) {
    delete image.dataset.photoRecoveryPending;
    delete image.dataset.photoSrc;
    delete image.dataset.deferredSrc;
    image.dataset.photoSource = immediateNext.source;
    image.src = immediateNext.src;
    return;
  }

  await loadMenuPhotoFallbacks(store);
  if (!image.isConnected) {
    recoverVisibleDetailPhoto(store);
    return;
  }
  const next = photoResolver.resolveGallery(store)
    .find(photo => !store.__failedPhotoPaths.has(photoUrlKey(photo.src)));
  delete image.dataset.photoRecoveryPending;
  if (!next) {
    finalImageFallback(image);
    return;
  }
  delete image.dataset.photoSrc;
  delete image.dataset.deferredSrc;
  image.dataset.photoSource = next.source;
  image.src = next.src;
}

class InfiniteCarousel {
  constructor(root, {interval = 0, onChange = null} = {}) {
    this.root = root;
    if (!root) return;
    this.shell = root.querySelector('.carousel-shell');
    this.track = root.querySelector('.carousel-track');
    this.dots = root.querySelector('.carousel-dots');
    this.prev = root.querySelector('[data-carousel-prev]');
    this.next = root.querySelector('[data-carousel-next]');
    this.interval = interval;
    this.onChange = typeof onChange === 'function' ? onChange : null;
    this.nativeScroll = root.classList.contains('detail-photo-carousel');
    this.timer = null;
    this.dragStart = null;
    this.listeners = [];
    this.destroyed = false;
    this.current = 0;
    this.original = [...this.track.children];
    this.count = this.original.length;
    if (!this.count) return;
    this.build(); this.bind(); this.start();
  }
  build() {
    if (this.nativeScroll) {
      this.current = 0;
      this.track.classList.add('detail-photo-native-track');
      this.renderDots();
      return;
    }
    if (this.count > 1) {
      this.track.prepend(this.original[this.count - 1].cloneNode(true));
      this.track.append(this.original[0].cloneNode(true));
      this.current = 1;
    }
    this.jump(false); this.renderDots();
  }
  listen(target, type, handler, options) {
    if (!target?.addEventListener) return;
    target.addEventListener(type, handler, options);
    this.listeners.push({target, type, handler, options});
  }
  beginDrag(clientX, clientY) {
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY) || this.dragStart !== null) return;
    this.dragStart = {x: clientX, y: clientY};
    this.stop();
  }
  finishDrag(clientX, clientY) {
    if (this.dragStart === null || !Number.isFinite(clientX) || !Number.isFinite(clientY)) return;
    const deltaX = clientX - this.dragStart.x;
    const deltaY = clientY - this.dragStart.y;
    this.dragStart = null;
    if (Math.abs(deltaX) > 38 && Math.abs(deltaX) > Math.abs(deltaY) * 1.15) {
      this.move(deltaX < 0 ? 1 : -1);
    }
    this.start();
  }
  cancelDrag() { this.dragStart = null; this.start(); }
  bind() {
    const bindArrow = (button, direction) => {
      if (!button) return;
      const stop = event => event.stopPropagation();
      this.listen(button, 'pointerdown', stop);
      this.listen(button, 'mousedown', stop);
      this.listen(button, 'touchstart', stop, {passive: true});
      this.listen(button, 'click', event => { event.stopPropagation(); this.stop(); this.move(direction); this.start(); });
    };
    bindArrow(this.prev, -1);
    bindArrow(this.next, 1);
    if (this.nativeScroll) {
      this.listen(this.shell, 'dragstart', event => event.preventDefault());
      this.listen(this.track, 'scroll', () => {
        if (this.scrollFrame) return;
        this.scrollFrame = requestAnimationFrame(() => {
          this.scrollFrame = 0;
          const width = this.track.clientWidth || 1;
          const index = Math.max(0, Math.min(this.count - 1, Math.round(this.track.scrollLeft / width)));
          if (index !== this.current) {
            this.current = index;
            this.updateDots();
          }
        });
      }, {passive: true});
      this.listen(this.dots, 'click', event => {
        const button = event.target.closest('[data-slide]');
        if (button) this.goTo(Number(button.dataset.slide));
      });
      return;
    }
    this.listen(this.track, 'transitionend', () => this.normalizePosition());
    this.listen(this.shell, 'dragstart', event => event.preventDefault());
    if ('PointerEvent' in window) {
      this.listen(this.shell, 'pointerdown', event => {
        this.beginDrag(event.clientX, event.clientY);
        try { this.shell.setPointerCapture?.(event.pointerId); } catch {}
      });
      this.listen(this.shell, 'pointerup', event => this.finishDrag(event.clientX, event.clientY));
      this.listen(this.shell, 'pointercancel', () => this.cancelDrag());
    } else {
      this.listen(this.shell, 'mousedown', event => this.beginDrag(event.clientX, event.clientY));
      this.listen(window, 'mouseup', event => this.finishDrag(event.clientX, event.clientY));
      this.listen(this.shell, 'touchstart', event => {
        const touch = event.touches[0];
        this.beginDrag(touch?.clientX, touch?.clientY);
      }, {passive: true});
      this.listen(this.shell, 'touchend', event => {
        const touch = event.changedTouches[0];
        this.finishDrag(touch?.clientX, touch?.clientY);
      }, {passive: true});
      this.listen(this.shell, 'touchcancel', () => this.cancelDrag(), {passive: true});
    }
    this.listen(this.root, 'focusin', () => this.stop());
    this.listen(this.root, 'focusout', () => this.start());
    this.listen(this.dots, 'click', event => {
      const button = event.target.closest('[data-slide]');
      if (button) this.goTo(Number(button.dataset.slide));
    });
  }
  logicalIndex() { return this.nativeScroll ? this.current : this.count <= 1 ? 0 : (this.current - 1 + this.count) % this.count; }
  renderDots() { if (!this.dots) return; this.dots.innerHTML = this.original.map((_, index) => `<button type="button" data-slide="${index}" aria-label="${index + 1}번째 슬라이드"></button>`).join(''); this.updateDots(); }
  updateDots() { if (this.dots) [...this.dots.children].forEach((dot, index) => dot.classList.toggle('active', index === this.logicalIndex())); this.onChange?.(this.logicalIndex(), this.count); }
  jump(animated = true) { if (!this.count) return; this.track.classList.toggle('is-animated', animated); this.track.style.transform = `translate3d(-${this.current * 100}%,0,0)`; this.updateDots(); }
  normalizeCurrent() {
    if (this.count <= 1) return;
    if (this.current <= 0 || this.current >= this.count + 1) {
      const logical = ((this.current - 1) % this.count + this.count) % this.count;
      this.current = logical + 1;
      this.jump(false);
    }
  }
  move(direction) {
    if (this.count <= 1) return;
    if (this.nativeScroll) {
      const next = (this.current + direction + this.count) % this.count;
      this.goTo(next);
      return;
    }
    this.normalizeCurrent();
    this.current += direction;
    this.jump(true);
    clearTimeout(this.normalizeTimer);
    this.normalizeTimer = setTimeout(() => this.normalizePosition(), 520);
  }
  goTo(index) {
    if (this.count <= 1) return;
    if (this.nativeScroll) {
      this.current = Math.max(0, Math.min(this.count - 1, index));
      const left = this.current * (this.track.clientWidth || 0);
      try { this.track.scrollTo({left, behavior: 'smooth'}); } catch { this.track.scrollLeft = left; }
      this.updateDots();
      return;
    }
    this.current = Math.max(0, Math.min(this.count - 1, index)) + 1;
    this.jump(true);
    this.restart();
  }
  normalizePosition() { this.normalizeCurrent(); }
  start() { if (this.nativeScroll || this.destroyed || this.count <= 1 || this.timer || !(this.interval > 0)) return; this.timer = setInterval(() => this.move(1), this.interval); }
  stop() { if (this.timer) { clearInterval(this.timer); this.timer = null; } }
  restart() { this.stop(); this.start(); }
  destroy() {
    this.destroyed = true;
    this.stop();
    clearTimeout(this.normalizeTimer);
    if (this.scrollFrame) cancelAnimationFrame(this.scrollFrame);
    this.dragStart = null;
    this.listeners.forEach(({target, type, handler, options}) => target.removeEventListener(type, handler, options));
    this.listeners = [];
  }
}

function renderHero() {
  heroCarousel?.destroy();
  heroCarousel = null;
  const hero = $('.hero');
  if (window.daedongRestoreNotionHeroSnapshot?.()) {
    hero?.removeAttribute('aria-busy');
    return;
  }
  const track = $('#heroTrack');
  if (track && !track.querySelector('[data-hero-placeholder]')) {
    track.innerHTML = '<div class="carousel-slide hero-slide hero-loading-slide" data-hero-placeholder aria-hidden="true"><span class="hero-loading-sheen"></span></div>';
  }
  $('#heroCarousel .carousel-dots').innerHTML = '';
  if (hero) {
    hero.hidden = false;
    hero.setAttribute('aria-busy', 'true');
  }
}
function renderPromos() {
  $('#promoTrack').innerHTML = PROMOS.map(promo => {
    const details = PROMO_CAROUSEL_DETAILS[promo.kind];
    const title = details?.title || promo.title;
    const description = promo.kind === 'rider' ? '' : promo.desc;
    const interactive = Boolean(details);
    const showCta = interactive && details.showCta !== false;
    const content = `<b>${escapeHtml(title)}</b>${description ? `<span>${escapeHtml(description)}</span>` : ''}${details?.phone ? `<span class="promo-phone">가입 문의 ${escapeHtml(details.phone)}</span>` : ''}${showCta ? '<span class="promo-cta">자세히보기 <small>(화면터치)</small></span>' : ''}`;
    if (interactive) {
      return `<button type="button" class="carousel-slide promo-card ${promo.kind} is-interactive" data-promo-kind="${escapeHtml(promo.kind)}" aria-label="${escapeHtml(details.ariaLabel || `${title} 자세히보기`)}">${content}</button>`;
    }
    return `<article class="carousel-slide promo-card ${promo.kind}">${content}</article>`;
  }).join('');
  promoCarousel = new InfiniteCarousel($('#promoCarousel'), {interval: 0});
}
function openPromoCarouselDetail(kind) {
  const promo = PROMOS.find(item => item.kind === kind);
  const details = PROMO_CAROUSEL_DETAILS[kind];
  if (!promo || !details) return;
  const title = details.title || promo.title;
  if (details.externalUrl) {
    try {
      const url = new URL(details.externalUrl, location.href);
      if (url.protocol === 'https:') location.assign(url.href);
    } catch (error) {
      console.warn('Invalid lower promo URL', error);
    }
    return;
  }
  if (details.image) {
    const heading = details.imageOnly ? `<h2 id="modalTitle" class="promo-visually-hidden">${escapeHtml(title)}</h2>` : `<h2 id="modalTitle">${escapeHtml(title)}</h2>`;
    const detailClass = details.imageOnly ? 'promo-detail promo-detail-image-only' : 'promo-detail';
    openModal(`<div class="${detailClass}">${heading}<img src="${escapeHtml(details.image)}" alt="${escapeHtml(details.imageAlt)}" width="${details.imageWidth || 1760}" height="${details.imageHeight || 894}" decoding="async"></div>`);
    return;
  }
  openModal(`<div class="promo-signup-detail"><h2 id="modalTitle">${escapeHtml(title)}</h2><p>${escapeHtml(promo.desc)}</p><strong>가입 문의 ${escapeHtml(details.phone)}</strong></div>`);
}
function lifeNewsCardMarkup(item) {
  return `<article class="life-news-card">
    <div class="life-news-card-head"><span class="life-news-card-icon" aria-hidden="true">${escapeHtml(item.icon)}</span><div><span class="life-news-category">${escapeHtml(item.category)}</span><span class="life-news-period">${escapeHtml(item.period)}</span></div></div>
    <h3>${escapeHtml(item.title)}</h3>
    <p>${escapeHtml(item.summary)}</p>
    <p class="life-news-detail">${escapeHtml(item.detail)}</p>
    <div class="life-news-caution"><b>꼭 확인</b><span>${escapeHtml(item.warning)}</span></div>
    <div class="life-news-source-row"><span><b>출처</b> ${escapeHtml(item.source)}<small>${escapeHtml(item.verified)}</small></span><button type="button" data-life-url="${escapeHtml(item.url)}">${escapeHtml(item.linkLabel || '공식 원문 보기 ›')}</button></div>
  </article>`;
}
if (ACTIVE_REGION.code === 'yeosu') watchYeosuLifeExpiry();
function paintYeosuLifeHighlights(highlights) {
  highlights.innerHTML = activeYeosuLifeNews().filter(item => item.featured).slice(0, 3).map(item => `<button class="yeosu-life-highlight" type="button" data-life-item="${escapeHtml(item.id)}" aria-haspopup="dialog">
    <span class="yeosu-life-highlight-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>
    <span class="yeosu-life-highlight-copy"><small>${escapeHtml(item.category)} · ${escapeHtml(item.period)}</small><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.summary)}</span></span>
    <span class="yeosu-life-highlight-arrow" aria-hidden="true">›</span>
  </button>`).join('');
}
function watchYeosuLifeExpiry() {
  const deadlines = YEOSU_LIFE_NEWS.map(item => Date.parse(item.expiresAt)).filter(Number.isFinite);
  let timer;
  let last = 0;
  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    if (last && deadlines.some(end => end > last && end <= now)) {
      const highlights = $('#yeosuLifeHighlights');
      if (highlights?.childElementCount) paintYeosuLifeHighlights(highlights);
      const modal = $('#modal:not([hidden])');
      const tab = modal?.querySelector('.yeosu-life-tabs [aria-selected="true"]');
      const detail = modal?.querySelector('.yeosu-life-single');
      if (tab) openYeosuLifeNews(tab.dataset.lifeFilter);
      else if (detail && !activeYeosuLifeNews(now).some(item => item.id === detail.dataset.newsId)) openYeosuLifeNews();
      else if (modal?.querySelector('.chak-guide')) openChakBenefitGuide();
      else if (modal?.querySelector('.notice-life-group')) openNotifications();
    }
    last = now;
    const next = Math.min(...deadlines.filter(end => end > now));
    if (Number.isFinite(next)) timer = setTimeout(refresh, Math.min(next - now, 2147483647));
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
}
function renderYeosuLifeHome() {
  const section = $('#yeosuLifeSection');
  if (!section) return;
  const isYeosu = ACTIVE_REGION.code === 'yeosu';
  section.hidden = !isYeosu;
  if (!isYeosu) return;
  const highlights = $('#yeosuLifeHighlights');
  if (!highlights) return;
  paintYeosuLifeHighlights(highlights);
}
function openYeosuLifeNews(category = '전체') {
  const selected = YEOSU_LIFE_CATEGORIES.includes(category) ? category : '전체';
  const current = activeYeosuLifeNews();
  const items = selected === '전체' ? current : current.filter(item => item.category === selected);
  openModal(`<div class="yeosu-life-modal">
    <span class="yeosu-life-modal-kicker">여수시 공식자료 중심</span>
    <h2 id="modalTitle">오늘의 여수생활정보</h2>
    <p class="yeosu-life-modal-lead">생활에 필요한 핵심만 짧게 정리하고 원문을 함께 연결합니다.</p>
    <div class="yeosu-life-tabs" role="tablist" aria-label="여수생활정보 분류">${YEOSU_LIFE_CATEGORIES.map(name => `<button type="button" role="tab" aria-selected="${String(name === selected)}" class="${name === selected ? 'active' : ''}" data-life-filter="${escapeHtml(name)}">${escapeHtml(name)}</button>`).join('')}</div>
    <div class="life-news-list">${items.length ? items.map(lifeNewsCardMarkup).join('') : '<p class="life-news-empty">현재 확인된 소식이 없습니다.</p>'}</div>
    <p class="yeosu-life-disclaimer">여수맛지도는 내용을 쉽게 요약해 안내합니다. 신청·결제·예약 전에는 각 기관의 공식 원문에서 최신 내용을 확인해 주세요.</p>
  </div>`);
}
function openYeosuLifeItem(id) {
  const item = activeYeosuLifeNews().find(entry => entry.id === id);
  if (!item) return openYeosuLifeNews();
  openModal(`<div class="yeosu-life-modal yeosu-life-single" data-news-id="${escapeHtml(item.id)}">
    <span class="yeosu-life-modal-kicker">여수생활정보 · ${escapeHtml(item.category)}</span>
    <h2 id="modalTitle">${escapeHtml(item.title)}</h2>
    ${lifeNewsCardMarkup(item)}
    <button class="life-news-all-button" type="button" data-life-filter="전체">다른 여수생활정보도 보기</button>
  </div>`);
}
function openChakBenefitGuide() {
  const special = activeYeosuLifeNews().find(item => item.guide === 'chak');
  openModal(`<div class="yeosu-life-modal chak-guide">
    <span class="yeosu-life-modal-kicker">결제혜택 · 주문앱이 아닙니다</span>
    <h2 id="modalTitle">섬섬여수페이(CHAK) 사용법</h2>
    <p class="chak-guide-lead">먹깨비·땡겨요는 <b>주문하는 앱</b>, CHAK은 여수사랑상품권을 충전하고 가맹점에서 <b>결제하는 앱</b>입니다.</p>
    <section class="chak-special-box" aria-label="섬섬여수페이 할인 안내">
      ${special ? `<small>${escapeHtml(special.period)}</small>
      <strong>${escapeHtml(special.summary)}</strong>
      <p>${escapeHtml(special.detail)}</p>` : '<strong>섬섬여수페이 할인 확인</strong>'}
      <b>현재 충전 할인율과 판매 여부는 CHAK 앱에서 반드시 확인하세요.</b>
    </section>
    <ol class="chak-steps">
      <li><span>1</span><div><b>CHAK 설치</b><p>휴대폰에 ‘지역상품권 chak’ 앱을 설치하고 회원가입합니다.</p></div></li>
      <li><span>2</span><div><b>여수 선택</b><p>지역에서 여수를 선택하고 ‘섬섬여수페이’를 등록합니다.</p></div></li>
      <li><span>3</span><div><b>계좌 연결·충전</b><p>본인 계좌를 연결한 뒤 앱에 표시되는 현재 할인율을 확인하고 충전합니다.</p></div></li>
      <li><span>4</span><div><b>가맹점에서 결제</b><p>CHAK에 표시된 가맹점에서 섬섬여수페이 카드 또는 매장 QR을 이용합니다.</p></div></li>
    </ol>
    <div class="chak-limit-note"><b>중요</b><p>모든 음식점에서 되는 것은 아닙니다. 주문하기 전에 CHAK 앱에서 해당 가게가 여수사랑상품권 가맹점인지 확인하세요. 먹깨비나 땡겨요 주문 결제에 자동으로 적용된다고 표시하지 않습니다.</p></div>
    <div class="chak-guide-actions">
      <button type="button" data-life-url="${CHAK_ANDROID_URL}">안드로이드 설치</button>
      <button type="button" data-life-url="${CHAK_IOS_URL}">아이폰 설치</button>
      <button type="button" class="secondary" data-life-url="${CHAK_YEOSU_GUIDE_URL}">여수시 공식 사용안내</button>
      ${special ? `<button type="button" class="secondary" data-life-item="${escapeHtml(special.id)}">특별할인 상세보기</button>` : ''}
    </div>
  </div>`);
}
function openHolidayMedicalGuide() {
  openModal(`<div class="yeosu-life-modal local-gateway-guide medical-gateway-guide">
    <span class="yeosu-life-modal-kicker">보건복지부 공식정보</span>
    <h2 id="modalTitle">문 여는 병원·약국 찾기</h2>
    <p class="local-gateway-lead">명절·공휴일·야간에 운영하는 병원과 약국을 E-Gen에서 지역과 날짜로 검색할 수 있습니다.</p>
    <div class="medical-safety-note"><b>응급상황은 119</b><span>운영시간은 바뀔 수 있으니 방문 전에 의료기관에 전화로 확인하세요.</span></div>
    <button class="local-gateway-primary" type="button" data-life-url="${EGEN_HOLIDAY_MEDICAL_URL}">E-Gen에서 병원·약국 찾기</button>
    <p class="local-gateway-source">출처: 보건복지부 응급의료포털 E-Gen</p>
  </div>`);
}
function openPublicToiletGuide() {
  openModal(`<div class="yeosu-life-modal local-gateway-guide public-toilet-guide">
    <span class="yeosu-life-modal-kicker">현재 위치 주변에서</span>
    <h2 id="modalTitle">가까운 공중화장실 찾기</h2>
    <p class="local-gateway-lead">지도 앱에서 현재 위치 주변의 공중화장실을 빠르게 검색합니다.</p>
    <div class="directory-location-note"><b>위치 권한을 허용해 주세요</b><span>개방시간과 실제 이용 가능 여부는 현장 상황에 따라 달라질 수 있습니다.</span></div>
    <button class="local-gateway-primary toilet" type="button" data-life-url="${LOCAL_INFO_LINKS[0].url}">지도에서 주변 화장실 찾기</button>
    <p class="local-gateway-source">행정안전부 생활안전지도 공중화장실 데이터와 지도 검색 결과를 참고해 이용하세요.</p>
  </div>`);
}
function openYeosuGageGuide() {
  openModal(`<div class="yeosu-life-modal local-gateway-guide yeosu-gage-guide">
    <span class="yeosu-life-modal-kicker">여수소상공인협회 공식 앱</span>
    <h2 id="modalTitle">여수가게</h2>
    <p class="local-gateway-lead">여수 지역의 음식점뿐 아니라 숙박·미용·특산품·교육·수리 등 다양한 업체를 찾아볼 수 있습니다.</p>
    <div class="service-relationship-note"><b>여수지역 가게의 가입과 참여를 기다립니다</b><span>여수가게에 업체 정보를 등록해 지역 고객에게 가게를 알리고, 여수 상권을 함께 키워 주세요.</span></div>
    <button class="local-gateway-primary merchant" type="button" data-life-url="${YEOSU_GAGE_URL}">Google Play에서 여수가게 보기</button>
    <p class="local-gateway-source">현재는 정식 공개된 안드로이드 앱으로 연결합니다. 아이폰용은 App Store 출시가 완료되면 공식 링크를 추가합니다. 여수가게는 여수맛지도와 별도로 운영되는 지역상권 서비스입니다.</p>
  </div>`);
}
function lifeDirectoryMarkup(items) {
  return `<div class="life-directory-list">${items.map(item => `<button type="button" data-life-url="${escapeHtml(item.url)}"><span><b>${escapeHtml(item.name)}</b><small>${escapeHtml(item.description)}</small></span><i aria-hidden="true">›</i></button>`).join('')}</div>`;
}
function openUsedMarketGuide() {
  openModal(`<div class="yeosu-life-modal local-gateway-guide used-market-guide">
    <span class="yeosu-life-modal-kicker">중고거래 바로가기</span>
    <h2 id="modalTitle">중고거래 모아보기</h2>
    <p class="local-gateway-lead">자주 쓰는 중고거래 서비스를 한곳에서 선택할 수 있습니다.</p>
    ${lifeDirectoryMarkup(USED_MARKET_LINKS)}
    <div class="directory-safety-note"><b>거래 전 꼭 확인하세요</b><span>선입금 요구와 외부 메신저 유도에 주의하고, 가능하면 플랫폼 안전결제와 사람이 많은 장소의 직거래를 이용하세요.</span></div>
    <p class="local-gateway-source">각 서비스는 여수맛지도와 별도로 운영되며 링크 제공은 제휴를 의미하지 않습니다.</p>
  </div>`);
}
function openLocalNewsGuide() {
  openModal(`<div class="yeosu-life-modal local-gateway-guide local-news-guide">
    <span class="yeosu-life-modal-kicker">여수 생활정보 한곳에서</span>
    <h2 id="modalTitle">지역신문·생활정보</h2>
    <p class="local-gateway-lead">지역 일자리·부동산·중고차·시정소식과 지역뉴스를 필요한 곳에서 바로 확인하세요.</p>
    ${lifeDirectoryMarkup(LOCAL_INFO_LINKS)}
    <div class="directory-location-note"><b>공중화장실 이용 전 확인</b><span>지도 앱의 위치 권한을 허용하면 주변 검색이 편리합니다. 개방시간과 실제 이용 가능 여부는 현장에서 다시 확인하세요.</span></div>
    <p class="local-gateway-source">정보의 작성·수정 책임은 각 외부 매체에 있으며, 중요한 내용은 해당 원문에서 최종 확인하세요.</p>
  </div>`);
}
function carInsuranceContactsMarkup() {
  return `<div class="insurance-contact-list">${CAR_INSURANCE_CONTACTS.map(item => `<a href="tel:${escapeHtml(item.phone.replace(/-/g, ''))}" aria-label="${escapeHtml(item.name)} 자동차 사고접수 ${escapeHtml(item.phone)} 전화"><span><b>${escapeHtml(item.name)}</b><small>자동차 사고접수·긴급출동</small></span><strong>${escapeHtml(item.phone)}</strong><i aria-hidden="true">전화</i></a>`).join('')}</div>`;
}
function openCarAccidentGuide() {
  openModal(`<div class="yeosu-life-modal local-gateway-guide car-accident-guide">
    <span class="yeosu-life-modal-kicker">자동차 사고 긴급연락</span>
    <h2 id="modalTitle">사고가 났을 때 바로 전화</h2>
    <p class="local-gateway-lead">다친 사람이 있거나 도로 위 위험이 크면 보험사보다 먼저 112 또는 119에 신고하세요.</p>
    <div class="emergency-call-grid">
      <a href="tel:112" aria-label="경찰 112 전화"><small>교통사고 신고</small><b>경찰 112</b><span>전화</span></a>
      <a href="tel:119" aria-label="소방 구급 119 전화"><small>부상자·화재·구급</small><b>소방 119</b><span>전화</span></a>
    </div>
    <div class="car-accident-first-note"><b>먼저 안전을 확보하세요</b><span>비상등을 켜고 가능한 경우 안전한 곳으로 이동한 뒤, 사고 현장과 차량·번호판을 촬영하고 가입 보험사에 접수하세요.</span></div>
    <h3 class="insurance-contact-title">가입 보험사 선택</h3>
    ${carInsuranceContactsMarkup()}
    <p class="local-gateway-source">각 보험사 공식 고객센터에서 2026.09.24 확인했습니다. 번호가 변경될 수 있으므로 통화 연결 시 보험사 안내를 다시 확인하세요.</p>
  </div>`);
}
function openNotifications() {
  const lifeMarkup = ACTIVE_REGION.code === 'yeosu' ? `<section class="notice-life-group"><h3>여수생활정보</h3><button type="button" data-open-chak-benefit><b>💳 섬섬여수페이 할인 안내</b><small>CHAK 사용법과 현재 할인 확인</small></button>${activeYeosuLifeNews().filter(item => item.featured && item.guide !== 'chak').slice(0, 2).map(item => `<button type="button" data-life-item="${escapeHtml(item.id)}"><b>${escapeHtml(item.icon)} ${escapeHtml(item.title)}</b><small>${escapeHtml(item.period)}</small></button>`).join('')}<button type="button" data-life-filter="전체"><b>📍 여수생활정보 전체 보기</b><small>혜택·행사·모집·교통·뉴스</small></button></section>` : '';
  openModal(`<div class="notification-center"><h2 id="modalTitle">알림</h2>${lifeMarkup}<section class="notice-promo-group"><h3>대동소식</h3><div class="my-list">${PROMOS.map(promo => `<button type="button" data-notice-promo="${escapeHtml(promo.kind)}">${escapeHtml(promo.title)}</button>`).join('')}</div></section></div>`);
}
function appIcon(key, cls = '') {
  const meta = APP_META[key]; if (!meta) return '';
  if (EXTERNAL_APP_KEYS.includes(key)) return `<span class="${escapeHtml(`${cls} external-app-text-mark`.trim())}" aria-label="${escapeHtml(meta.label)}">${escapeHtml(meta.label)}</span>`;
  if (key === 'direct') return `<svg class="${escapeHtml(cls)}" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><use href="assets/ui/ui-icons.svg#store"></use></svg>`;
  const compactHomeIcon = ['mukkebi','ddangyo'].includes(key)
    ? document.querySelector(`[data-order-key="${key}"] img`)?.getAttribute('src')
    : '';
  const icon = mobilePhotoPath(compactHomeIcon || meta.icon);
  if (String(icon).includes('/') || String(icon).startsWith('http') || String(icon).startsWith('data:image/')) return `<img class="${cls}" src="${icon}" alt="${meta.label}">`;
  return `<span class="${cls} miniemoji">${meta.icon}</span>`;
}
function externalAppNoticeMarkup() {
  const text = REGION_MAP_NAME === '여수맛지도'
    ? EXTERNAL_APP_NOTICE_TEXT
    : `앱 이름은 주문 경로 안내를 위해 표시되며, ${REGION_MAP_NAME}와 해당 앱의 공식 제휴·후원을 의미하지 않습니다.`;
  return `<p class="external-app-notice" role="note"><span aria-hidden="true">ⓘ</span><span>${escapeHtml(text)}</span></p>`;
}
function mainCategories() {
  const preferred = CATEGORY_PREFERRED.filter(name => categories.includes(name));
  const remaining = categories.filter(name => !preferred.includes(name));
  return [...preferred, ...remaining].slice(0, 12);
}
function renderCategoryGrid() {
  const grid = $('#categoryGrid');
  if (!grid) return;
  const names = ['전체', ...mainCategories().filter(name => name !== '전체')];
  const signature = `${state.category}\u0000${names.join('\u0000')}`;
  if (grid.dataset.categorySignature === signature) return;
  grid.innerHTML = names.map(categoryButtonMarkup).join('');
  grid.dataset.categorySignature = signature;
}
function renderCategories() { renderCategoryGrid(); }
function relevance(store, query) {
  const q = normalize(query); if (!q) return 1;
  const name = normalize(store.name), text = storeText(store);
  if (name === q) return 100; if (name.startsWith(q)) return 90; if (name.includes(q)) return 80;
  if (normalize(store.cat).includes(q)) return 70; if (normalize(store.area).includes(q)) return 60;
  return text.includes(q) ? 50 : 0;
}
function storeNeighborhoods(store) {
  if(store?.verifiedDistrict && store.neighborhoods?.length)return store.neighborhoods;
  return normalizedNeighborhoodNames(
    Array.isArray(store?.neighborhoods)?store.neighborhoods:[],
    [store?.primaryNeighborhood,store?.area,store?.district,store?.address,store?.name].filter(Boolean).join(' ')
  );
}
function storeMatchesLocation(store, location) {
  const selected=neighborhoodFor(location); if(!selected)return normalize(store.area).includes(normalize(location));
  return storeNeighborhoods(store).includes(selected);
}
function filteredStores() {
  const brand = state.brandId ? BRAND_BY_ID[state.brandId] : null;
  const list = stores.map(store => ({store, score: relevance(store, state.query), distance: state.coords && store.lat !== null && store.lng !== null ? haversine(state.coords, {lat: store.lat, lng: store.lng}) : null}))
    .filter(item => item.score > 0)
    .filter(({store}) => state.sortByDistance || state.location === REGION_DEFAULT_AREA || storeMatchesLocation(store,state.location))
    .filter(({store}) => storeMatchesCategory(store, state.category))
    .filter(({store}) => !brand || brandMatchesStore(store, brand))
    .sort((a, b) => {
      const statusOrder = compareStoreBusinessStatus(a, b);
      if (statusOrder) return statusOrder;
      if (a.store.deprioritized !== b.store.deprioritized) return a.store.deprioritized ? 1 : -1;
      if (state.sortByDistance) {
        if (a.distance !== null && b.distance !== null) return a.distance - b.distance;
        if (a.distance !== null) return -1;
        if (b.distance !== null) return 1;
      }
      const aPin = Number.isFinite(Number(a.store.pinPosition)) ? Number(a.store.pinPosition) : 9999;
      const bPin = Number.isFinite(Number(b.store.pinPosition)) ? Number(b.store.pinPosition) : 9999;
      if (aPin !== bPin) return aPin - bPin;
      if (a.store.forceBottom !== b.store.forceBottom) return a.store.forceBottom ? 1 : -1;
      if (a.store.managed !== b.store.managed) return a.store.managed ? -1 : 1;
      if (a.store.sharedManaged !== b.store.sharedManaged) return a.store.sharedManaged ? -1 : 1;
      return b.score - a.score || a.store.name.localeCompare(b.store.name, 'ko');
    }).map(item => ({...item.store, distance: item.distance}));
  return applyCategoryPriorityOverrides(list, state.category);
}
function miniRoutes(store) {
  const keys = ['direct', 'mukkebi', 'ddangyo', 'ondongne', 'brand', 'yogiyo', 'coupang', 'baemin'];
  return keys.filter(key => storeHasChannel(store, key)).slice(0, 6).map(key => appIcon(key, 'miniapp-icon')).join('');
}
function storeCard(store, index = 0) {
  const distanceLabel = store.coordinateSource === 'district-centroid' ? '동네 중심 기준 약' : '현재 위치에서 약';
  const distance = Number.isFinite(store.distance)
    ? `<span class="distance-note">${distanceLabel} ${store.distance < 1 ? `${Math.round(store.distance * 1000)}m` : `${store.distance.toFixed(1)}km`}</span>`
    : state.sortByDistance ? '<span class="distance-note distance-pending">거리 정보 준비 중</span>' : '';
  const favorite = isFavorite(store.id);
  return `<article class="store-card" data-id="${escapeHtml(store.id)}">${photoResolver.markup(store, 'card', {deferred:index >= 4})}<div class="store-info"><h3 title="${escapeHtml(store.name)}">${escapeHtml(store.name)}</h3><p>${escapeHtml(store.area || REGION_SHORT_NAME)} · ${escapeHtml(store.cat)}</p>${distance}<div class="miniapps">${miniRoutes(store)}</div></div><button class="card-favorite ${favorite ? 'active' : ''}" type="button" data-favorite-store="${escapeHtml(store.id)}" aria-pressed="${favorite}">♥ <span data-favorite-label>${favorite ? '찜 해제' : '찜하기'}</span></button></article>`;
}
const storeListRenderTotals = new WeakMap();
function storeListTotalContext() {
  return JSON.stringify([state.category, state.query, state.brandId, state.location,
    state.sortByDistance, state.coords?.lat, state.coords?.lng, state.addressLabel]);
}
function rememberStoreListRenderTotal(grid, total) {
  storeListRenderTotals.set(grid, {catalog: stores, size: stores.length,
    filter: filteredStores, context: storeListTotalContext(), total});
  return total;
}
function storeListRenderTotal(grid) {
  const cached = storeListRenderTotals.get(grid);
  if (cached?.catalog === stores && cached.size === stores.length
    && cached.filter === filteredStores && cached.context === storeListTotalContext()) return cached.total;
  // Bootstrap can finish without replacing an actively touched grid. Invalidate
  // against the source snapshot, not just a DOM attribute from that early paint.
  return rememberStoreListRenderTotal(grid, filteredStores().length);
}
function renderStores({scroll = false, resetCount = false} = {}) {
  if (resetCount) state.visibleCount = INITIAL_STORE_BATCH_SIZE;
  const list = filteredStores(), visible = list.slice(0, state.visibleCount);
  let title = '오늘의 추천';
  if (state.brandId) title = `${BRAND_BY_ID[state.brandId].label} 가게`;
  else if (state.category !== '전체' && state.sortByDistance) title = `${state.category} 가까운 가게`;
  else if (state.category !== '전체') title = `${state.category} 가게`;
  else if (state.query) title = `'${state.query}' 검색 결과`;
  else if (state.sortByDistance) title = '내 위치에서 가까운 가게';
  else if (state.location !== REGION_DEFAULT_AREA) title = `${state.location} 추천`;
  $('#recommendSection h2').textContent = title;
  $('#resetCategoryBtn').hidden = state.category === '전체' && !state.brandId && !state.query;
  const grid = $('#storeGrid');
  // The pager only needs this count. Do not repeat full-catalog ranking on
  // every geometry read, photo hydration or horizontal scroll callback.
  rememberStoreListRenderTotal(grid, list.length);
  grid.innerHTML = visible.length ? (window.daedongLocalServices?.interleave(visible, storeCard, state.category === '전체' && !state.query && !state.brandId) ?? visible.map(storeCard).join('')) : '<div class="empty">조건에 맞는 가게가 아직 없습니다.</div>';
  observeDeferredPhotos(grid);
  $('#loadMoreBtn').hidden = visible.length >= list.length || !list.length;
  $('#loadMoreBtn').textContent = '더보기';
  const filters = [];
  if (state.query) filters.push(`검색어 ${state.query}`);
  if (state.category !== '전체') filters.push(state.category);
  if (state.brandId) filters.push(BRAND_BY_ID[state.brandId].label);
  if (state.sortByDistance) filters.push('현재 위치순'); else if (state.location !== REGION_DEFAULT_AREA) filters.push(state.location);
  $('#searchSummary').hidden = !filters.length;
  $('#searchSummary').innerHTML = filters.length ? `<span>${filters.map(escapeHtml).join(' · ')}</span><button id="clearSearch" class="text-btn" type="button">검색·카테고리 초기화</button>` : '';
  renderCategories();
  if (scroll) $('#recommendSection').scrollIntoView({behavior: 'smooth', block: 'start'});
}

let instantScrollRestoreFrame = 0;
let instantScrollRestoreStyle = null;
function scrollWindowInstant(top) {
  const root = document.documentElement;
  if (!instantScrollRestoreStyle) {
    instantScrollRestoreStyle = {
      value: root.style.getPropertyValue('scroll-behavior'),
      priority: root.style.getPropertyPriority('scroll-behavior')
    };
  }
  root.style.setProperty('scroll-behavior', 'auto', 'important');
  window.scrollTo({top: Math.max(0, Number(top) || 0), left: 0, behavior: 'auto'});
  if (instantScrollRestoreFrame) cancelAnimationFrame(instantScrollRestoreFrame);
  instantScrollRestoreFrame = requestAnimationFrame(() => {
    const saved = instantScrollRestoreStyle;
    instantScrollRestoreFrame = 0;
    instantScrollRestoreStyle = null;
    if (saved?.value) root.style.setProperty('scroll-behavior', saved.value, saved.priority);
    else root.style.removeProperty('scroll-behavior');
  });
}
function showHomeAfterAddressCommit() {
  state.query = '';
  state.category = '전체';
  state.brandId = '';
  const search = $('#mainSearch');
  if (search) search.value = '';
  const clear = $('#clearMainSearch');
  if (clear) clear.hidden = true;
  renderStores({resetCount: true});
  requestAnimationFrame(() => {
    const hero = $('.hero');
    if (!hero) { scrollWindowInstant(0); return; }
    const navHeight = $('.bottom-nav')?.getBoundingClientRect().height || 0;
    const usableHeight = Math.max(240, window.innerHeight - navHeight - 12);
    const heroTop = window.scrollY + hero.getBoundingClientRect().top;
    scrollWindowInstant(heroTop + hero.offsetHeight - usableHeight);
  });
}

function lockPage() {
  if (document.body.classList.contains('modal-open')) return;
  const top = window.scrollY || document.documentElement.scrollTop || 0;
  document.body.dataset.lockScrollY = String(top);
  document.documentElement.classList.add('modal-open'); document.body.classList.add('modal-open');
  Object.assign(document.body.style, {position:'fixed', top:`-${top}px`, left:'0', right:'0', width:'100%', overflow:'hidden'});
}
function unlockPage() {
  const top = Number(document.body.dataset.lockScrollY || 0);
  delete document.body.dataset.lockScrollY;
  document.documentElement.classList.remove('modal-open'); document.body.classList.remove('modal-open');
  for (const property of ['position','top','left','right','width','overflow']) document.body.style.removeProperty(property);
  scrollWindowInstant(top);
}
function layerStillOpen() {
  return !$('#modal')?.hidden || !$('#startupAd')?.hidden;
}
function classifyModal() {
  const modal = $('#modal'); if (!modal) return;
  modal.className = 'modal';
  if ($('#modalContent .store-detail')) modal.classList.add('store-modal');
  else if ($('#modalContent .app-browser')) modal.classList.add('app-browser-modal');
  else if ($('#modalContent .community-guide')) modal.classList.add('community-guide-modal');
  else if ($('#modalContent .feedback-sheet')) modal.classList.add('feedback-modal');
  else if ($('#modalContent .address-single-sheet')) modal.classList.add('address-modal');
  else if ($('#modalContent .promo-detail-image-only')) modal.classList.add('promo-detail-modal', 'promo-image-only-modal');
  else if ($('#modalContent .promo-detail')) modal.classList.add('promo-detail-modal');
  else if ($('#modalContent .promo-signup-detail')) modal.classList.add('promo-signup-modal');
  else if ($('#modalContent .yeosu-life-modal')) modal.classList.add('yeosu-life-sheet-modal');
}
function openModal(html) {
  const modal = $('#modal'), wasHidden = modal.hidden;
  detailCarousel?.destroy(); detailCarousel = null;
  $('#modalContent').innerHTML = html;
  observeDeferredPhotos($('#modalContent'));
  classifyModal();
  $('#overlay').hidden = false; modal.hidden = false; lockPage();
  if (wasHidden && !history.state?.daedongModal) { history.pushState({daedongModal:true}, ''); modalHistoryActive = true; }
  setTimeout(() => $('.modal-close')?.focus(), 0);
}
function hardClose({fromPop = false, userInitiated = false} = {}) {
  detailCarousel?.destroy(); detailCarousel = null;
  const modal = $('#modal'); if (modal) { modal.hidden = true; modal.className = 'modal'; modal.removeAttribute('data-app-browser-key'); modal.removeAttribute('data-app-browser-category'); modal.removeAttribute('data-active-store-id'); }
  // Keep the hidden subtree until the next modal replaces it. Clearing a large
  // detail tree here wakes several document observers and can block the first
  // frame after tapping X; openModal() already replaces this content safely.
  if ($('#overlay')) $('#overlay').hidden = true;
  if ($('#moreAppsPopover')) $('#moreAppsPopover').hidden = true;
  if ($('#startupAd')) $('#startupAd').hidden = true;
  document.activeElement?.blur?.();
  $$('.bottom-nav button').forEach(item => item.classList.toggle('active', item.dataset.tab === 'home'));
  unlockPage(); modalHistoryActive = false;
  if (!fromPop && history.state?.daedongModal) { suppressNextModalPop(); history.back(); }
}
function closeModal(options = {}) { hardClose(options); }
window.hardClose = hardClose; window.hideModal = hardClose; window.closeModal = hardClose;
function guide() {
  openModal(`<h2 id="modalTitle">원하는 방법으로 편하게 주문하세요</h2><p>가게마다 이용 가능한 주문방법을 한눈에 확인할 수 있습니다. 가게를 먼저 선택한 뒤 원하는 경로를 확인해 주세요.</p>`);
}
function adInquiryModal() {
  openModal(`<h2 id="modalTitle">광고 문의</h2><p>여수맛지도 광고·가게정보 문의는 아래 연락처로 보내 주세요. 전화를 누르면 발신 전 확인 화면만 열립니다.</p><div class="my-list"><a class="detail-route" href="tel:01047977803"><span>전화 문의</span><b>010-4797-7803</b></a><a class="detail-route" href="mailto:sisakim@naver.com"><span>이메일 문의</span><b>sisakim@naver.com</b></a></div>`);
}
function appBrowserPhoto(store) {
  const photo = photoResolver.resolve(store);
  return photo ? `<img class="app-browser-photo"${photoCropAuditAttributes(photo.src)} src="${escapeHtml(photo.src)}" alt="${escapeHtml(store.name)}" loading="lazy" data-photo-kind="card">` : `<span class="app-browser-photo-placeholder">${categoryIcon(store.cat, 'category-placeholder-icon')}</span>`;
}
function appRegisteredStores(key) {
  return stores.filter(store => storeHasChannel(store, key)).map(store => ({store, distance: state.coords && store.lat !== null && store.lng !== null ? haversine(state.coords, {lat: store.lat, lng: store.lng}) : null})).sort((a, b) => {
    const statusOrder = compareStoreBusinessStatus(a, b);
    if (statusOrder) return statusOrder;
    if (a.distance !== null && b.distance !== null) return a.distance - b.distance;
    if (a.distance !== null) return -1; if (b.distance !== null) return 1;
    const aPin = Number.isFinite(Number(a.store.pinPosition)) ? Number(a.store.pinPosition) : 9999;
    const bPin = Number.isFinite(Number(b.store.pinPosition)) ? Number(b.store.pinPosition) : 9999;
    return aPin - bPin || a.store.name.localeCompare(b.store.name, 'ko');
  }).map(item => ({...item.store, appDistance: item.distance}));
}
function appBrowserMarkup(key, selectedCategory = '추천') {
  const meta = APP_META[key], all = appRegisteredStores(key);
  const isExternal = EXTERNAL_APP_KEYS.includes(key);
  const categoriesForApp = categoriesFromStores(all).sort((a,b) => {
    const ai=CATEGORY_PREFERRED.indexOf(a), bi=CATEGORY_PREFERRED.indexOf(b); return (ai<0?999:ai)-(bi<0?999:bi)||a.localeCompare(b,'ko');
  });
  const filtered = selectedCategory === '추천' ? all : all.filter(store => storeMatchesCategory(store, selectedCategory));
  const list = applyCategoryPriorityOverrides(filtered, selectedCategory);
  const chips = `<nav class="app-browser-category-chips" aria-label="음식 카테고리"><button type="button" data-app-category="추천" class="${selectedCategory === '추천' ? 'active' : ''}">추천</button>${categoriesForApp.map(category => `<button type="button" data-app-category="${escapeHtml(category)}" class="${selectedCategory === category ? 'active' : ''}">${categoryIcon(category, 'category-chip-icon')} ${escapeHtml(category)}</button>`).join('')}</nav>`;
  const cards = list.map(store => `<button type="button" class="app-browser-card" data-app-store-id="${escapeHtml(store.id)}" data-app-key="${key}">${appBrowserPhoto(store)}<span class="app-browser-info"><strong>${escapeHtml(store.name)}</strong><small>${escapeHtml(store.area || REGION_SHORT_NAME)} · ${escapeHtml(store.cat)}${Number.isFinite(store.appDistance) ? ` · ${store.appDistance < 1 ? `${Math.round(store.appDistance*1000)}m` : `${store.appDistance.toFixed(1)}km`}` : ''}</small><span class="app-browser-only-icon">${isExternal ? `<span class="external-app-card-label">${escapeHtml(meta.label)}</span>` : appIcon(key,'app-browser-app-icon')}</span></span><b>›</b></button>`).join('');
  return `<section class="app-browser" data-app-key="${key}" data-app-category-current="${escapeHtml(selectedCategory)}"><header class="app-browser-head${isExternal ? ' external-app-browser-head' : ''}">${isExternal ? '' : appIcon(key,'app-browser-head-icon')}<div><h2 id="modalTitle">${escapeHtml(meta.label)} 등록 가게</h2><p>${escapeHtml(meta.label)}에 실제 주문주소가 등록된 가게만 보여드립니다.</p></div></header>${chips}<div class="app-browser-list">${cards || '<div class="empty">해당 조건의 가게가 없습니다.</div>'}</div>${isExternal ? externalAppNoticeMarkup() : ''}</section>`;
}
function openAppBrowser(key, selectedCategory = '추천') {
  if (!GLOBAL_EXTERNAL_APPS[key]) return;
  openModal(appBrowserMarkup(key, selectedCategory));
  $('#modal').dataset.appBrowserKey = key; $('#modal').dataset.appBrowserCategory = selectedCategory;
}
function globalExternalGuide(key) { openAppBrowser(key); }
function savedStoreList(title, ids, emptyText) {
  const list = ids.map(id => stores.find(store => String(store.id) === String(id))).filter(Boolean);
  openModal(`<section class="personal-list-sheet"><h2 id="modalTitle">${escapeHtml(title)}</h2><div class="personal-store-list">${list.length ? list.map(store => `<button type="button" class="personal-store-row" data-personal-store="${escapeHtml(store.id)}">${appBrowserPhoto(store)}<span><b>${escapeHtml(store.name)}</b><small>${escapeHtml(store.area || REGION_SHORT_NAME)} · ${escapeHtml(store.cat)}</small></span><i>›</i></button>`).join('') : `<p class="personal-empty">${escapeHtml(emptyText)}</p>`}</div></section>`);
}
function favoritesModal() { savedStoreList('찜한 가게', favoriteIds(), '아직 찜한 가게가 없습니다.'); }
function recentModal() { savedStoreList('최근 방문 가게', readLocalJson(RECENT_KEY, []).map(item => String(item.storeId ?? item.id ?? item)), '아직 방문한 가게가 없습니다.'); }
function feedbackModal(store) {
  const appOptions = ['해당 없음','먹깨비','땡겨요','온동네','배달의민족','쿠팡이츠','요기요','가게바로주문','전화주문'];
  openModal(`<section class="feedback-sheet" data-store-id="${escapeHtml(store.id)}"><h2 id="modalTitle">정보 수정 요청</h2><p>관리자가 확인할 수 있도록 바로 접수합니다. 입력한 내용은 다른 고객에게 공개되지 않습니다.</p><form id="storeFeedbackForm"><label>가게명<input name="storeName" value="${escapeHtml(store.name)}" readonly required></label><label>요청 종류<select name="issueType" required><option value="">선택하세요</option><option>사진 오류</option><option>전화번호 오류</option><option>주문앱에서 가게 없음</option><option>폐업·휴업 의심</option><option>주소·위치 오류</option><option>기타</option></select></label><label>관련 주문앱<select name="app">${appOptions.map(item => `<option>${item}</option>`).join('')}</select></label><label>수정할 내용<textarea name="details" maxlength="1200" rows="5" placeholder="잘못된 내용과 올바른 정보를 알려주세요." required></textarea></label><p class="feedback-error" data-feedback-error hidden></p><button type="submit" class="feedback-submit">관리자에게 수정 요청 보내기</button></form><small>서버에서 접수번호를 받은 경우에만 접수가 완료됩니다.</small></section>`);
}

function allFeedbackQueue() { return readLocalJson(FEEDBACK_QUEUE_KEY, []); }
function feedbackQueue() { return allFeedbackQueue().filter(item => item?.transport === 'direct-admin-v1'); }
function saveFeedbackQueue(items) { writeLocalJson(FEEDBACK_QUEUE_KEY, items.slice(0, 100)); }
function queueFeedback(report) { saveFeedbackQueue([report, ...allFeedbackQueue().filter(item => item.reportId !== report.reportId)]); }
function removeQueuedFeedback(reportId) { saveFeedbackQueue(allFeedbackQueue().filter(item => item.reportId !== reportId)); }
async function deliverFeedbackReport(report) {
  const response = await fetch(FEEDBACK_ENDPOINT, {
    method: 'POST',
    mode: 'cors',
    credentials: 'omit',
    cache: 'no-store',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      requestId: report.reportId,
      storeId: report.storeId,
      storeName: report.storeName,
      issueType: report.issueType,
      app: report.app,
      details: report.details,
      applicantName: report.applicantName,
      contactPhone: report.contactPhone,
      relationship: report.relationship,
      channels: report.channels,
      privacyConsent: report.privacyConsent,
      pageUrl: report.pageUrl,
      clientTime: report.createdAt
    })
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.accepted !== true || payload.requestId !== report.reportId) {
    const error = new Error(payload.error || '수정 요청을 접수하지 못했습니다.');
    error.status = response.status;
    throw error;
  }
  removeQueuedFeedback(report.reportId);
  return payload;
}
async function retryQueuedFeedbackReports() {
  if (!navigator.onLine) return;
  for (const report of feedbackQueue().slice().reverse()) {
    try { await deliverFeedbackReport(report); }
    catch { return; }
  }
}
function feedbackSuccessModal(report) {
  openModal(`<section class="feedback-complete"><h2 id="modalTitle">수정 요청이 접수되었습니다</h2><p><strong>${escapeHtml(report.storeName)}</strong>의 요청을 관리자가 확인하겠습니다.</p><p class="feedback-receipt">접수번호 ${escapeHtml(report.reportId)}</p><button type="button" data-modal-close>확인</button></section>`);
}
function feedbackFailureModal(report, message='수정 요청을 접수하지 못했습니다.') {
  openModal(`<section class="feedback-complete feedback-failed"><h2 id="modalTitle">아직 접수되지 않았습니다</h2><p>${escapeHtml(message)} 인터넷 연결을 확인한 뒤 다시 보내주세요.</p><button type="button" data-feedback-retry="${escapeHtml(report.reportId)}">다시 보내기</button><small>요청 내용은 이 기기에 보관되어 자동으로 다시 시도됩니다.</small></section>`);
}
async function submitFeedback(form) {
  const store = stores.find(item => String(item.id) === String(form.closest('.feedback-sheet')?.dataset.storeId)); if (!store) return;
  if (!form.reportValidity()) return;
  const submitButton=form.querySelector('[type="submit"]'); if(submitButton){submitButton.disabled=true;submitButton.textContent='접수 중…';}
  const data = new FormData(form); const report = {transport:'direct-admin-v1',reportId:globalThis.crypto?.randomUUID?.() || `report-${Date.now()}`,storeId:String(store.id),storeName:store.name,issueType:String(data.get('issueType')||''),app:String(data.get('app')||'해당 없음'),details:String(data.get('details')||'').trim(),pageUrl:location.href,createdAt:new Date().toISOString()};
  queueFeedback(report);
  try { await deliverFeedbackReport(report); feedbackSuccessModal(report); }
  catch(error) { feedbackFailureModal(report,error instanceof Error?error.message:'수정 요청을 접수하지 못했습니다.'); }
}
function brandLogo(brand) { return brand.icon ? `<img src="${mobilePhotoPath(brand.icon)}" alt="${escapeHtml(brand.label)}" loading="lazy"><span hidden>${escapeHtml(brand.label)}</span>` : '<span class="order-icon">🏷️</span>'; }
function brandsModal() {
  const groups = BRAND_GROUPS.map(group => `<section class="brand-category"><h3>${group.name}</h3><div class="brand-grid">${group.brands.map(brand => `<button type="button" class="brand-tile" data-brand-id="${brand.id}">${brandLogo(brand)}<b>${escapeHtml(brand.label)}</b></button>`).join('')}</div></section>`).join('');
  openModal(`<h2 id="modalTitle">브랜드앱 주문 가능 가게</h2><p>브랜드를 누르면 ${REGION_SHORT_NAME}에 등록된 해당 브랜드 가게만 모아 보여드립니다.</p>${groups}`);
}
function allCategoriesModal() {
  openModal(`<h2 id="modalTitle">전체 음식 카테고리</h2><div class="all-category-list">${categories.map(name => `<button type="button" data-modal-cat="${escapeHtml(name)}">${categoryIcon(name, 'category-modal-icon')}<b>${escapeHtml(name)}</b></button>`).join('')}</div>`);
}
function getSavedAddress() { return normalizeOutsideYeosuCurrent(readLocalJson(ADDRESS_KEY, null)); }
function getAddressBook() { return readLocalJson(ADDRESS_BOOK_KEY, []).map(normalizeOutsideYeosuCurrent); }
function saveAddressBook(list) { writeLocalJson(ADDRESS_BOOK_KEY, list.slice(0, 12)); }
function shortAddress(text = '', area = '') {
  const cityName = typeof REGION_CITY_NAME !== 'undefined' ? REGION_CITY_NAME : '여수시';
  const defaultArea = typeof REGION_DEFAULT_AREA !== 'undefined' ? REGION_DEFAULT_AREA : '여수시 전체';
  const value = String(text).trim() || defaultArea;
  const neighborhood = neighborhoodFor(area) || neighborhoodFor(value);
  if (neighborhood) return `${cityName} ${neighborhood}`;
  const shortened = value.replace(/^(?:(?:전남광주|광주전남)통합특별시|전라남도|전남|광주광역시)\s*/u, '').trim() || value;
  return shortened.length > 18 ? `${shortened.slice(0, 18)}…` : shortened;
}
function saveLocationState(label, coords = null, sortByDistance = false, meta = {}) {
  const region = analyticsCoarseRegion(meta);
  const saved = {label, area:meta.area || label, address:meta.address || label, detail:meta.detail || '', type:meta.type || 'recent', coords, sortByDistance, ...region, savedAt:new Date().toISOString()};
  localStorage.setItem(SAVED_LOCATION_KEY, JSON.stringify(saved)); localStorage.setItem(LOCATION_KEY, saved.area);
}
function addressAreas() { return [REGION_DEFAULT_AREA, ...new Set(stores.map(store => store.area).filter(Boolean))].sort((a,b)=>a===REGION_DEFAULT_AREA?-1:a.localeCompare(b,'ko')); }
function addressAreaFor(text='') { const neighborhood=neighborhoodFor(text); if(neighborhood)return neighborhood; const normalized=normalize(text); return addressAreas().find(area=>area!==REGION_DEFAULT_AREA&&normalized.includes(normalize(area))) || REGION_DEFAULT_AREA; }
function renderAddressDraft() {
  const preview = $('#addressSelectedPreview'); if (!preview) return;
  const base = String(addressDraft?.address || '').trim(), detail = String($('#addressDetailInput')?.value || addressDraft?.detail || '').trim();
  preview.innerHTML = base ? `<small>선택한 주소</small><b>${escapeHtml(base)}</b><span>${detail ? escapeHtml(detail) : '상세주소를 입력하거나 그대로 선택하세요.'}</span>` : '<small>선택한 주소</small><b>주소를 검색하거나 최근 주소를 선택하세요.</b>';
  $('#addressConfirmBtn').disabled = !base;
}
function renderAddressResults(query='') {
  const target=$('#addressSearchResults'); if (!target) return;
  const value=String(query).trim(), areas=addressAreas();
  const matches=areas.filter(area=>!value || normalize(area).includes(normalize(value))).slice(0,12);
  const typed=value && !matches.some(area=>normalize(area)===normalize(value)) ? `<button type="button" data-address-base="${escapeHtml(value)}"><span>📍</span><b>${escapeHtml(value)}</b><small>입력한 주소 사용</small></button>` : '';
  target.innerHTML = typed + matches.map(area=>`<button type="button" data-address-base="${escapeHtml(area)}"><span>📍</span><b>${escapeHtml(area)}</b><small>${REGION_SHORT_NAME} 지역 주소</small></button>`).join('') || '<p class="address-empty">검색된 주소가 없습니다.</p>';
}
function areaModal() {
  const saved=getSavedAddress(); const recent=getAddressBook();
  addressDraft = saved ? {...saved, coords:saved.coords || (saved.latitude&&saved.longitude?{lat:Number(saved.latitude),lng:Number(saved.longitude)}:null)} : {address:state.addressLabel===REGION_DEFAULT_AREA?'':state.addressLabel, detail:'', area:state.location, coords:state.coords, sortByDistance:state.sortByDistance, type:'recent'};
  openModal(`<section class="address-single-sheet" data-address-single><header><h2 id="modalTitle">배달 주소 설정</h2><p>주소 검색·상세주소·최근주소·현재 위치·선택 완료를 이 화면에서 한 번에 처리합니다.</p></header><div class="address-search-row"><div class="searchbox"><input id="addressSearchInput" placeholder="예: 여서동, 웅천동, 쌍봉로 368" autocomplete="street-address"><button id="clearAddressSearch" class="input-clear" type="button" hidden>×</button></div><button id="addressSearchBtn" type="button">주소검색</button></div><div id="addressSearchResults" class="address-search-results"></div><p><a href="/location-guide/" target="_blank" rel="noopener">위치기반서비스 안내</a></p><button id="gpsLocationBtn" class="current-location-btn" type="button">⌖ <span>현재 위치 사용</span></button><div id="addressSelectedPreview" class="address-selected-preview"></div><label class="address-detail-label">상세주소<input id="addressDetailInput" value="${escapeHtml(addressDraft?.detail || '')}" placeholder="동·호수, 건물명, 상세 위치" autocomplete="address-line2"></label><section class="address-recent"><div class="address-section-title"><h3>최근 주소</h3><span>최대 12개 저장</span></div><div class="address-recent-list">${recent.length?recent.map((item,index)=>`<button type="button" data-address-recent="${index}"><span>${item.type==='current'?'⌖':'📍'}</span><b>${escapeHtml(item.label||item.address)}</b><small>${escapeHtml([item.address,item.detail].filter(Boolean).join(' '))}</small></button>`).join(''):'<p class="address-empty">아직 저장된 주소가 없습니다.</p>'}</div></section><button id="addressConfirmBtn" class="address-confirm-btn" type="button">이 주소로 선택 완료</button></section>`);
  $('#addressSearchInput').value = addressDraft?.address || ''; renderAddressResults(addressDraft?.address || ''); renderAddressDraft();
}
function chooseAddressBase(value, extra={}) { addressDraft={...(addressDraft||{}),address:String(value).trim(),area:extra.area||addressAreaFor(value),coords:extra.coords||null,sortByDistance:Boolean(extra.sortByDistance),type:extra.type||'recent',region1:extra.region1||'',region2:extra.region2||'',region3:extra.region3||'',regionSource:extra.regionSource||''}; renderAddressDraft(); }
function commitAddressSelection() {
  const base=String(addressDraft?.address || $('#addressSearchInput')?.value || '').trim(); if(!base){$('#addressSearchInput')?.focus();return;}
  const detail=String($('#addressDetailInput')?.value||'').trim(), full=[base,detail].filter(Boolean).join(' '), coords=addressDraft?.coords||null, sortByDistance=Boolean(addressDraft?.sortByDistance&&coords);
  const inferredArea=addressAreaFor(base), area=inferredArea!==REGION_DEFAULT_AREA?inferredArea:(addressDraft?.area||REGION_DEFAULT_AREA);
  const item={type:addressDraft?.type||'recent',address:base,detail,label:full,area,coords,sortByDistance,...analyticsCoarseRegion(addressDraft),createdAt:new Date().toISOString()};
  writeLocalJson(ADDRESS_KEY,item); saveAddressBook([item,...getAddressBook().filter(old=>old.label!==item.label||old.type!==item.type)]);
  state.location=item.area||REGION_DEFAULT_AREA; state.addressLabel=item.label; state.coords=coords; state.sortByDistance=sortByDistance;
  saveLocationState(item.label,coords,sortByDistance,item); $('#locationText').textContent=shortAddress(item.label,item.area); hardClose(); setTimeout(showHomeAfterAddressCommit,60);
}
function useCurrentLocation() {
  const button=$('#gpsLocationBtn'); if(!button)return;
  if(!navigator.geolocation){button.innerHTML='⌖ <span>이 기기는 위치 기능을 지원하지 않습니다</span>';return;}
  button.disabled=true;button.innerHTML='⌖ <span>현재 위치 확인 중…</span>';
  navigator.geolocation.getCurrentPosition(position=>{button.disabled=false;button.innerHTML='⌖ <span>현재 위치 확인 완료</span>';chooseAddressBase('현재 위치',{area:REGION_DEFAULT_AREA,coords:{lat:position.coords.latitude,lng:position.coords.longitude},sortByDistance:true,type:'current'});},error=>{button.disabled=false;button.innerHTML=`⌖ <span>${error.code===1?'위치 권한을 허용해 주세요':'현재 위치를 확인하지 못했습니다'}</span>`;},{enableHighAccuracy:false,timeout:10000,maximumAge:300000});
}
function myPage() {
  openModal(`<h2 id="modalTitle">마이페이지</h2><p>로그인 없이 이 기기에 저장된 정보입니다.</p><div class="my-list"><button type="button" data-open-favorites>♡ 찜한 가게</button><button type="button" data-open-recent>◷ 최근 방문 가게</button><button type="button" data-open-address>📍 저장 지역 — ${escapeHtml(state.location)}</button><button type="button" data-open-guide>❓ 주문방법 안내</button><button type="button" data-open-ad-inquiry>✉ 광고 문의</button></div>`);
}
function routeLink(route, extraClass = '') {
  if (route.key === 'direct' && route.directOrderVerified !== true) {
    return `<button class="detail-route ${extraClass} detail-route-coming-soon" type="button" disabled data-route-key="direct" aria-label="가게바로주문 준비중">${appIcon(route.key, 'detail-route-icon')}<span>${escapeHtml(route.name)}<small>(준비중)</small></span><b aria-hidden="true">준비중</b></button>`;
  }
  return `<a class="detail-route ${extraClass}" href="${escapeHtml(route.url)}" ${String(route.url).startsWith('http') ? 'target="_blank" rel="noopener"' : ''} data-route-key="${escapeHtml(route.key)}">${appIcon(route.key, 'detail-route-icon')}<span>${escapeHtml(route.name)}</span><b>›</b></a>`;
}
function orderAppContinueLabel(key, fallback = '') {
  return ({online_store:'맛지도 바로주문으로',yogiyo:'요기요로',baemin:'배달의민족으로',coupang:'쿠팡이츠로',mukkebi:'먹깨비로',ddangyo:'땡겨요로',ondongne:'온동네로',direct:'가게바로주문으로'})[key] || `${fallback} 앱으로`;
}
function storeMenuPreviewEntryMarkup(store) {
  if (store?.hasMenu !== true) return '';
  const entryImage = photoResolver?.resolve?.(store)?.src || '';
  return `<button class="store-menu-preview-entry" type="button" data-store-menu-preview="${escapeHtml(store.id)}">${entryImage ? `<img src="${escapeHtml(entryImage)}" alt="" data-photo-kind="menu-entry" data-photo-store-id="${escapeHtml(store.id)}">` : ''}<span><b>음식보기</b><small>${escapeHtml(window.storeMenuEntryCaption || '메뉴 사진과 설명 보기')}</small></span><strong>메뉴 보기 ›</strong></button>`;
}
function onlineShopEntryMarkup(store){
  if(window.daedongDataApi?.regionCode!=='yeosu'||!window.MatjidoOnlineShop?.id(store?.id))return '';
  const id=escapeHtml(store.id);
  return `<section data-online-shop-card="${id}" aria-label="온라인 상점"><a class="online-shop-owner-link" href="${escapeHtml(window.MatjidoOnlineShop.ownerRoute(store.id,document.baseURI))}">사장님이신가요? 온라인 상점 등록하기</a></section>`;
}
function loadOnlineShopEntry(store){
  const target=document.querySelector('#modalContent [data-online-shop-card]');
  if(target?.dataset.onlineShopCard===store.id)void window.MatjidoOnlineShop?.card(target,store.id);
}
function feeGuideMarkup(store, selectedRoute, {fromBrowser = false} = {}) {
  const localRoutes = LOW_FEE_KEYS.map(key => routeFor(store, key)).filter(Boolean);
  const selectedMeta = APP_META[selectedRoute.key] || {label:selectedRoute.name};
  const continueLabel = orderAppContinueLabel(selectedRoute.key, selectedMeta.label);
  return `<section id="feeGuidePanel" class="community-guide" data-selected-app="${selectedRoute.key}" data-store-id="${escapeHtml(store.id)}"><span class="community-order-kicker">같은 ${REGION_SHORT_NAME}, 함께 이어가는 주문</span><h2 id="modalTitle">주문하기 전에 이용 가능한 방법을 함께 확인해 보세요</h2><p class="community-order-lead">가격과 배달비를 비교해 고객님께 맞는 방법을 자유롭게 선택하세요.</p><div class="community-choice-list">${localRoutes.length ? localRoutes.map(route => routeLink(route,'community-choice-link low-fee-route')).join('') : '<p class="muted">이 가게에 등록된 지역 주문방법이 아직 없습니다.</p>'}</div><p class="community-original-label">선택한 가게</p><strong class="selected-store-name">${escapeHtml(store.name)}</strong><p class="community-original-label">처음 선택한 주문방법</p><a class="selected-app-continue community-choice-original external-text-route" href="${escapeHtml(selectedRoute.url)}" target="_blank" rel="noopener" data-community-original="${selectedRoute.key}"><span><b>${escapeHtml(store.name)}</b><small>${escapeHtml(continueLabel)} 계속 주문하기</small></span><b>›</b></a>${externalAppNoticeMarkup()}${fromBrowser ? `<button type="button" class="community-back" data-back-app-browser="${selectedRoute.key}">← ${escapeHtml(selectedMeta.label)} 가게목록으로</button>` : ''}<p class="community-order-note">어떤 주문방법을 선택해도 됩니다. 고객님의 비용과 편의를 먼저 확인해 주세요.</p></section>`;
}
function openCommunityChoice(store, key, options = {}) {
  const selectedRoute = routeFor(store,key); if (!selectedRoute) return;
  const selected = rememberSelectedExternal(store,key);
  openModal(feeGuideMarkup(store,{...selectedRoute,url:selected?.url||selectedRoute.url},options));
}
function storeDetailUnavailableMarkup(store, error) {
  const favorite = isFavorite(store.id);
  const retryAfter = Number(error?.retryAfter || 0);
  const busyMessage = Number(error?.status) === 429
    ? (retryAfter > 60 ? '요청이 잠시 몰렸습니다. 가게 기본정보는 그대로 볼 수 있으며 주문방법만 다시 확인해 주세요.' : '가게 기본정보는 표시했습니다. 잠시 후 주문방법을 다시 확인해 주세요.')
    : '가게 기본정보는 표시했습니다. 주문방법 연결만 일시적으로 확인하지 못했습니다.';
  return `<article class="store-detail store-detail-degraded" data-store-id="${escapeHtml(store.id)}"><h2 id="modalTitle">${escapeHtml(store.name)}</h2>${photoResolver.galleryMarkup(store)}<div class="detail-meta-row"><p class="detail-meta">${escapeHtml(store.area || REGION_SHORT_NAME)} · ${escapeHtml(store.cat)}</p></div>${storeMenuPreviewEntryMarkup(store)}${onlineShopEntryMarkup(store)}<section class="store-detail-retry" role="status"><strong>가게 화면은 계속 이용할 수 있습니다</strong><p>${escapeHtml(busyMessage)}</p><button type="button" data-store-detail-retry="${escapeHtml(store.id)}">주문방법 다시 확인</button></section><div class="detail-personal-actions"><button type="button" class="detail-personal-btn ${favorite?'active':''}" data-favorite-store="${escapeHtml(store.id)}" aria-pressed="${favorite}">♥ <span data-favorite-label>${favorite?'찜 해제':'찜하기'}</span></button><button type="button" class="detail-personal-btn" data-feedback-store="${escapeHtml(store.id)}">정보 수정 요청</button></div></article>`;
}
async function openStore(store) {
  if (!store) return false;
  const loadingPhoto = photoResolver?.resolve?.(store);
  const loadingPhotoMarkup = loadingPhoto
    ? `<div class="detail-single-photo detail-loading-photo"><img class="detail-photo" src="${escapeHtml(loadingPhoto.src)}" alt="${escapeHtml(store.name)} 사진" loading="eager" decoding="async" fetchpriority="high" data-photo-kind="detail" data-photo-source="${escapeHtml(loadingPhoto.source)}"></div>`
    : placeholderMarkup('detail');
  openModal(`<article class="store-detail store-detail-loading" data-store-id="${escapeHtml(store.id)}" aria-busy="true"><h2 id="modalTitle">${escapeHtml(store.name)}</h2>${loadingPhotoMarkup}<div class="store-detail-skeleton" role="status" aria-live="polite"><span class="store-detail-skeleton-line is-wide"></span><span class="store-detail-skeleton-line"></span><span class="store-detail-skeleton-button"></span><span class="store-detail-skeleton-button"></span><b>가게 정보를 불러오는 중입니다…</b></div></article>`);
  $('#modal').dataset.activeStoreId = store.id;
  sendAnalyticsEvent('store_open', {storeId: store.id, storeName: store.name, surface: 'store_detail'});
  globalThis.daedongSearchPath?.opened(store.id);
  if (!loadingPhoto && store.hasMenu === true) {
    void loadMenuPhotoFallbacks(store).then(() => recoverVisibleDetailPhoto(store));
  }
  const secureDetail = window.daedongSecureStoreDetail;
  if (store.__secureDetailReady !== true) {
    if (!secureDetail || typeof secureDetail.enrich !== 'function') {
      if (typeof rc2ReplaceModal === 'function') rc2ReplaceModal();
      openModal(storeDetailUnavailableMarkup(store, new Error('상세정보 기능 준비 중')));
      loadOnlineShopEntry(store);
      $('#modal').dataset.activeStoreId = store.id;
      return false;
    }
    try {
      await secureDetail.enrich(store, normalizedStore);
    } catch (error) {
      console.warn('가게 상세정보를 불러오지 못했습니다.', error);
      if ($('#modal').dataset.activeStoreId === store.id && !$('#modal').hidden) {
        if (typeof rc2ReplaceModal === 'function') rc2ReplaceModal();
        openModal(storeDetailUnavailableMarkup(store, error));
        loadOnlineShopEntry(store);
        $('#modal').dataset.activeStoreId = store.id;
      }
      return false;
    }
  }
  if ($('#modal').dataset.activeStoreId !== store.id || $('#modal').hidden) return false;
  addRecentStore(store);
  const selectedRoute = selectedExternalForStore(store);
  const quick = [];
  if (store.naverMap && store.naverMap !== '#') quick.push(`<a class="detail-quick-link" data-detail-only="naver" href="${escapeHtml(store.naverMap)}" target="_blank" rel="noopener"><span class="quick-icon">🗺️</span><span>네이버지도</span></a>`);
  const local = LOCAL_DETAIL_KEYS.map(key=>routeFor(store,key)).filter(Boolean);
  const phoneDigits = String(store.phone || '').replace(/[^0-9]/g, '');
  const phoneVerified = /^02\d{7,8}$/.test(phoneDigits) || /^0(?:3[1-3]|4[1-4]|5[1-5]|6[1-4])\d{7,8}$/.test(phoneDigits) || /^01[016789]\d{7,8}$/.test(phoneDigits) || /^070\d{8}$/.test(phoneDigits);
  const registeredPhoneRoute = routeFor(store,'phone');
  const phoneRoute = phoneVerified ? {key:'phone',name:`전화주문 ${phoneDigits}`,url:`tel:${phoneDigits}`} : registeredPhoneRoute;
  const external = EXTERNAL_APP_KEYS.map(key=>routeFor(store,key)).filter(Boolean);
  const otherRoutes = [phoneRoute,...external].filter(Boolean);
  const otherMenu = otherRoutes.length ? `<div class="store-other-wrap"><button class="detail-route store-other-toggle external-text-route" type="button"><span>다른 주문방법 보기</span><b>›</b></button><div class="store-other-popover" hidden><button type="button" class="store-other-close" aria-label="다른 주문방법 닫기">×</button>${otherRoutes.map(route => route.key === 'phone' ? routeLink(route,'store-other-link') : `<button type="button" class="store-other-link external-text-route" data-external-route-key="${route.key}"><span>${escapeHtml(route.name)}</span><b>›</b></button>`).join('')}${externalAppNoticeMarkup()}</div></div>` : '';
  const selectedCta = selectedRoute ? `<a class="selected-order-cta external-text-route" href="${escapeHtml(selectedRoute.url)}" data-community-original="${selectedRoute.key}" target="_blank" rel="noopener"><span>${escapeHtml(APP_META[selectedRoute.key].label)}로 바로 주문하기</span><b>›</b></a>` : '';
  const favorite=isFavorite(store.id);
  const menuEntry = storeMenuPreviewEntryMarkup(store)+onlineShopEntryMarkup(store);
  if (typeof rc2ReplaceModal === 'function') rc2ReplaceModal();
openModal(`<article class="store-detail" data-store-id="${escapeHtml(store.id)}"><h2 id="modalTitle">${escapeHtml(store.name)}</h2>${photoResolver.galleryMarkup(store)}<div class="detail-meta-row"><p class="detail-meta">${escapeHtml(store.area || REGION_SHORT_NAME)} · ${escapeHtml(store.cat)}</p>${quick.length ? `<div class="detail-quick-links">${quick.join('')}</div>` : ''}</div>${nativeStoreInformation(store)}${menuEntry}<div class="detail-routes local-detail-routes">${local.map(route=>routeLink(route,'local-order-route')).join('') || '<p class="muted">등록된 지역 주문방법을 확인 중입니다.</p>'}</div>${otherMenu}${selectedCta}<div class="detail-personal-actions"><button type="button" class="detail-personal-btn ${favorite?'active':''}" data-favorite-store="${escapeHtml(store.id)}" aria-pressed="${favorite}">♥ <span data-favorite-label>${favorite?'찜 해제':'찜하기'}</span></button><button type="button" class="detail-personal-btn" data-feedback-store="${escapeHtml(store.id)}">정보 수정 요청</button></div></article>`);
  const carouselRoot = $('#detailPhotoCarousel'); if (carouselRoot) detailCarousel = new InfiniteCarousel(carouselRoot,{interval:0});
  $('#modal').dataset.activeStoreId=store.id;
  loadOnlineShopEntry(store);
  return true;
}

async function fetchJson(url, fallback) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 12000);
  try {
    const separator = url.includes('?') ? '&' : '?';
    const response = await fetch(`${url}${separator}request=${Date.now()}`, {cache: 'no-store', signal: controller.signal});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`${url} 로딩 실패`, error); return fallback;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
const yieldToMainThread = () => globalThis.scheduler?.yield
  ? globalThis.scheduler.yield()
  : new Promise(resolve => window.setTimeout(resolve, 0));
async function normalizeStoresInBatches(rawStores, batchSize = 100, startIndex = 0) {
  const normalized = [];
  for (let index = 0; index < rawStores.length; index += 1) {
    const raw = rawStores[index];
    try {
      normalized.push(normalizedStore(raw && typeof raw === 'object' ? raw : {}, startIndex + index));
    } catch (error) {
      console.error('store-normalization-failed', raw?.store_id || raw?.id || index, error);
    }
    if ((index + 1) % batchSize === 0 && index + 1 < rawStores.length) {
      await yieldToMainThread();
    }
  }
  return normalized.filter(Boolean);
}
function applyNormalizedCatalog(normalizedStores, totalCount, complete = false, {refresh = true} = {}) {
  allStores = mergeYogiyoCollectorDuplicates(normalizedStores);
  canonicalStores = allStores.filter(store => store.customerVisible !== false && store.store_id && store.name && store.name.trim() !== '' && store.name !== '제목 없음');
  searchableStores = canonicalStores;
  coordinateStores = canonicalStores.filter(store => store.coordinateVerified === true);
  stores = canonicalStores;
  categories = [...new Set(stores.flatMap(storeCategories))].sort((a, b) => {
    const ai = CATEGORY_PREFERRED.indexOf(a), bi = CATEGORY_PREFERRED.indexOf(b);
    if (ai >= 0 || bi >= 0) return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
    return a.localeCompare(b, 'ko');
  });
  window.__daedongCatalogProgress = Object.freeze({loaded: normalizedStores.length, total: totalCount, complete});
  hydrateSelectedOrderApp();
  $('#locationText').textContent = shortAddress(state.addressLabel || state.location, state.location);
  // The first 32 stores already provide the complete initial viewport. Avoid
  // rebuilding that live DOM when the remaining catalog finishes in the
  // background; the next search/filter/load-more action renders from the full
  // arrays above without colliding with the user's current touch interaction.
  if (refresh) { renderCategories(); renderStores(); }
}
function deferBrandFont() {
  if (navigator.connection?.saveData) return;
  window.setTimeout(() => {
    if (document.querySelector('link[data-daedong-brand-font]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'brand-font-deferred.css?v=1';
    link.dataset.daedongBrandFont = '1';
    link.addEventListener('load', () => document.fonts?.ready.then(() => document.body.classList.add('brand-font-ready')));
    document.head.append(link);
  }, 60000);
}
async function initialize() {
  renderHero(); renderPromos(); renderYeosuLifeHome();
  const [bootstrapStores, manifest, policy, neighborhoodData] = await Promise.all([
    window.daedongDataApi?.catalogBootstrap?.({timeoutMs: 8000}).catch(error => {
      console.warn('첫 화면 가게목록을 바로 불러오지 못했습니다.', error);
      return [];
    }) || Promise.resolve([]),
    fetchJson(PHOTO_MANIFEST_URL, {entries: []}),
    fetchJson(PHOTO_POLICY_URL, {}),
    fetchJson(NEIGHBORHOOD_URL,{neighborhoods:[]})
  ]);
  yeosuNeighborhoods=neighborhoodData.neighborhoods||[];neighborhoodByName=new Map(yeosuNeighborhoods.map(item=>[item.name,item]));
  photoResolver = new PhotoResolver(manifest, policy);
  const safeBootstrapStores = Array.isArray(bootstrapStores) ? bootstrapStores : [];
  let bootstrapPainted = false;
  if (safeBootstrapStores.length) {
    const normalizedBootstrap = await normalizeStoresInBatches(safeBootstrapStores, 16);
    if (normalizedBootstrap.length) {
      applyNormalizedCatalog(normalizedBootstrap, normalizedBootstrap.length, false);
      bootstrapPainted = true;
    }
  }
  const rawStores = await (window.daedongDataApi?.catalog?.({timeoutMs: 20000}).catch(error => {
    console.error('보안 데이터 API에서 전체 가게목록을 불러오지 못했습니다.', error);
    return safeBootstrapStores;
  }) || Promise.resolve(safeBootstrapStores));
  const safeRawStores = Array.isArray(rawStores) ? rawStores : [];
  const firstPaintCount = Math.min(32, safeRawStores.length);
  const firstStores = await normalizeStoresInBatches(safeRawStores.slice(0, firstPaintCount), 16);
  applyNormalizedCatalog(firstStores, safeRawStores.length, firstPaintCount === safeRawStores.length, {refresh: !bootstrapPainted});
  if (firstPaintCount < safeRawStores.length) {
    await yieldToMainThread();
    const remainingStores = await normalizeStoresInBatches(safeRawStores.slice(firstPaintCount), 48, firstPaintCount);
    applyNormalizedCatalog([...firstStores, ...remainingStores], safeRawStores.length, true, {refresh: false});
  }
  // The bootstrap fallback keeps the home page usable but cannot complete a search.
  return Array.isArray(rawStores) && rawStores !== safeBootstrapStores;
}
function resetFilters() {
  state.query = ''; state.category = '전체'; state.brandId = '';
  $('#mainSearch').value = ''; $('#clearMainSearch').hidden = true;
  renderStores({resetCount: true});
}

// app.js is deferred, so the document is already parsed here. Start catalog,
// manifest and neighborhood I/O before later non-critical deferred scripts
// finish downloading; event wiring still waits for DOMContentLoaded below.
const catalogBootPromise = initialize();

document.addEventListener('error', event => { if (event.target instanceof HTMLImageElement) handleImageError(event.target); }, true);
document.addEventListener('load', event => { if (event.target instanceof HTMLImageElement) auditDetailPhotoCrop(event.target); }, true);
document.addEventListener('DOMContentLoaded', () => {
  const collectorEntry = $('#collectorReviewEntry');
  if (collectorEntry && new URLSearchParams(location.search).get('collector-review') === '1') collectorEntry.hidden = false;
  const noticeCount = $('[data-notice-count]');
  if (noticeCount) {
    noticeCount.textContent = String(PROMOS.length);
    noticeCount.hidden = PROMOS.length === 0;
    $('#noticeBtn')?.setAttribute('aria-label', `알림 ${PROMOS.length}개`);
  }
  applyAnalyticsOwnerMode();
  const entry = analyticsEntryContext();
  const analyticsVisitAfterCatalog = Boolean(entry.storeId);
  if (!analyticsVisitAfterCatalog) sendAnalyticsEvent('visit', {surface: 'home'});
  void flushAnalyticsQueue();
  window.addEventListener('online', () => void flushAnalyticsQueue());
  window.addEventListener('pagehide', beaconPendingAnalyticsEvents);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') beaconPendingAnalyticsEvents();
    else void flushAnalyticsQueue();
  });
  document.addEventListener('click', trackAnalyticsRouteClick, true);
  catalogBootPromise.then(result => {
    finishCatalogReady(result);
    deferBrandFont();
    window.setTimeout(hydrateDeferredHomeImages, 6000);
    if (analyticsVisitAfterCatalog) sendAnalyticsEvent('visit', {storeId: entry.storeId, surface: 'store_entry'});
  }).catch(error => {
    console.error('가게목록 초기화를 완료하지 못했습니다.', error);
    finishCatalogReady([]);
    deferBrandFont();
    window.setTimeout(hydrateDeferredHomeImages, 6000);
    if (analyticsVisitAfterCatalog) sendAnalyticsEvent('visit', {storeId: entry.storeId, surface: 'store_entry'});
  });
  $('#mainSearch').addEventListener('input', () => $('#clearMainSearch').hidden = !$('#mainSearch').value);
  $('#mainSearch').addEventListener('keydown', event => { if (event.key === 'Enter') $('#searchBtn').click(); });
  $('#clearMainSearch').addEventListener('click', () => { $('#mainSearch').value = ''; state.query = ''; $('#clearMainSearch').hidden = true; renderStores({resetCount: true}); $('#mainSearch').focus(); });
  $('#searchBtn').addEventListener('click', () => { state.query = $('#mainSearch').value.trim(); state.category = '전체'; state.brandId = ''; renderStores({scroll: true, resetCount: true}); });
  $('#categoryGrid').addEventListener('click', event => { const button = event.target.closest('[data-cat]'); if (!button) return; if (button.dataset.cat === '전체') { allCategoriesModal(); return; } state.category = button.dataset.cat; state.brandId = ''; state.query = ''; $('#mainSearch').value = ''; $('#clearMainSearch').hidden = true; renderStores({scroll: true, resetCount: true}); });
  $('#loadMoreBtn').addEventListener('click', () => { state.visibleCount += INITIAL_STORE_BATCH_SIZE; renderStores(); });
  $('#resetCategoryBtn').addEventListener('click', resetFilters);
  $('#locationBtn').addEventListener('click', areaModal);
  $('#topFavoriteBtn').addEventListener('click', favoritesModal);
  $('#topRecentBtn').addEventListener('click', recentModal);
  const promoTrack = $('#promoTrack');
  const promoShell = $('#promoCarousel .carousel-shell');
  let promoTapStart = null;
  let promoTapOpenedAt = -Infinity;
  promoTrack.addEventListener('pointerdown', event => {
    const promo = event.target.closest('[data-promo-kind]');
    promoTapStart = promo ? {kind: promo.dataset.promoKind, x: event.clientX, y: event.clientY} : null;
  });
  promoShell.addEventListener('pointerup', event => {
    if (!promoTapStart) return;
    const tap = promoTapStart;
    promoTapStart = null;
    if (Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 18) return;
    promoTapOpenedAt = performance.now();
    openPromoCarouselDetail(tap.kind);
  });
  promoShell.addEventListener('pointercancel', () => { promoTapStart = null; });
  promoShell.addEventListener('click', event => {
    const promo = event.target.closest('[data-promo-kind]');
    if (!promo || !promoTrack.contains(promo) || performance.now() - promoTapOpenedAt <= 500) return;
    event.preventDefault();
    openPromoCarouselDetail(promo.dataset.promoKind);
  }, true);
  $('#promoTrack').addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const promo = event.target.closest('[data-promo-kind]');
    if (!promo) return;
    event.preventDefault();
    openPromoCarouselDetail(promo.dataset.promoKind);
  });

  const pop = $('#moreAppsPopover');
  $('#moreAppsBtn').addEventListener('click', event => { event.stopPropagation(); pop.hidden = !pop.hidden; });
  installDaedongTapAction({
    selector: '.popover-close',
    activate() {
      if (pop.hidden) return false;
      pop.hidden = true;
      return true;
    }
  });
  document.addEventListener('click', event => { if (!pop.hidden && !event.target.closest('#moreAppsPopover') && !event.target.closest('#moreAppsBtn')) pop.hidden = true; });

  $$('[data-open]').forEach(button => button.addEventListener('click', () => ({mypage: myPage, guide, brands: brandsModal}[button.dataset.open] || guide)()));
  installDaedongTapAction({
    selector: '#modal .modal-close',
    activate() {
      if ($('#modal').hidden) return false;
      hardClose({userInitiated: true});
      return true;
    }
  });
  installDaedongTapAction({
    selector: '#overlay',
    activate(target, event) {
      if (event.target !== target || $('#modal').hidden) return false;
      hardClose({userInitiated: true});
      return true;
    }
  });
  installDaedongTapAction({
    selector: '#modal',
    activate(target, event) {
      if (event.target !== target || target.hidden) return false;
      hardClose({userInitiated: true});
      return true;
    }
  });
  installDaedongTapAction({
    selector: '[data-back-app-browser]',
    activate(target) {
      openAppBrowser(target.dataset.backAppBrowser);
      return true;
    }
  });
  installDaedongTapAction({
    selector: '.store-other-close',
    activate(target) {
      const menu = target.closest('.store-other-popover');
      if (!menu || menu.hidden) return false;
      menu.hidden = true;
      return true;
    }
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('#modal').hidden) hardClose({userInitiated: true}); });

  document.addEventListener('click', event => {
    if (event.target.id === 'clearSearch') { resetFilters(); return; }
    if (event.target.id === 'addressSearchBtn') { renderAddressResults($('#addressSearchInput')?.value || ''); return; }
    if (event.target.id === 'clearAddressSearch') { $('#addressSearchInput').value=''; event.target.hidden=true; renderAddressResults(''); return; }
    const addressBase=event.target.closest('[data-address-base]'); if(addressBase){chooseAddressBase(addressBase.dataset.addressBase);return;}
    const recentAddress=event.target.closest('[data-address-recent]'); if(recentAddress){const item=getAddressBook()[Number(recentAddress.dataset.addressRecent)];if(item){addressDraft={...item};$('#addressSearchInput').value=item.address||item.label||'';$('#addressDetailInput').value=item.detail||'';renderAddressResults(item.address||'');renderAddressDraft();}return;}
    if(event.target.id==='gpsLocationBtn'){useCurrentLocation();return;}
    if(event.target.id==='addressConfirmBtn'){commitAddressSelection();return;}
    const globalExternal = event.target.closest('[data-global-external]');
    if (globalExternal) { pop.hidden = true; globalExternalGuide(globalExternal.dataset.globalExternal); return; }
    const appCategory = event.target.closest('[data-app-category]');
    if (appCategory) { const key=$('#modal').dataset.appBrowserKey; const query=$('#modalContent [data-channel-search-input]')?.value||''; openAppBrowser(key,appCategory.dataset.appCategory,query); return; }
    const appStore = event.target.closest('[data-app-store-id]');
    if (appStore) { const store=stores.find(item=>item.id===appStore.dataset.appStoreId); if(store) openCommunityChoice(store,appStore.dataset.appKey,{fromBrowser:true}); return; }
    const brandButton = event.target.closest('[data-brand-id]');
    if (brandButton) { state.brandId = brandButton.dataset.brandId; state.category = '전체'; state.query = ''; $('#mainSearch').value = ''; closeModal(); setTimeout(() => renderStores({scroll: true, resetCount: true}), 60); return; }
    const categoryButton = event.target.closest('[data-modal-cat]');
    if (categoryButton) { state.category = categoryButton.dataset.modalCat; state.brandId = ''; state.query = ''; $('#mainSearch').value = ''; closeModal(); setTimeout(() => renderStores({scroll: true, resetCount: true}), 60); return; }
    const toggle = event.target.closest('.store-other-toggle');
    if (toggle) { event.preventDefault(); event.stopPropagation(); const menu = toggle.closest('.store-other-wrap')?.querySelector('.store-other-popover'); if (!menu) return; $$('.store-other-popover').forEach(item => { if (item !== menu) item.hidden = true; }); menu.hidden = !menu.hidden; return; }
    const externalButton = event.target.closest('[data-external-route-key]');
    if (externalButton) { event.preventDefault(); event.stopPropagation(); const store=stores.find(item=>item.id===$('#modal').dataset.activeStoreId || item.id===externalButton.closest('[data-store-id]')?.dataset.storeId); if(store) openCommunityChoice(store,externalButton.dataset.externalRouteKey); return; }
    const detailRetry=event.target.closest('[data-store-detail-retry]'); if(detailRetry){event.preventDefault();event.stopPropagation();const store=stores.find(item=>item.id===detailRetry.dataset.storeDetailRetry);if(store)openStore(store);return;}
    const favoriteButton=event.target.closest('[data-favorite-store]'); if(favoriteButton){event.preventDefault();event.stopPropagation();toggleFavorite(favoriteButton.dataset.favoriteStore);return;}
    const feedbackButton=event.target.closest('[data-feedback-store]'); if(feedbackButton){event.preventDefault();event.stopPropagation();const store=stores.find(item=>item.id===feedbackButton.dataset.feedbackStore);if(store)feedbackModal(store);return;}
    const personalStore=event.target.closest('[data-personal-store]'); if(personalStore){const store=stores.find(item=>item.id===personalStore.dataset.personalStore);if(store)openStore(store);return;}
    if(event.target.closest('[data-open-favorites]')){favoritesModal();return;}
    if(event.target.closest('[data-open-recent]')){recentModal();return;}
    if(event.target.closest('[data-open-guide]')){guide();return;}
    if(event.target.closest('[data-open-address]')){areaModal();return;}
    if(event.target.closest('[data-open-ad-inquiry]')){adInquiryModal();return;}
    const lifeFilter=event.target.closest('[data-life-filter]');if(lifeFilter){openYeosuLifeNews(lifeFilter.dataset.lifeFilter);return;}
    const lifeItem=event.target.closest('[data-life-item]');if(lifeItem){openYeosuLifeItem(lifeItem.dataset.lifeItem);return;}
    if(event.target.closest('[data-open-chak-benefit]')){openChakBenefitGuide();return;}
    const lifeUrl=event.target.closest('[data-life-url]');if(lifeUrl){try{const url=new URL(lifeUrl.dataset.lifeUrl,location.href);if(url.protocol==='https:')location.assign(url.href);}catch(error){console.warn('Invalid Yeosu life information URL',error);}return;}
    const noticePromo=event.target.closest('[data-notice-promo]');if(noticePromo){openPromoCarouselDetail(noticePromo.dataset.noticePromo);return;}
    const feedbackRetry=event.target.closest('[data-feedback-retry]');if(feedbackRetry){const report=feedbackQueue().find(item=>item.reportId===feedbackRetry.dataset.feedbackRetry);if(!report)return;feedbackRetry.disabled=true;feedbackRetry.textContent='다시 보내는 중…';deliverFeedbackReport(report).then(()=>feedbackSuccessModal(report)).catch(error=>feedbackFailureModal(report,error instanceof Error?error.message:'수정 요청을 접수하지 못했습니다.'));return;}
    if(event.target.closest('[data-modal-close]')){hardClose({userInitiated:true});return;}
    if (!event.target.closest('.store-other-wrap')) $$('.store-other-popover').forEach(item => item.hidden = true);
  });

  $('#storeGrid').addEventListener('click', event => { if(event.target.closest('button,a'))return; const card = event.target.closest('.store-card'); if (!card) return; const store = stores.find(item => item.id === card.dataset.id); if (store) { window.daedongConfirmIntentionalStoreOpen?.(); openStore(store); } });
  $('#noticeBtn').addEventListener('click', openNotifications);
  $('#chakBenefitBtn')?.addEventListener('click', openChakBenefitGuide);
  $('#holidayMedicalBtn')?.addEventListener('click', openHolidayMedicalGuide);
  $('#yeosuGageBtn')?.addEventListener('click', openYeosuGageGuide);
  $('#yeosuGageHomeEntry')?.addEventListener('click', openYeosuGageGuide);
  $('#publicToiletBtn')?.addEventListener('click', openPublicToiletGuide);
  $('#carAccidentBtn')?.addEventListener('click', openCarAccidentGuide);
  $('#usedMarketBtn')?.addEventListener('click', openUsedMarketGuide);
  $('#localNewsBtn')?.addEventListener('click', openLocalNewsGuide);
  $('#yeosuLifeNewsBtn')?.addEventListener('click', () => openYeosuLifeNews('전체'));
  $('.bottom-nav').addEventListener('click', event => {
    const button = event.target.closest('button'); if (!button) return;
    $$('.bottom-nav button').forEach(item => item.classList.remove('active')); button.classList.add('active');
    const tab = button.dataset.tab;
    if (tab === 'home') scrollTo({top: 0, behavior: 'smooth'});
    if (tab === 'search') { $('#mainSearch').focus(); scrollTo({top: $('.main-search-row').offsetTop - 10, behavior: 'smooth'}); }
    if (tab === 'mypage') myPage();
    if (tab === 'recent') recentModal();
    if (tab === 'favorite') favoritesModal();
    if (tab === 'nearby') areaModal();
  });

  document.addEventListener('input', event => { if(event.target.id==='addressSearchInput'){ $('#clearAddressSearch').hidden=!event.target.value; } if(event.target.id==='addressDetailInput') renderAddressDraft(); });
  document.addEventListener('keydown', event => { if(event.key==='Enter'&&event.target.id==='addressSearchInput'){event.preventDefault();renderAddressResults(event.target.value);} if(event.key==='Enter'&&event.target.id==='addressDetailInput'){event.preventDefault();commitAddressSelection();} });
  document.addEventListener('submit', event => { if(event.target.id!=='storeFeedbackForm')return; event.preventDefault(); submitFeedback(event.target); });
  window.addEventListener('online', () => void retryQueuedFeedbackReports());
  if(navigator.onLine) setTimeout(() => void retryQueuedFeedbackReports(), 1600);

  const today = new Date().toLocaleDateString('sv-SE', {timeZone: 'Asia/Seoul'}), startupAd = $('#startupAd');
  let startupHistoryOpen = false;
  const openStartupAd = () => { startupAd.hidden = false; lockPage(); if (!startupHistoryOpen) { history.pushState({daedongStartup:true}, ''); startupHistoryOpen = true; } };
  const closeStartupAd = ({fromPop = false} = {}) => { if (startupAd.hidden) return; startupAd.hidden = true; const goBack = !fromPop && startupHistoryOpen && history.state?.daedongStartup; startupHistoryOpen = false; if (!layerStillOpen()) unlockPage(); if (goBack) { suppressNextModalPop(); history.back(); } };
  const entryParams = new URLSearchParams(location.search);
  const requestedSharedStoreId = entryParams.get('store');
  const requestedHeroStoreId = entryParams.get('hero');
  const startupBypassHeroStoreIds = new Set(['67a9e4f14c8c7ea4','cfde2617224f33a0']);
  const startupAdEnabled = false; // Opening-day decision: keep the recruitment startup popup disabled.
  if (startupAdEnabled && !requestedSharedStoreId && !startupBypassHeroStoreIds.has(String(requestedHeroStoreId||'')) && localStorage.getItem('hideStartup') !== today) setTimeout(openStartupAd, 600);
  installDaedongTapAction({selector: '.startup-close', activate() { closeStartupAd(); return true; }});
  installDaedongTapAction({
    selector: '#startupAd',
    activate(target, event) {
      if (event.target !== target || target.hidden) return false;
      closeStartupAd();
      return true;
    }
  });
  $('.startup-card').addEventListener('click', event => event.stopPropagation());
  $('#hideToday').addEventListener('click', event => { event.preventDefault(); event.stopPropagation(); localStorage.setItem('hideStartup', today); closeStartupAd(); });
  $('#startupDetails').addEventListener('click', event => { event.preventDefault(); event.stopPropagation(); closeStartupAd(); setTimeout(() => openModal(`<h2 id="modalTitle">${REGION_MAP_NAME} 모집·광고 안내</h2><div class="guide-list">${PROMOS.map(promo => `<button type="button">${promo.title}<br><small>${promo.desc}</small></button>`).join('')}</div>`), 60); });
  window.addEventListener('popstate', () => {
    if (document.documentElement.dataset.daedongMenuHistoryClose === '1') {
      delete document.documentElement.dataset.daedongMenuHistoryClose;
      return;
    }
    if (document.documentElement.dataset.daedongServiceHistoryClose === '1') {
      delete document.documentElement.dataset.daedongServiceHistoryClose;
      return;
    }
    if (ignoreNextPop > 0) {
      ignoreNextPop -= 1;
      return;
    }
    if (!startupAd.hidden) {
      closeStartupAd({fromPop: true});
      return;
    }
    if (!$('#modal').hidden) hardClose({fromPop: true});
  });
});

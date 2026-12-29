'use strict';

/* RC3 fixes only. Store, photo, route, brand-app, HappyOrder and banner data stay read-only. */
const RC3_ICON_SPRITE = CATEGORY_ICON_SPRITE;
const RC3_REGION_NAME = window.DAEDONG_REGION?.shortName || '여수';
const RC3_IS_GOHEUNG = window.DAEDONG_REGION?.code === 'goheung';
const RC3_PHONE_INTERNAL_URL = 'data/phone-order-runtime.json?v=channel-recovery-07-card-markers-current-contact-phone-1';
const RC3_APP_PARTICLE = Object.freeze({
  yogiyo: '요기요로',
  baemin: '배달의민족으로',
  coupang: '쿠팡이츠로',
  mukkebi: '먹깨비로',
  ddangyo: '땡겨요로',
  ondongne: '온동네로',
  direct: '가게바로주문으로'
});
const RC3_FEEDBACK_CHANNELS = Object.freeze([
  '먹깨비', '땡겨요', '온동네', '요기요', '쿠팡이츠', '배달의민족',
  '브랜드앱 상담', '전화주문 등록', '기타 확인이 필요한 기존 주문채널'
]);
const RC3_BLOCKED_PHONE_ROUTE_STORES = new Set([
  '09de7c8235046632', // 불족대가 미평점: placeholder number
  '0ad5341dc696d4f1', // 맛있는 반찬: another store's placeholder page
  '9ee73ce6168105ec'  // 더벤티 여수국동항점: another store's phone/order page
]);
const rc3RailPointers = new Map();
const rc3PhysicalMapPending = new Map();
let rc3InternalPhoneByStore = new Map();
let rc3EventsInstalled = false;
let rc3ServiceReadyRefreshInstalled = false;

function rc3RefreshRailsAfterServiceReady() {
  if (rc3ServiceReadyRefreshInstalled) return;
  const ready = window.daedongStoreServiceInfo?.ready;
  if (!ready || typeof ready.then !== 'function') return;
  rc3ServiceReadyRefreshInstalled = true;
  Promise.resolve(ready).then(() => {
    window.requestAnimationFrame(() => {
      if (typeof fxRenderRails === 'function') fxRenderRails();
    });
  }).catch(error => console.error('store-service-rail-refresh-failed', error));
}

window.addEventListener('daedong-store-service-ready', () => {
  window.requestAnimationFrame(() => {
    if (typeof fxRenderRails === 'function') fxRenderRails();
  });
});

function rc3Icon(id, className = 'category-color-icon') {
  return `<svg class="${className}" aria-hidden="true"><use href="${RC3_ICON_SPRITE}#${id}"></use></svg>`;
}

function rc3CategoryIconId(name) {
  const value = String(name || '');
  if (value === '전체') return 'all';
  if (/마라|양꼬치/.test(value)) return 'mala';
  if (/치킨|닭/.test(value)) return 'chicken';
  if (/피자/.test(value)) return 'pizza';
  if (/중식|짜장|짬뽕/.test(value)) return 'chinese';
  if (/분식.*도시락|도시락.*분식/.test(value)) return 'lunchbox';
  if (/분식|떡볶이/.test(value)) return 'snack';
  if (/족발|보쌈/.test(value)) return 'pork';
  if (/회|해산물|초밥|선어|수산/.test(value)) return 'seafood';
  if (/국밥|찜|탕|찌개|조림/.test(value)) return 'stew';
  if (/면|국수|냉면|우동|라멘/.test(value)) return 'noodles';
  if (/고기|구이|삼겹|갈비/.test(value)) return 'grill';
  if (/돈가스|돈까스|일식/.test(value)) return 'japanese';
  if (/카페|디저트|빙수|아이스크림|커피/.test(value)) return 'dessert';
  if (/야식|주점|술집/.test(value)) return 'night';
  if (/햄버거|버거|샌드위치|토스트|핫도그/.test(value)) return 'burger';
  if (/반찬/.test(value)) return 'banchan';
  if (/베이커리|빵|떡/.test(value)) return 'bakery';
  if (/한식/.test(value)) return 'korean';
  return 'other';
}

fxCategoryMarkup = function rc3CategoryMarkup(name) {
  return categoryButtonMarkup(name);
};

renderCategories = renderCategoryGrid;

allCategoriesModal = function rc3AllCategoriesModal() {
  const names = ['전체', ...categories.filter(name => name !== '전체')];
  openModal(`<section class="category-modal"><h2 id="modalTitle">전체 음식 카테고리</h2><div class="all-category-list rc3-category-list">${names.map(name => `<button type="button" data-modal-cat="${escapeHtml(name)}">${rc3Icon(rc3CategoryIconId(name), 'category-modal-color-icon')}<b>${escapeHtml(name)}</b></button>`).join('')}</div></section>`);
  requestAnimationFrame(() => {
    const card = $('#modal .modal-card');
    const list = $('#modal .rc3-category-list');
    if (card) card.scrollTop = 0;
    if (list) list.scrollTop = 0;
  });
};

function rc3ShowAllOnHome({close = false} = {}) {
  const pageScroll = window.scrollY;
  state.query = '';
  state.category = '전체';
  state.brandId = '';
  const search = $('#mainSearch');
  if (search) search.value = '';
  const clear = $('#clearMainSearch');
  if (clear) clear.hidden = true;
  if (close) hardClose();
  renderStores({resetCount: true});
  requestAnimationFrame(() => window.scrollTo(0, pageScroll));
}

const RC3_CARD_PRIMARY_CHANNELS = Object.freeze([
  ['direct', 'directOrder'],
  ['brand', 'brandApp'],
  ['mukkebi', 'mukkebi'],
  ['ddangyo', 'ddangyo'],
  ['ondongne', 'ondongne'],
  ['phone', 'phoneOrder'],
  ['baemin', 'baemin'],
  ['coupang', 'coupangEats'],
  ['yogiyo', 'yogiyo']
]);

// The first catalog can omit short links. Use the checked menu snapshot until detail loads.
const RC3_CARD_APP_BITS = Object.freeze({baemin:1, coupang:2, yogiyo:4});
const RC3_CARD_APP_FLAGS = JSON.parse(globalThis.document?.getElementById?.('card-order-apps')?.textContent || '{}');

function rc3CardChannelFallback(store, key) {
  if (key === 'phone' && RC3_BLOCKED_PHONE_ROUTE_STORES.has(String(store?.id || ''))) return null;
  if (key === 'phone' && fxPhoneByStore.has(String(store?.id || ''))) {
    return {key, name: APP_META[key]?.label || key};
  }
  if (['baemin', 'coupang', 'yogiyo'].includes(key) && !store?.__secureDetailReady &&
      Object.hasOwn(RC3_CARD_APP_FLAGS, store?.id)) {
    if (storeRouteIsBlocked(store, key) || !(RC3_CARD_APP_FLAGS[store.id] & RC3_CARD_APP_BITS[key])) return null;
    return {key, name: APP_META[key]?.label || key};
  }
  if (!storeHasChannel(store, key)) return null;
  return {key, name: APP_META[key]?.label || key};
}

function rc3PrimaryCardChannels(store) {
  const channels = resolveStoreChannels(store);
  const primary = {...channels.primaryOrder, ...channels.externalOrder};
  if (!primary.brandApp) primary.brandApp = routeFor(store, 'brand') || null;
  return RC3_CARD_PRIMARY_CHANNELS
    .map(([key, field]) => ({key, channel: primary[field] || rc3CardChannelFallback(store, key)}))
    .filter(item => Boolean(item.channel));
}

function rc3PrimaryChannelIcon(key, channel, className) {
  const cls = escapeHtml(className);
  if (Object.hasOwn(RC3_EXTERNAL_ORDER_LOGOS, key)) {
    const label = escapeHtml(APP_META[key].label);
    return `<img class="${cls}" src="${RC3_EXTERNAL_ORDER_LOGOS[key]}" alt="${label}" title="${label}" width="24" height="24">`;
  }
  if (key === 'brand') {
    if (channel?.icon) return `<img class="${cls}" src="${escapeHtml(mobilePhotoPath(channel.icon))}" alt="브랜드앱" title="브랜드앱">`;
    return `<svg class="${cls} rc3-order-channel-svg" role="img" aria-label="브랜드앱"><use href="assets/ui/ui-icons.svg#store"></use></svg>`;
  }
  if (key === 'phone') return `<img class="${cls}" src="assets/ui/phone.svg" alt="전화주문" title="전화주문">`;
  return appIcon(key, className);
}

function rc3PrimaryCardIcons(store, className = 'rail-channel-icon') {
  return rc3PrimaryCardChannels(store)
    .map(({key, channel}) => rc3PrimaryChannelIcon(key, channel, className))
    .join('');
}

miniRoutes = function rc3MiniRoutes(store) {
  return rc3PrimaryCardIcons(store, 'miniapp-icon');
};

function rc3RailCard(store, spec) {
  const distance=spec?.kind==='near'&&Number.isFinite(store.distance)?`약 ${store.distance<1?`${Math.round(store.distance*1000)}m`:`${store.distance.toFixed(1)}km`}`:'';
  const locationLabel=spec?.kind==='near'?(distance||store.proximityLabel||''):'';
  const channelIcons=rc3PrimaryCardIcons(store);
  return `<article class="rail-card" data-rail-card-store="${escapeHtml(store.id)}" data-rc3-rail-open="${escapeHtml(store.id)}"><button type="button" class="rail-card-open rc3-rail-card-open glass-action">${fxCardPhoto(store)}<span class="rail-card-copy"><h3>${escapeHtml(store.name)}</h3><p>${locationLabel?`${escapeHtml(locationLabel)} · `:''}${escapeHtml(store.area || RC3_REGION_NAME)} · ${escapeHtml(store.cat)}</p></span></button><footer><span class="rail-channel-icons" aria-label="이용 가능한 주문방법">${channelIcons||'<span class="rail-method">주문방법 확인</span>'}</span></footer></article>`;
}
let rc3RailRenderVersion = 0;
let rc3CancelDeferredRail = null;
fxRenderRails = function rc3RenderRails() {
  const root = $('#recommendRails');
  if (!root) return;
  const version = ++rc3RailRenderVersion;
  rc3CancelDeferredRail?.();
  rc3CancelDeferredRail = null;
  if (window.__daedongDeferRailRender) return;
  if (state.category !== '전체' || state.query || state.brandId) {
    root.hidden = true;
    root.innerHTML = '';
    root.removeAttribute('aria-busy');
    return;
  }
  root.hidden = false;
  root.setAttribute('aria-busy', 'true');
  const staging = document.createElement('div');
  const globallyUsed = new Set();
  const useCounts = new Map();
  const recentLeads = [];
  const specs = fxSelectedRails();
  let index = 0;
  const renderNext = () => {
    if (version !== rc3RailRenderVersion || window.__daedongDeferRailRender) return;
    rc3CancelDeferredRail = fxDeferCoveredHomeWork(() => {
      rc3CancelDeferredRail = null;
      renderNext();
    });
    if (rc3CancelDeferredRail) return;
    const spec = specs[index++];
    if (!spec) {
      staging.querySelectorAll('p').forEach(node => {
        if (node.textContent.trim() === '추천 가게를 확인 중입니다.') node.remove();
      });
      fxCommitRailsWithoutMovingActiveList(root, staging);
      return;
    }
    try {
      const rankedStores = fxRankStores(spec);
      const diversifiedCards = rc2DiversifyRailLead(
        sortStoresByBusinessStatus(rc2RailCandidates(spec, globallyUsed, 8, useCounts, rankedStores)),
        recentLeads
      );
      const cards = rc2ApplyManagedRegionPriority(diversifiedCards, spec, 8, rankedStores);
      if (cards[0]) {
        recentLeads.push(cards[0]);
        if (recentLeads.length > 3) recentLeads.shift();
      }
      const allCandidates = rankedStores;
      staging.insertAdjacentHTML('beforeend', `<section class="recommend-rail" data-rail="${spec.id}"><header class="recommend-rail-head"><div><h2>${escapeHtml(spec.title)}</h2><p>${escapeHtml(spec.desc)}</p></div>${allCandidates.length > cards.length ? `<button type="button" data-rail-more="${spec.id}">이 추천 가게 더보기</button>` : ''}</header><div class="recommend-track" data-rc3-rail-track="${spec.id}">${cards.map(store=>rc3RailCard(store,spec)).join('') || '<p class="empty">현재 표시할 추천 가게가 없습니다.</p>'}</div></section>`);
    } catch (error) {
      console.error('recommendation-render-failed', error);
      if (!staging.children.length) {
        const fallback = (Array.isArray(stores) ? stores : []).slice(0, 8).map(store => rc3RailCard(store, {kind: 'fallback'})).join('');
        staging.innerHTML = `<section class="recommend-rail" data-rail="fallback"><header class="recommend-rail-head"><div><h2>오늘의 추천</h2><p>현재 확인 가능한 ${escapeHtml(RC3_REGION_NAME)} 가게</p></div></header><div class="recommend-track">${fallback || '<p class="empty">가게 정보를 다시 불러와 주세요.</p>'}</div></section>`;
      }
    }
    // Compose before the atomic commit so adverts cannot move an active list later.
    if (index === 1 || index === 3) staging.insertAdjacentHTML('beforeend', window.daedongLocalServices?.card(index === 1 ? 0 : 1, 'recommendations') || '');
    window.setTimeout(renderNext, 0);
  };
  window.setTimeout(renderNext, 0);
};

renderStores = function rc3RenderStores(options = {}) {
  fxOriginalRenderStores(options);
  if (state.category === '전체' && !state.query && !state.brandId) $('#recommendSection h2').textContent = '가게목록';
  $('#loadMoreBtn').textContent = '더보기';
  fxRenderRails();
  rc2ScrubCustomerCounts($('#app'));
};

function rc3Digits(value) {
  return String(value || '').replace(/[^0-9]/g, '');
}

function rc3VerifiedPhone(store) {
  const mapped = rc3InternalPhoneByStore.get(String(store?.id));
  const digits = rc3Digits(mapped?.phone || store?.phone);
  const valid = /^02\d{7,8}$/.test(digits)
    || /^0(?:3[1-3]|4[1-4]|5[1-5]|6[1-4])\d{7,8}$/.test(digits)
    || /^050[2-8]\d{7,8}$/.test(digits)
    || /^01[016789]\d{7,8}$/.test(digits)
    || /^070\d{8}$/.test(digits)
    || /^1[568]\d{6}$/.test(digits);
  return valid ? digits : '';
}

function rc3FormatPhone(value) {
  const digits = rc3Digits(value);
  if (/^02\d{7,8}$/.test(digits)) return digits.replace(/^(02)(\d{3,4})(\d{4})$/, '$1-$2-$3');
  if (/^050[2-8]\d{7,8}$/.test(digits)) return digits.replace(/^(050[2-8])(\d{3,4})(\d{4})$/, '$1-$2-$3');
  if (/^01[016789]\d{7,8}$/.test(digits) || /^070\d{8}$/.test(digits)) return digits.replace(/^(\d{3})(\d{3,4})(\d{4})$/, '$1-$2-$3');
  return digits.replace(/^(\d{3})(\d{3,4})(\d{4})$/, '$1-$2-$3');
}

function rc3SamePhysicalPlace(left, right) {
  if (!left || !right) return false;
  if ([left.lat, left.lng, right.lat, right.lng].every(Number.isFinite)) {
    return haversine({lat: left.lat, lng: left.lng}, {lat: right.lat, lng: right.lng}) <= 0.05;
  }
  const leftAddress = normalize(left.address || '');
  const rightAddress = normalize(right.address || '');
  return Boolean(leftAddress && rightAddress && leftAddress === rightAddress);
}

function rc3VerifiedPhysicalMap(store) {
  const ownAudit = rc2NaverByStore.get(String(store?.id));
  // A reviewed alias permits this exact place, never a later changed link.
  if (ownAudit?.place_id) return rc2NaverAuditMatches(store) ? {
    key: 'naver', name: '네이버지도',
    url: 'https://map.naver.com/p/entry/place/' + ownAudit.place_id
  } : null;
  const url = safeHref(store?.naverMap || '');
  if (url === '#') return null;
  if (ownAudit?.status === 'verified') return {key: 'naver', name: '네이버지도', url};
  if (store?.__verifiedPhysicalMapSource) return {key: 'naver', name: '네이버지도', url};
  return null;
}

async function rc3RecoverVerifiedPhysicalMap(store) {
  const id = String(store?.id || '');
  if (!id || rc3VerifiedPhysicalMap(store) || rc3PhysicalMapPending.has(id)) return rc3PhysicalMapPending.get(id);
  const phone = rc3VerifiedPhone(store);
  if (!phone) return null;
  const candidates = stores
    .filter(candidate => String(candidate.id) !== id)
    .filter(candidate => rc3Digits(rc3InternalPhoneByStore.get(String(candidate.id))?.phone) === phone)
    .filter(candidate => rc2NaverByStore.get(String(candidate.id))?.status === 'verified')
    .filter(candidate => {
      if (![store.lat, store.lng, candidate.lat, candidate.lng].every(Number.isFinite)) return true;
      return rc3SamePhysicalPlace(store, candidate);
    });
  if (!candidates.length) return null;
  const pending = (async () => {
    for (const candidate of candidates) {
      try {
        await window.daedongSecureStoreDetail?.enrich?.(candidate, normalizedStore);
      } catch (error) {
        console.warn('physical-map-candidate-load-failed', candidate.id, error);
        continue;
      }
      if (rc3VerifiedPhone(candidate) !== phone || !rc3SamePhysicalPlace(store, candidate)) continue;
      const verifiedMap = rc3VerifiedPhysicalMap(candidate);
      if (!verifiedMap) continue;
      store.naverMap = verifiedMap.url;
      store.__verifiedPhysicalMapSource = String(candidate.id);
      const activeDetail = $('#modalContent .store-detail');
      if (activeDetail?.dataset.storeId === id) rc3EnhanceStoreDetail(store);
      return verifiedMap;
    }
    return null;
  })().finally(() => rc3PhysicalMapPending.delete(id));
  rc3PhysicalMapPending.set(id, pending);
  return pending;
}

fxPhoneStores = function rc3PhoneStores(category = '추천') {
  let list = stores
    .filter(fxVisible)
    .map(store => ({
      store,
      phoneOrder: resolveStoreChannels(store).primaryOrder.phoneOrder,
      hasPhoneMarker: fxPhoneByStore.has(String(store.id)) && !RC3_BLOCKED_PHONE_ROUTE_STORES.has(String(store.id))
    }))
    .filter(item => Boolean(item.phoneOrder || item.hasPhoneMarker));
  if (category !== '추천') list = list.filter(item => storeMatchesCategory(item.store, category));
  return applyCategoryPriorityOverrides(list.sort((a, b) => (fxDistance(a.store) ?? 999) - (fxDistance(b.store) ?? 999) || a.store.name.localeCompare(b.store.name, 'ko')), category);
};

fxOpenPhoneDirectory = function rc3OpenPhoneDirectory(category = '추천', searchQuery = '') {
  const all = fxPhoneStores();
  const cats = categoriesFromStores(all.map(item => item.store));
  const list = fxPhoneStores(category);
  if (!$('#modal')?.hidden && $('#modalContent .phone-order-sheet')) rc2ReplaceModal();
  const chips = `<nav class="app-browser-category-chips"><button type="button" data-phone-category="추천" class="${category === '추천' ? 'active' : ''}">추천</button>${cats.map(cat => `<button type="button" data-phone-category="${escapeHtml(cat)}" class="${category === cat ? 'active' : ''}">${escapeHtml(cat)}</button>`).join('')}</nav>`;
  const cards = list.map(({store, phoneOrder}) => {
    const content = `${fxCardPhoto(store)}<span><strong>${escapeHtml(store.name)}</strong><small>${escapeHtml(store.area || RC3_REGION_NAME)} · ${escapeHtml(store.cat)}</small></span><b>›</b>`;
    return phoneOrder?.url
      ? `<a class="phone-order-card glass-action" href="${escapeHtml(phoneOrder.url)}" target="_blank" rel="noopener" data-phone-route-store-id="${escapeHtml(store.id)}"${fxChannelStoreSearchAttrs(store)}>${content}</a>`
      : `<button type="button" class="phone-order-card glass-action" data-phone-store-id="${escapeHtml(store.id)}"${fxChannelStoreSearchAttrs(store)}>${content}</button>`;
  }).join('');
  openModal(`<section class="phone-order-sheet" data-channel-search-root><h2 id="modalTitle">전화주문 가능한 가게</h2><p>가게를 선택해도 전화가 자동으로 걸리지 않습니다.<br>전화번호 또는 확인된 전화주문 페이지를 확인한 뒤 전화해 주세요.</p>${fxChannelSearchMarkup(list.length, searchQuery)}${chips}${rc2SelectedCategoryMarkup(category)}<div class="phone-order-list">${cards || '<p class="empty">확인 가능한 전화주문 경로가 없습니다.</p>'}</div>${fxChannelSearchEmptyMarkup()}</section>`);
  rc2RevealSelectedCategory();
  fxActivateChannelSearch(searchQuery);
};

fxOpenPhoneConfirm = async function rc3OpenPhoneConfirm(id) {
  const store = fxStoreById(id);
  if (!store || RC3_BLOCKED_PHONE_ROUTE_STORES.has(String(id))) return;
  let phone = rc3VerifiedPhone(store);
  if (!phone && fxPhoneByStore.has(String(id))) {
    try {
      await window.daedongSecureStoreDetail?.enrich?.(store, normalizedStore);
      phone = rc3VerifiedPhone(store);
    } catch (error) {
      console.warn('phone-confirm-detail-load-failed', id, error);
    }
  }
  if (!phone) return;
  openModal(`<section class="phone-order-confirm" data-store-id="${escapeHtml(store.id)}"><h2 id="modalTitle">${escapeHtml(store.name)} 전화주문</h2><div class="phone-confirm-photo">${fxCardPhoto(store)}</div><p>${escapeHtml(store.area || RC3_REGION_NAME)} · ${escapeHtml(store.cat)}</p>${rc3PopupUtilityLinks(store)}<p>가게를 선택해도 전화가 자동으로 걸리지 않습니다.<br>전화번호를 확인한 뒤 전화 걸기 버튼을 눌러주세요.</p><p class="verified-phone-number">${escapeHtml(rc3FormatPhone(phone))}</p><div class="phone-confirm-actions"><a class="phone-call-link" data-rc3-final-phone href="tel:${escapeHtml(phone)}">전화 걸기</a><button class="phone-cancel" type="button" data-phone-cancel>취소</button></div></section>`);
  $('#modal').dataset.activeStoreId = store.id;
  history.replaceState({...history.state, storeId: String(store.id)}, '');
};

const RC3_EXTERNAL_ORDER_LOGOS = Object.freeze({
  yogiyo: 'assets/order-app-icons/yogiyo.png',
  coupang: 'assets/order-app-icons/coupang-app-store.png',
  baemin: 'assets/order-app-icons/baemin.png'
});

const RC3_BONJUK_DELIVERY_DETAILS = {
  // 땡겨요 매장 배달 탭 화면, 2026-12-07.
  ddangyo: {storeUrl: 'https://fdofd.ddangyo.com/gateway1.html?rjs5z3f', minimum: 12000, minimumCheckedAt: '2026-12-07'},
  // 배민 매장 안내와 배달 주문 요약, 2026-11-17.
  baemin: {storeUrl: 'https://s.baemin.com/M7000nheWE3mG', minimum: 20000, minimumCheckedAt: '2026-11-17', hoursCheckedAt: '2026-11-17',
    weekday: '09:30~19:40', saturday: '09:30~19:40', sunday: '휴무'},
  // 요기요 매장 정규 일정, 2026-12-07.
  yogiyo: {storeUrl: 'https://ws.yogiyo.co.kr/mhyg8c', hoursCheckedAt: '2026-12-07',
    weekday: '09:30~20:40', saturday: '09:30~20:30', sunday: '휴무'}
};
const RC3_DELIVERY_DETAIL_APPS = ['baemin', 'coupang', 'mukkebi', 'ddangyo', 'yogiyo'];
const RC3_ORDER_FACT_DATE = new Intl.DateTimeFormat('ko-KR', {timeZone: 'Asia/Seoul', dateStyle: 'medium'});

const RC3_DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const RC3_APP_NAMES = {baemin:'배민', coupang:'쿠팡이츠', yogiyo:'요기요', ddangyo:'땡겨요', mukkebi:'먹깨비'};
function rc3KoreanDay(at = Date.now()) {
  const date = new Date(at + 9 * 3600000);
  return {index: date.getUTCDay(), nth: Math.ceil(date.getUTCDate() / 7),
    minute: date.getUTCHours() * 60 + date.getUTCMinutes()};
}
function rc3StoreOrderDetails(store, key, at = Date.now()) {
  const channel = routeFor(store, key);
  const appFacts = channel?.deliveryConditions;
  const baseline = store?.id === 'ba870ddfedb99508' ? RC3_BONJUK_DELIVERY_DETAILS[key] : null;
  const pilot = baseline?.storeUrl === channel?.url ? baseline : null;
  if (!appFacts && !pilot) return null;
  const weekly = pilot?.weekday ? Object.fromEntries(RC3_DAYS.map((day, i) =>
    [day, i === 0 ? pilot.sunday : i === 6 ? pilot.saturday : pilot.weekday])) : appFacts?.weekly;
  const exceptions = appFacts?.closedSundays || [];
  const value = day => {
    if (!day.index && exceptions.includes(day.nth)) return '정기휴무';
    const label = weekly?.[RC3_DAYS[day.index]];
    return label === '휴무' ? '정기휴무' : label;
  };
  const today = rc3KoreanDay(at);
  const yesterday = value(rc3KoreanDay(at - 86400000));
  const carry = [...(yesterday || '').matchAll(/~익일 (\d\d):(\d\d)/g)]
    .find(m => today.minute < Number(m[1]) * 60 + Number(m[2]));
  const regularHours = value(today);
  const publishedHours = !weekly && appFacts?.publishedHours;
  return {
    minimum: pilot?.minimum || appFacts?.minimum,
    minimumCheckedAt: pilot?.minimum ? pilot.minimumCheckedAt : appFacts?.minimumCheckedAt,
    hours: regularHours || publishedHours || null, weekly, exceptions, closedPublicHolidays: appFacts?.closedPublicHolidays === true,
    day: '일월화수목금토'[today.index], carry: carry ? carry[1] + ':' + carry[2] : '',
    hoursCheckedAt: weekly ? pilot?.hoursCheckedAt || appFacts?.weeklyCheckedAt : appFacts?.publishedHoursCheckedAt,
    recordedHoursOnly: Boolean(publishedHours)
  };
}

function rc3WeekMarkup(store) {
  const today = rc3KoreanDay().index;
  const cards = RC3_DELIVERY_DETAIL_APPS.map(key => {
    const facts = rc3StoreOrderDetails(store, key);
    if (!facts?.weekly && !facts?.recordedHoursOnly) return '';
    const rows = [1,2,3,4,5,6,0].map(i => {
      const label = i === today ? facts.hours : facts.weekly?.[RC3_DAYS[i]];
      return '<div' + (i === today ? ' aria-current="date"' : '') + '><dt>' +
        '일월화수목금토'[i] + '요일</dt><dd>' + escapeHtml(label === '휴무' ? '정기휴무' : label || '미확인') + '</dd></div>';
    }).join('');
    const note = facts.exceptions.length ? '<p>매월 ' + facts.exceptions.map(i => i + '번째').join('·') + ' 일요일 휴무</p>' : '';
    const content = facts.weekly ? '<dl>' + rows + '</dl>' + note +
      (facts.closedPublicHolidays ? '<p>법정공휴일 휴무</p>' : '') :
      '<p>확인 당시 ' + escapeHtml(facts.hours) + ' · 요일 미확인</p>';
    return '<section data-week-app="' + key + '"><strong>' + RC3_APP_NAMES[key] + '</strong><small>' +
      escapeHtml(rc3OrderFactDate(facts.hoursCheckedAt)) + '</small>' + content + '</section>';
  }).join('');
  return cards ? '<details class="rc3-week"><summary>주문앱별 요일 영업시간</summary>' + cards +
    '<p>시간표가 확인된 앱만 표시합니다. 임시 휴무와 실제 주문 가능 여부는 앱에서 확인해 주세요.</p></details>' : '';
}

function rc3HoursLine(details) {
  if (details?.recordedHoursOnly) return '영업시간 기록 ' + details.hours + ' · 요일 미확인';
  const prefix = details?.carry ? '전날 영업 ' + details.carry + '까지 · ' : '';
  return prefix + (details?.weekly ? details.day + '요일 영업시간 ' : '영업시간 ') + (details?.hours || '미확인') +
    (details?.closedPublicHolidays ? ' · 법정공휴일 휴무' : '');
}

function rc3OrderFactDate(value) {
  const date = Date.parse(value);
  return Number.isFinite(date) ? ' · ' + RC3_ORDER_FACT_DATE.format(date) + ' 확인' : '';
}

function rc3OrderConditionLines(details) {
  const minimum = details?.minimum;
  return [
    {text: '배달 최소 ' + (Number.isSafeInteger(minimum) && minimum > 0 ? minimum.toLocaleString('ko-KR') + '원' : '미확인'),
      title: '배달 최소주문금액' + rc3OrderFactDate(details?.minimumCheckedAt)},
    {text: rc3HoursLine(details),
      title: (details?.recordedHoursOnly ? '확인 당시 주문시간' : '오늘 정규 주문시간') +
        rc3OrderFactDate(details?.hoursCheckedAt)}
  ];
}

function rc3StoreOrderDetailsMarkup(store, key) {
  const {hostname, search} = window.location;
  const showConditions = hostname === 'preview.daedongmap.com' || new URLSearchParams(search).get('menu-review') === '1';
  if (!RC3_DELIVERY_DETAIL_APPS.includes(key) || !showConditions) return '';
  const details = rc3StoreOrderDetails(store, key);
  return '<small class="rc3-store-order-details" data-store-order-details="' + key + '">' +
    rc3OrderConditionLines(details).map(line =>
      '<span title="' + escapeHtml(line.title) + '">' + escapeHtml(line.text) + '</span>').join('') + '</small>';
}

function rc3CommunityOrderRoute(store, route) {
  const details = rc3StoreOrderDetailsMarkup(store, route.key);
  const markup = routeLink(route, 'local-order-route', details);
  if (!details || markup.includes(details)) return markup;
  // An active mobile web view may still have the older two-argument link renderer.
  const template = document.createElement('template');
  template.innerHTML = markup;
  template.content.querySelector("a.detail-route > span")?.insertAdjacentHTML("beforeend", details);
  return template.innerHTML;
}

function rc3RouteButton(store, route) {
  if (Object.hasOwn(RC3_EXTERNAL_ORDER_LOGOS, route.key)) {
    const lat = Number.isFinite(Number(store?.lat)) ? String(store.lat) : '';
    const lng = Number.isFinite(Number(store?.lng)) ? String(store.lng) : '';
    return `<button type="button" class="detail-route external-text-route" data-rc3-external-route="${escapeHtml(route.key)}" data-rc3-external-href="${escapeHtml(safeHref(route.url))}" data-store-id="${escapeHtml(store.id)}" data-store-lat="${escapeHtml(lat)}" data-store-lng="${escapeHtml(lng)}" onclick="return window.daedongActivateExternalOrderRouteFallback ? window.daedongActivateExternalOrderRouteFallback(this, event) : false"><span class="rc3-order-app-name"><img class="detail-route-icon" src="${RC3_EXTERNAL_ORDER_LOGOS[route.key]}" width="32" height="32" alt=""><span>${escapeHtml(route.name)}${rc3StoreOrderDetailsMarkup(store, route.key)}</span></span><b>›</b></button>`;
  }
  return `<a class="detail-route" href="${escapeHtml(route.url)}" target="_blank" rel="noopener" data-route-key="${escapeHtml(route.key)}">${appIcon(route.key, 'detail-route-icon')}<span>${escapeHtml(route.name)}</span><b>›</b></a>`;
}

function resolveStoreChannels(store) {
  const safeStore = store && typeof store === 'object' ? store : {};
  const route = key => routeFor(safeStore, key) || null;
  const phone = rc3VerifiedPhone(safeStore);
  const phoneRoute = route('phone');
  const phoneOrder = phone && !RC3_BLOCKED_PHONE_ROUTE_STORES.has(String(safeStore.id))
    ? {key: 'phone', name: '전화주문', phone, url: `tel:${phone}`}
    : phoneRoute && !RC3_BLOCKED_PHONE_ROUTE_STORES.has(String(safeStore.id))
      ? phoneRoute
      : null;
  return {
    utilities: {
      naverMap: rc3VerifiedPhysicalMap(safeStore),
      localGiftApp: route('chak')
    },
    primaryOrder: {
      directOrder: route('direct'),
      brandApp: fxBrandByStore.get(String(safeStore.id)) || null,
      mukkebi: route('mukkebi'),
      ddangyo: route('ddangyo'),
      ondongne: route('ondongne'),
      naverOrder: route('naver_order'),
      phoneOrder
    },
    externalOrder: {
      yogiyo: route('yogiyo'),
      coupangEats: route('coupang'),
      baemin: route('baemin')
    },
    happyOrder: fxHappyByStore.get(String(safeStore.id)) || null
  };
}
globalThis.resolveStoreChannels = resolveStoreChannels;

function rc3PopupUtilityLinks(store, {includeChak = true} = {}) {
  const channels = resolveStoreChannels(store);
  const utilities = [
    channels.utilities.naverMap,
    includeChak ? channels.utilities.localGiftApp : null
  ].filter(Boolean);
  if (!utilities.length) return '';
  const links = utilities.map(item => {
    const isNaver = item.key === 'naver';
    const label = isNaver ? '네이버지도' : 'CHAK 지역상품권앱';
    const icon = isNaver ? '🗺️' : '💳';
    return `<a class="detail-quick-link" data-detail-only="${escapeHtml(item.key)}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener"><span class="quick-icon">${icon}</span><span>${label}</span></a>`;
  }).join('');
  return `<div class="detail-quick-links popup-utility-links${utilities.length === 1 ? ' single' : ''}" aria-label="가게 이용 정보">${links}</div>`;
}

function rc3SetInlineOrderMethods(trigger, open) {
  const wrap = trigger?.closest('.store-other-wrap');
  const panel = wrap?.querySelector('[data-rc3-inline-order-methods]');
  if (!trigger || !panel) return false;
  panel.hidden = !open;
  trigger.setAttribute('aria-expanded', String(open));
  const label = trigger.querySelector('span');
  const arrow = trigger.querySelector('b');
  if (label) label.textContent = open ? '다른 주문방법 닫기' : String(trigger.dataset.rc3OrderMethodsLabel || '다른 주문방법 보기');
  if (arrow) arrow.textContent = open ? '⌃' : '›';
  return true;
}

function rc3OpenOrderMethods(store, trigger) {
  if (!store || !trigger) return false;
  const panel = trigger.closest('.store-other-wrap')?.querySelector('[data-rc3-inline-order-methods]');
  if (!panel) return false;
  return rc3SetInlineOrderMethods(trigger, panel.hidden);
}

function rc3RestoreInlineOrderMethodsOpen(detail = $('#modalContent .store-detail')) {
  const trigger = detail?.querySelector?.('[data-rc3-other-methods]');
  if (!trigger) return false;
  return rc3SetInlineOrderMethods(trigger, true);
}
window.daedongRestoreInlineOrderMethodsOpen = rc3RestoreInlineOrderMethodsOpen;

let rc3PendingOrderMethodsRestoreTimer = 0;
function rc3SchedulePendingOrderMethodsRestore(attempt = 0) {
  let hasReturnToken = false;
  try { hasReturnToken = new URL(location.href).searchParams.has('__ddret'); } catch {}
  if (!hasReturnToken) return;
  clearTimeout(rc3PendingOrderMethodsRestoreTimer);
  if (window.daedongRestoreOpenInlineOrderMethodsFromPendingState?.()) return;
  if (attempt >= 50) return;
  rc3PendingOrderMethodsRestoreTimer = setTimeout(
    () => rc3SchedulePendingOrderMethodsRestore(attempt + 1),
    100
  );
}
rc3SchedulePendingOrderMethodsRestore();
window.addEventListener('pageshow', () => rc3SchedulePendingOrderMethodsRestore(), true);
window.addEventListener('focus', () => rc3SchedulePendingOrderMethodsRestore(), true);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') rc3SchedulePendingOrderMethodsRestore();
}, true);

function rc3CloseInlineOrderMethods(closeButton, event) {
  const trigger = closeButton?.closest('.store-other-wrap')?.querySelector('[data-rc3-other-methods]');
  if (!trigger) return false;
  event?.preventDefault?.();
  event?.stopImmediatePropagation?.();
  return rc3SetInlineOrderMethods(trigger, false);
}
window.daedongCloseInlineOrderMethods = rc3CloseInlineOrderMethods;

function rc3OrderMethodsMode(channels) {
  const primary = channels?.primaryOrder || {};
  const external = channels?.externalOrder || {};
  const hasLocalOrderApp = [primary.directOrder, primary.mukkebi, primary.ddangyo, primary.ondongne, primary.naverOrder].some(Boolean);
  const externalKeys = [
    ['yogiyo', external.yogiyo],
    ['coupang', external.coupangEats],
    ['baemin', external.baemin]
  ].filter(([, route]) => Boolean(route)).map(([key]) => key);
  const singleExternalKey = !hasLocalOrderApp && externalKeys.length === 1 && externalKeys[0] === 'yogiyo'
    ? 'yogiyo'
    : '';
  return {
    hasExternal: externalKeys.length > 0,
    singleExternalKey,
    label: singleExternalKey ? '요기요로 주문하기' : '다른 주문방법 보기'
  };
}

function rc3ActivateOrderMethodsTrigger(trigger, event) {
  const store = fxStoreById(trigger?.dataset.rc3OtherMethods || $('#modal')?.dataset.activeStoreId);
  if (!store) return false;
  event?.preventDefault();
  event?.stopImmediatePropagation();
  // Cancel an older external-app restore before it can rebuild this same store
  // detail after the customer's completed tap. This only invalidates async
  // work; it does not replace the current DOM, URL, or history entry.
  window.daedongInvalidatePendingReturnRestores?.();
  const singleExternalKey = String(trigger?.dataset.rc3SingleExternal || '');
  if (singleExternalKey) {
    rc3LaunchExternalOrderRoute(store, singleExternalKey, trigger);
  } else {
    // Keep the same store-detail DOM and native hit-test surface. Replacing the
    // modal, history entry, or document after close is what repeatedly leaves
    // Samsung Kakao WebView with visible pixels but an untappable button.
    rc3OpenOrderMethods(store, trigger);
    setTimeout(() => window.daedongSettleRestoredReturnLeaseNow?.(), 0);
  }
  return true;
}
window.daedongActivateOrderMethodsTrigger = rc3ActivateOrderMethodsTrigger;

let rc3ExternalRouteActivationUntil = 0;
let rc3ExternalRouteActivationKey = '';

function rc3LaunchExternalOrderRoute(store, routeKey, sourceElement) {
  const route = store ? routeFor(store, routeKey) : null;
  const embeddedHref = safeHref(sourceElement?.dataset?.rc3ExternalHref || '');
  const href = embeddedHref !== '#' ? embeddedHref : safeHref(route?.url);
  if (href === '#') return false;
  // Leave the app list expanded in the preserved Preview document. When the
  // customer returns from one order app, the other apps stay one tap away.
  rc2RememberExternalReturn(sourceElement);
  return rc2LaunchComparedExternal(sourceElement, href);
}

function rc3ActivateExternalOrderRoute(external, event) {
  const routeKey = String(external?.dataset.rc3ExternalRoute || '');
  const storeId = String(external?.dataset.storeId || $('#modal')?.dataset.activeStoreId || '');
  const activationKey = `${storeId}:${routeKey}`;
  const store = fxStoreById(storeId);
  if (!external || !routeKey) return false;

  event?.preventDefault?.();
  event?.stopImmediatePropagation?.();
  if (Date.now() < rc3ExternalRouteActivationUntil && activationKey === rc3ExternalRouteActivationKey) return true;
  rc3ExternalRouteActivationUntil = Date.now() + 800;
  rc3ExternalRouteActivationKey = activationKey;

  // Kakao WebView can resume an external-app return with only one of
  // pointerup, touchend, or click reaching the restored route button. Treat
  // every one of those as a complete customer activation; do not require a
  // preceding pointerdown timestamp that may have been lost during resume.
  window.daedongInvalidatePendingReturnRestores?.();
  return rc3LaunchExternalOrderRoute(store, routeKey, external);
}

function rc3ActivateExternalOrderRouteFallback(external, event) {
  return rc3ActivateExternalOrderRoute(external, event);
}
window.daedongActivateExternalOrderRouteFallback = rc3ActivateExternalOrderRouteFallback;

let rc3OrderMethodsGhostClickUntil = 0;
let rc3OrderMethodsGhostClickStoreId = '';
const rc3OrderMethodsPointers = new Map();
const rc3OrderMethodsTouches = new Map();

function rc3OrderMethodsTriggerFromEvent(event) {
  return event?.target?.closest?.('[data-rc3-other-methods]') || null;
}

function rc3ResetOrderMethodsTouchState() {
  rc3OrderMethodsPointers.clear();
  rc3OrderMethodsTouches.clear();
  rc3OrderMethodsGhostClickUntil = 0;
  rc3OrderMethodsGhostClickStoreId = '';
  rc3ExternalRouteActivationUntil = 0;
  rc3ExternalRouteActivationKey = '';
}
window.daedongResetOrderMethodsTouchState = rc3ResetOrderMethodsTouchState;

function rc3OrderMethodsGhostActive(storeId) {
  return Date.now() < rc3OrderMethodsGhostClickUntil
    && String(storeId || '') === rc3OrderMethodsGhostClickStoreId;
}

function rc3MarkOrderMethodsActivation(storeId) {
  rc3OrderMethodsGhostClickUntil = Date.now() + 800;
  rc3OrderMethodsGhostClickStoreId = String(storeId || '');
}

function rc3ActivateOrderMethodsFallback(trigger, event) {
  const storeId = String(trigger?.dataset.rc3OtherMethods || '');
  if (rc3OrderMethodsGhostActive(storeId)) {
    event?.preventDefault?.();
    event?.stopImmediatePropagation?.();
    return false;
  }
  rc3MarkOrderMethodsActivation(storeId);
  return rc3ActivateOrderMethodsTrigger(trigger, event);
}
window.daedongActivateOrderMethodsFallback = rc3ActivateOrderMethodsFallback;

function rc3OnOrderMethodsPointerDown(event) {
  if (event.pointerType !== 'touch' || event.isPrimary === false) return;
  const trigger = rc3OrderMethodsTriggerFromEvent(event);
  if (!trigger) return;
  rc3OrderMethodsPointers.set(event.pointerId, {
    trigger,
    storeId: String(trigger.dataset.rc3OtherMethods || ''),
    x: event.clientX,
    y: event.clientY,
    moved: false
  });
}

function rc3OnOrderMethodsPointerMove(event) {
  const state = rc3OrderMethodsPointers.get(event.pointerId);
  if (!state) return;
  if (Math.hypot(event.clientX - state.x, event.clientY - state.y) > 10) state.moved = true;
}

function rc3OnOrderMethodsPointerCancel(event) {
  rc3OrderMethodsPointers.delete(event.pointerId);
}

function rc3OnOrderMethodsPointerUp(event) {
  const state = rc3OrderMethodsPointers.get(event.pointerId);
  if (!state) return;
  rc3OrderMethodsPointers.delete(event.pointerId);
  if (event.pointerType !== 'touch' || state.moved || rc3OrderMethodsGhostActive(state.storeId)) return;

  const eventTrigger = rc3OrderMethodsTriggerFromEvent(event);
  const trigger = eventTrigger?.dataset.rc3OtherMethods === state.storeId
    ? eventTrigger
    : state.trigger?.isConnected
      ? state.trigger
      : [...document.querySelectorAll('[data-rc3-other-methods]')]
          .find(node => node.dataset.rc3OtherMethods === state.storeId);
  if (!trigger) return;

  rc3MarkOrderMethodsActivation(state.storeId);
  rc3ActivateOrderMethodsTrigger(trigger, event);
}

function rc3TouchByIdentifier(list, identifier) {
  return [...(list || [])].find(touch => touch.identifier === identifier) || null;
}

function rc3OnOrderMethodsTouchStart(event) {
  if (event.touches?.length !== 1) return;
  const trigger = rc3OrderMethodsTriggerFromEvent(event);
  const touch = event.changedTouches?.[0] || event.touches[0];
  if (!trigger || !touch) return;
  rc3OrderMethodsTouches.set(touch.identifier, {
    trigger,
    storeId: String(trigger.dataset.rc3OtherMethods || ''),
    x: touch.clientX,
    y: touch.clientY,
    moved: false
  });
}

function rc3OnOrderMethodsTouchMove(event) {
  for (const [identifier, state] of rc3OrderMethodsTouches) {
    const touch = rc3TouchByIdentifier(event.touches, identifier)
      || rc3TouchByIdentifier(event.changedTouches, identifier);
    if (!touch) continue;
    if (Math.hypot(touch.clientX - state.x, touch.clientY - state.y) > 10) state.moved = true;
  }
}

function rc3OnOrderMethodsTouchCancel(event) {
  for (const touch of [...(event.changedTouches || [])]) {
    rc3OrderMethodsTouches.delete(touch.identifier);
  }
}

function rc3OnOrderMethodsTouchEnd(event) {
  for (const touch of [...(event.changedTouches || [])]) {
    const state = rc3OrderMethodsTouches.get(touch.identifier);
    if (!state) continue;
    rc3OrderMethodsTouches.delete(touch.identifier);
    if (state.moved || rc3OrderMethodsGhostActive(state.storeId)) continue;

    const hit = document.elementFromPoint(touch.clientX, touch.clientY);
    const hitTrigger = hit?.closest?.('[data-rc3-other-methods]');
    const eventTrigger = rc3OrderMethodsTriggerFromEvent(event);
    const trigger = hitTrigger?.dataset.rc3OtherMethods === state.storeId
      ? hitTrigger
      : eventTrigger?.dataset.rc3OtherMethods === state.storeId
        ? eventTrigger
        : state.trigger?.isConnected
          ? state.trigger
          : [...document.querySelectorAll('[data-rc3-other-methods]')]
              .find(node => node.dataset.rc3OtherMethods === state.storeId);
    if (!trigger) continue;

    rc3MarkOrderMethodsActivation(state.storeId);
    rc3ActivateOrderMethodsTrigger(trigger, event);
    return;
  }
}

function rc3BindOrderMethodsTrigger(detail, {force = false} = {}) {
  let trigger = detail?.querySelector('[data-rc3-other-methods]');
  if (!trigger) return;
  if (force && trigger.__rc3DirectOrderMethodsBound) {
    const replacement = trigger.cloneNode(true);
    trigger.replaceWith(replacement);
    trigger = replacement;
  }
  // rc2 serializes and rebuilds the store detail before an external app is
  // launched. Data attributes survive that rebuild, DOM listeners do not, so
  // use a non-serializable element property as the real binding guard.
  if (trigger.__rc3DirectOrderMethodsBound) return;
  trigger.__rc3DirectOrderMethodsBound = true;
  trigger.dataset.rc3DirectBound = '1';

  let pointerStart = null;
  let touchStart = null;
  const consume = event => {
    event?.preventDefault?.();
    event?.stopImmediatePropagation?.();
  };
  const activateDirect = event => {
    const storeId = String(trigger.dataset.rc3OtherMethods || '');
    if (rc3OrderMethodsGhostActive(storeId)) {
      consume(event);
      return true;
    }
    rc3MarkOrderMethodsActivation(storeId);
    return rc3ActivateOrderMethodsTrigger(trigger, event);
  };

  trigger.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.isPrimary === false) return;
    pointerStart = {x: event.clientX, y: event.clientY, moved: false};
  });
  trigger.addEventListener('pointermove', event => {
    if (!pointerStart) return;
    if (Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 10) pointerStart.moved = true;
  });
  trigger.addEventListener('pointercancel', () => { pointerStart = null; });
  trigger.addEventListener('pointerup', event => {
    const start = pointerStart;
    pointerStart = null;
    if (!start || start.moved) return;
    activateDirect(event);
  });

  trigger.addEventListener('touchstart', event => {
    if (event.touches?.length !== 1) return;
    const touch = event.changedTouches?.[0] || event.touches[0];
    if (!touch) return;
    touchStart = {identifier: touch.identifier, x: touch.clientX, y: touch.clientY, moved: false};
  }, {passive: true});
  trigger.addEventListener('touchmove', event => {
    if (!touchStart) return;
    const touch = rc3TouchByIdentifier(event.touches, touchStart.identifier)
      || rc3TouchByIdentifier(event.changedTouches, touchStart.identifier);
    if (touch && Math.hypot(touch.clientX - touchStart.x, touch.clientY - touchStart.y) > 10) touchStart.moved = true;
  }, {passive: true});
  trigger.addEventListener('touchcancel', () => { touchStart = null; }, {passive: true});
  trigger.addEventListener('touchend', event => {
    const start = touchStart;
    const touch = start ? rc3TouchByIdentifier(event.changedTouches, start.identifier) : null;
    touchStart = null;
    if (!start || !touch || start.moved) return;
    activateDirect(event);
  }, {passive: false});
  trigger.addEventListener('click', event => activateDirect(event));
}

function rc3BindExternalOrderRoutes(detail, {force = false} = {}) {
  const routes = [...(detail?.querySelectorAll('[data-rc3-external-route]') || [])];
  for (let route of routes) {
    if (force && route.__rc3DirectExternalRouteBound) {
      const replacement = route.cloneNode(true);
      route.replaceWith(replacement);
      route = replacement;
    }
    if (route.__rc3DirectExternalRouteBound) continue;
    route.__rc3DirectExternalRouteBound = true;
    route.dataset.rc3DirectRouteBound = '1';

    let pointerStart = null;
    let touchStart = null;
    const activateDirect = event => rc3ActivateExternalOrderRoute(route, event);

    route.addEventListener('pointerdown', event => {
      if (event.button !== 0 || event.isPrimary === false) return;
      pointerStart = {x: event.clientX, y: event.clientY, moved: false};
    });
    route.addEventListener('pointermove', event => {
      if (!pointerStart) return;
      if (Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 10) pointerStart.moved = true;
    });
    route.addEventListener('pointercancel', () => { pointerStart = null; });
    route.addEventListener('pointerup', event => {
      const start = pointerStart;
      pointerStart = null;
      if (!start || start.moved) return;
      activateDirect(event);
    });

    route.addEventListener('touchstart', event => {
      if (event.touches?.length !== 1) return;
      const touch = event.changedTouches?.[0] || event.touches[0];
      if (!touch) return;
      touchStart = {identifier: touch.identifier, x: touch.clientX, y: touch.clientY, moved: false};
    }, {passive: true});
    route.addEventListener('touchmove', event => {
      if (!touchStart) return;
      const touch = rc3TouchByIdentifier(event.touches, touchStart.identifier)
        || rc3TouchByIdentifier(event.changedTouches, touchStart.identifier);
      if (touch && Math.hypot(touch.clientX - touchStart.x, touch.clientY - touchStart.y) > 10) touchStart.moved = true;
    }, {passive: true});
    route.addEventListener('touchcancel', () => { touchStart = null; }, {passive: true});
    route.addEventListener('touchend', event => {
      const start = touchStart;
      const touch = start ? rc3TouchByIdentifier(event.changedTouches, start.identifier) : null;
      touchStart = null;
      if (!start || !touch || start.moved) return;
      activateDirect(event);
    }, {passive: false});
    route.addEventListener('click', event => activateDirect(event));
  }
}

window.daedongRebindOrderMethodsTrigger = () => {
  const detail = $('#modalContent .store-detail');
  rc3BindOrderMethodsTrigger(detail, {force: true});
  rc3BindExternalOrderRoutes(detail, {force: true});
};

let rc3RestoredControlsRebindFrame = 0;
function rc3QueueRestoredOrderControlsRebind() {
  if (rc3RestoredControlsRebindFrame) return;
  rc3RestoredControlsRebindFrame = requestAnimationFrame(() => {
    rc3RestoredControlsRebindFrame = 0;
    const detail = $('#modalContent .store-detail');
    rc3BindOrderMethodsTrigger(detail);
    rc3BindExternalOrderRoutes(detail);
  });
}
const rc3RestoredControlsRoot = $('#modalContent');
const rc3RestoredControlsObserver = rc3RestoredControlsRoot && typeof MutationObserver === 'function'
  ? new MutationObserver(rc3QueueRestoredOrderControlsRebind)
  : null;
rc3RestoredControlsObserver?.observe(rc3RestoredControlsRoot, {childList: true, subtree: true});
rc3QueueRestoredOrderControlsRebind();

let rc3HoursTimer;
function rc3WatchHours(detail, store) {
  clearTimeout(rc3HoursTimer);
  if (!detail.querySelector('.rc3-week')) return;
  const refresh = () => {
    if (!detail.isConnected || detail.dataset.storeId !== String(store.id)) return;
    const week = detail.querySelector('.rc3-week');
    if (!week) return;
    const open = week.open;
    week.outerHTML = rc3WeekMarkup(store);
    const next = detail.querySelector('.rc3-week');
    if (next) next.open = open;
    for (const item of detail.querySelectorAll('[data-store-order-details]')) {
      const facts = rc3StoreOrderDetails(store, item.dataset.storeOrderDetails);
      const line = rc3OrderConditionLines(facts)[1];
      const span = item.querySelector('span:last-child');
      if (span && line) {
        span.textContent = line.text;
        span.title = line.title;
      }
    }
    rc3WatchHours(detail, store);
  };
  const local = rc3KoreanDay();
  const remaining = (1440 - local.minute) * 60000;
  const closes = RC3_DELIVERY_DETAIL_APPS.map(key => rc3StoreOrderDetails(store, key)?.carry)
    .filter(Boolean).map(time => {
      const [h, m] = time.split(':').map(Number);
      return (h * 60 + m - local.minute) * 60000;
    });
  rc3HoursTimer = setTimeout(refresh, Math.min(remaining, ...closes) - Date.now() % 60000 + 50);
}

function rc3EnhanceStoreDetail(store) {
  const detail = $('#modalContent .store-detail');
  if (!detail) return;
  const channels = resolveStoreChannels(store);
  detail.querySelector('.detail-quick-links')?.remove();
  detail.querySelector('.rc3-week')?.remove();
  detail.querySelector('.local-detail-routes')?.remove();
  detail.querySelectorAll('.brand-store-actions').forEach(node => node.remove());
  detail.querySelector('.store-other-wrap')?.remove();
  const gallery = detail.querySelector('.detail-meta');
  const utilities = [channels.utilities.naverMap].filter(Boolean).map(item => `<a class="detail-quick-link" data-detail-only="${escapeHtml(item.key)}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener"><span class="quick-icon">🗺️</span><span>${escapeHtml(item.name)}</span></a>`).join('');
  const direct = [channels.primaryOrder.directOrder].filter(Boolean).map(route => routeLink(route, 'local-order-route')).join('');
  const community = [channels.primaryOrder.mukkebi, channels.primaryOrder.ddangyo, channels.primaryOrder.ondongne, channels.primaryOrder.naverOrder].filter(Boolean).map(route => rc3CommunityOrderRoute(store, route)).join('');
  const phoneOrder = channels.primaryOrder.phoneOrder;
  const phone = phoneOrder?.url
    ? routeLink(phoneOrder, 'local-order-route')
    : phoneOrder
      ? `<button type="button" class="detail-route local-order-route" data-rc3-phone-store="${escapeHtml(store.id)}"><img class="detail-route-icon" src="assets/ui/phone.svg" alt=""><span>전화주문</span><b>›</b></button>`
      : '';
  const apps = channels.primaryOrder.brandApp || channels.happyOrder ? `<div class="brand-store-actions">${channels.primaryOrder.brandApp ? fxAppAction(channels.primaryOrder.brandApp, 'brand') : ''}${channels.happyOrder ? fxAppAction(channels.happyOrder, 'happy') : ''}</div>` : '';
  const orderMethodsMode = rc3OrderMethodsMode(channels);
  const singleExternalAttribute = orderMethodsMode.singleExternalKey ? ` data-rc3-single-external="${escapeHtml(orderMethodsMode.singleExternalKey)}"` : '';
  const singleExternalConditions = orderMethodsMode.singleExternalKey
    ? rc3StoreOrderDetailsMarkup(store, orderMethodsMode.singleExternalKey) : '';
  const externalRoutes = Object.values(channels.externalOrder).filter(Boolean);
  const inlineMethods = !orderMethodsMode.singleExternalKey && externalRoutes.length
    ? `<section class="order-methods-sheet rc3-order-methods-inline" data-rc3-inline-order-methods="${escapeHtml(store.id)}" data-store-id="${escapeHtml(store.id)}" hidden><div class="rc3-order-methods-inline-head"><button type="button" class="rc3-order-methods-inline-close" data-rc3-order-methods-close aria-label="다른 주문방법 닫기" onclick="return window.daedongCloseInlineOrderMethods ? window.daedongCloseInlineOrderMethods(this, event) : false">×</button></div><div class="order-methods-list">${externalRoutes.map(route => rc3RouteButton(store, route)).join('')}</div>${externalAppNoticeMarkup()}</section>`
    : '';
  const other = orderMethodsMode.hasExternal ? `<div class="store-other-wrap"><button class="detail-route rc3-order-methods-trigger" type="button" data-rc3-other-methods="${escapeHtml(store.id)}" data-rc3-order-methods-label="${escapeHtml(orderMethodsMode.label)}"${singleExternalAttribute} aria-expanded="false"${orderMethodsMode.singleExternalKey ? ' aria-haspopup="dialog"' : ''} onclick="return window.daedongActivateOrderMethodsFallback ? window.daedongActivateOrderMethodsFallback(this, event) : false"><span>${escapeHtml(orderMethodsMode.label)}${singleExternalConditions}</span><b aria-hidden="true">›</b></button>${inlineMethods}</div>` : '';
  if (utilities) gallery?.insertAdjacentHTML('afterend', `<div class="detail-quick-links">${utilities}</div>`);
  const menuEntry = detail.querySelector('[data-store-menu-preview]');
  const orderAnchor = menuEntry || detail.querySelector('.detail-meta-row') || gallery;
  const orderStatus = !direct && !apps && !community && !phone && !orderMethodsMode.hasExternal
    ? '<p class="muted">등록된 주문방법을 확인 중입니다.</p>'
    : '';
  orderAnchor?.insertAdjacentHTML('afterend', `<div class="detail-routes local-detail-routes"><h3 class="detail-order-store-name">${escapeHtml(store.name)}</h3>${direct}${apps}${community}${phone}${orderStatus}</div>${other}${rc3WeekMarkup(store)}`);
  rc3BindOrderMethodsTrigger(detail);
  rc3BindExternalOrderRoutes(detail);
  rc3WatchHours(detail, store);
}

const rc3OpenStoreBase = openStore;
openStore = async function rc3OpenStore(store) {
  const opened = await rc3OpenStoreBase(store);
  if (opened === false) return false;
  rc3EnhanceStoreDetail(store);
  void rc3RecoverVerifiedPhysicalMap(store);
  return opened;
};

feeGuideMarkup = function rc3FeeGuideMarkup(store, selectedRoute, {fromBrowser = false} = {}) {
  const localRoutes = LOW_FEE_KEYS.map(key => routeFor(store, key)).filter(Boolean);
  const selectedMeta = APP_META[selectedRoute.key] || {label: selectedRoute.name};
  const continueLabel = RC3_APP_PARTICLE[selectedRoute.key] || `${selectedMeta.label} 앱으로`;
  return `<section id="feeGuidePanel" class="community-guide" data-selected-app="${selectedRoute.key}" data-store-id="${escapeHtml(store.id)}"><span class="community-order-kicker">같은 여수, 함께 이어가는 주문</span><div class="community-selected-store"><p class="community-original-label">선택한 가게</p><strong class="selected-store-name">${escapeHtml(store.name)}</strong></div><h2 id="modalTitle">주문하기 전에 이용 가능한 방법을 함께 확인해 보세요</h2><p class="community-order-lead">가격과 배달비를 비교해 고객님께 맞는 방법을 자유롭게 선택하세요.</p>${rc3PopupUtilityLinks(store, {includeChak: false})}<div class="community-choice-list">${localRoutes.length ? localRoutes.map(route => routeLink(route, 'community-choice-link low-fee-route')).join('') : '<p class="muted">이 가게에 등록된 지역 주문방법이 아직 없습니다.</p>'}</div><p class="community-original-label">선택한 주문앱</p><a class="selected-app-continue community-choice-original external-text-route" href="${escapeHtml(selectedRoute.url)}" target="_blank" rel="noopener" data-community-original="${selectedRoute.key}"><span><b>${escapeHtml(store.name)}</b><small>${escapeHtml(continueLabel)} 주문하기</small></span><b>›</b></a>${externalAppNoticeMarkup()}${fromBrowser ? `<button type="button" class="community-back" data-back-app-browser="${selectedRoute.key}">← ${escapeHtml(selectedMeta.label)} 가게목록으로</button>` : ''}<p class="community-order-note">어떤 주문방법을 선택해도 됩니다. 고객님의 비용과 편의를 먼저 확인해 주세요.</p></section>`;
};

function rc3FeedbackApplicationFields() {
  return `<div class="feedback-app-fields" data-rc3-application-fields hidden><label>신청자 이름<input name="applicantName" autocomplete="name" disabled></label><label>연락 가능한 전화번호<input name="contactPhone" inputmode="tel" autocomplete="tel" disabled></label><label>가게와의 관계<select name="relationship" disabled><option value="">선택하세요</option><option>사장님</option><option>직원</option><option>기타</option></select></label><fieldset><legend>희망 주문앱</legend><div class="feedback-channel-list">${RC3_FEEDBACK_CHANNELS.map(channel => `<label><input type="checkbox" name="channels" value="${escapeHtml(channel)}" disabled><span>${escapeHtml(channel)}</span></label>`).join('')}</div></fieldset><label class="feedback-consent"><input type="checkbox" name="privacyConsent" value="동의" disabled><span>개인정보 수집·연락에 동의합니다.</span></label><p class="feedback-error" data-rc3-feedback-error hidden></p></div>`;
}

feedbackModal = function rc3FeedbackModal(store) {
  const appOptions = ['해당 없음', '먹깨비', '땡겨요', '온동네', '배달의민족', '쿠팡이츠', '요기요', '가게바로주문', '전화주문'];
  openModal(`<section class="feedback-sheet" data-store-id="${escapeHtml(store.id)}"><h2 id="modalTitle">정보 수정 요청</h2><p>관리자가 확인할 수 있도록 바로 접수합니다. 입력한 내용은 다른 고객에게 공개되지 않습니다.</p><form id="storeFeedbackForm"><label>가게명<input name="storeName" value="${escapeHtml(store.name)}" readonly required></label><label>요청 종류<select name="issueType" data-rc3-issue-type required><option value="">선택하세요</option><option>사진 오류</option><option>전화번호 오류</option><option>주문앱에서 가게 없음</option><option>폐업·휴업 의심</option><option>주소·위치 오류</option><option>사장님 주문앱 입점 신청</option><option>기타</option></select></label><label data-rc3-related-app>관련 주문앱<select name="app">${appOptions.map(item => `<option>${item}</option>`).join('')}</select></label><label>수정할 내용<textarea name="details" maxlength="1200" rows="5" placeholder="잘못된 내용과 올바른 정보를 알려주세요." required></textarea></label>${rc3FeedbackApplicationFields()}<button type="submit" class="feedback-submit">관리자에게 수정 요청 보내기</button></form><small>서버에서 접수번호를 받은 경우에만 접수가 완료됩니다.</small></section>`);
};

function rc3ToggleApplicationFields(select) {
  const form = select?.form;
  const fields = form?.querySelector('[data-rc3-application-fields]');
  if (!fields) return;
  const active = select.value === '사장님 주문앱 입점 신청';
  fields.hidden = !active;
  fields.querySelectorAll('input,select').forEach(control => {
    control.disabled = !active;
    if (active && ['applicantName', 'contactPhone', 'relationship'].includes(control.name)) control.required = true;
    else control.required = false;
  });
  const consent = fields.querySelector('[name="privacyConsent"]');
  if (consent) consent.required = active;
  const related = form.querySelector('[data-rc3-related-app]');
  if (related) related.hidden = active;
}

function rc3FeedbackText(report) {
  return [
    `요청 제목: ${report.storeName} ${report.issueType}`,
    `가게 ID: ${report.storeId}`,
    `가게명: ${report.storeName}`,
    `요청 유형: ${report.issueType}`,
    report.applicantName ? `신청자 이름: ${report.applicantName}` : '',
    report.contactPhone ? `연락 가능한 전화번호: ${report.contactPhone}` : '',
    report.relationship ? `가게와의 관계: ${report.relationship}` : '',
    report.channels?.length ? `희망 주문앱: ${report.channels.join(', ')}` : `관련 주문앱: ${report.app || '해당 없음'}`,
    report.privacyConsent ? '개인정보 수집·연락 동의: 동의' : '',
    `페이지 URL: ${report.pageUrl}`
  ].filter(Boolean).join('\n');
}

submitFeedback = async function rc3SubmitFeedback(form) {
  const store = fxStoreById(form.closest('.feedback-sheet')?.dataset.storeId);
  if (!store) return;
  const data = new FormData(form);
  const issueType = String(data.get('issueType') || '');
  const application = issueType === '사장님 주문앱 입점 신청';
  const channels = data.getAll('channels').map(String);
  const error = form.querySelector('[data-rc3-feedback-error]');
  if (!form.reportValidity()) return;
  if (application && channels.length === 0) {
    error.textContent = '희망 주문앱을 한 개 이상 선택해 주세요.';
    error.hidden = false;
    return;
  }
  if (error) error.hidden = true;
  const submitButton = form.querySelector('[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = '접수 중…';
  }
  const report = {
    transport: 'direct-admin-v1',
    reportId: globalThis.crypto?.randomUUID?.() || `report-${Date.now()}`,
    storeId: String(store.id),
    storeName: store.name,
    issueType,
    app: application ? '' : String(data.get('app') || '해당 없음'),
    applicantName: application ? String(data.get('applicantName') || '') : '',
    contactPhone: application ? String(data.get('contactPhone') || '') : '',
    relationship: application ? String(data.get('relationship') || '') : '',
    channels,
    privacyConsent: application && data.get('privacyConsent') === '동의',
    details: String(data.get('details') || '').trim(),
    pageUrl: location.href,
    createdAt: new Date().toISOString(),
    status: '접수 대기'
  };
  queueFeedback(report);
  try {
    await deliverFeedbackReport(report);
    feedbackSuccessModal(report);
  } catch (caught) {
    feedbackFailureModal(report, caught instanceof Error ? caught.message : '수정 요청을 접수하지 못했습니다.');
  }
};

function rc3RailPointerTarget(event) {
  return event.target.closest('[data-rc3-rail-open]');
}

function rc3OnPointerDown(event) {
  const target = rc3RailPointerTarget(event);
  if (!target) return;
  rc3RailPointers.set(event.pointerId, {target, x: event.clientX, y: event.clientY, dragged: false});
  target.dataset.rc3Gesture = 'pending';
}

function rc3OnPointerMove(event) {
  const state = rc3RailPointers.get(event.pointerId);
  if (!state) return;
  if (Math.hypot(event.clientX - state.x, event.clientY - state.y) > 8) {
    state.dragged = true;
    state.target.dataset.rc3Gesture = 'drag';
  }
}

function rc3OnPointerEnd(event) {
  const state = rc3RailPointers.get(event.pointerId);
  if (!state) return;
  state.target.dataset.rc3Gesture = state.dragged ? 'drag' : 'tap';
  rc3RailPointers.delete(event.pointerId);
  setTimeout(() => state.target.removeAttribute('data-rc3-gesture'), 500);
}

function rc3HandleClick(event) {
  const allMain = event.target.closest('[data-cat="전체"]');
  if (allMain) {
    event.preventDefault();
    event.stopImmediatePropagation();
    rc3ShowAllOnHome();
    return;
  }
  const allModal = event.target.closest('[data-modal-cat="전체"]');
  if (allModal) {
    event.preventDefault();
    event.stopImmediatePropagation();
    rc3ShowAllOnHome({close: true});
    return;
  }
  const railOpen = event.target.closest('[data-rc3-rail-open]');
  if (railOpen) {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (railOpen.dataset.rc3Gesture === 'drag') return;
    const store = fxStoreById(railOpen.dataset.rc3RailOpen);
    if (store) {
      window.daedongConfirmIntentionalStoreOpen?.();
      openStore(store);
    }
    return;
  }
  const other = event.target.closest('[data-rc3-other-methods]');
  if (other) {
    const storeId = String(other.dataset.rc3OtherMethods || '');
    if (rc3OrderMethodsGhostActive(storeId)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    rc3ActivateOrderMethodsTrigger(other, event);
    return;
  }
  const inlineClose = event.target.closest('[data-rc3-order-methods-close]');
  if (inlineClose) {
    rc3CloseInlineOrderMethods(inlineClose, event);
    return;
  }
  const phone = event.target.closest('[data-rc3-phone-store]');
  if (phone) {
    event.preventDefault();
    event.stopImmediatePropagation();
    fxOpenPhoneConfirm(phone.dataset.rc3PhoneStore);
    return;
  }
  const external = event.target.closest('[data-rc3-external-route]');
  if (external) {
    rc3ActivateExternalOrderRoute(external, event);
    return;
  }
  if (event.target.closest('[data-rc3-final-phone]')) {
    fxFormation();
    fxBridgeLight();
  }
}

const rc3InstallEventsBase = fxInstallEvents;
fxInstallEvents = function rc3InstallEvents() {
  rc3InstallEventsBase();
  if (rc3EventsInstalled) return;
  rc3EventsInstalled = true;
  document.addEventListener('pointerdown', rc3OnOrderMethodsPointerDown, true);
  document.addEventListener('pointermove', rc3OnOrderMethodsPointerMove, true);
  document.addEventListener('pointerup', rc3OnOrderMethodsPointerUp, true);
  document.addEventListener('pointercancel', rc3OnOrderMethodsPointerCancel, true);
  document.addEventListener('touchstart', rc3OnOrderMethodsTouchStart, {capture: true, passive: true});
  document.addEventListener('touchmove', rc3OnOrderMethodsTouchMove, {capture: true, passive: true});
  document.addEventListener('touchend', rc3OnOrderMethodsTouchEnd, {capture: true, passive: false});
  document.addEventListener('touchcancel', rc3OnOrderMethodsTouchCancel, {capture: true, passive: true});
  window.addEventListener('pageshow', rc3ResetOrderMethodsTouchState, true);
  window.addEventListener('pagehide', rc3ResetOrderMethodsTouchState, true);
  window.addEventListener('blur', rc3ResetOrderMethodsTouchState, true);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') rc3ResetOrderMethodsTouchState();
  }, true);
  document.addEventListener('pointerdown', rc3OnPointerDown, true);
  document.addEventListener('pointermove', rc3OnPointerMove, true);
  document.addEventListener('pointerup', rc3OnPointerEnd, true);
  document.addEventListener('pointercancel', rc3OnPointerEnd, true);
  document.addEventListener('click', rc3HandleClick, true);
  document.addEventListener('change', event => {
    const issueType = event.target.closest('[data-rc3-issue-type]');
    if (issueType) rc3ToggleApplicationFields(issueType);
  });
};

function rc3RefreshActiveVerifiedMap() {
  const detail = $('#modalContent .store-detail');
  const store = detail?.dataset.storeId ? fxStoreById(detail.dataset.storeId) : null;
  if (!store || detail.classList.contains('store-detail-loading')) return;
  const map = rc3VerifiedPhysicalMap(store);
  if (!map) return;
  const link = detail.querySelector('a[data-detail-only="naver"]');
  if (link) { link.href = map.url; return; }
  // Refresh only the map slot: do not replace a customer's open order sheet.
  detail.querySelector('.detail-meta')?.insertAdjacentHTML('afterend', rc3PopupUtilityLinks(store, {includeChak: false}));
}

const rc3InitializeBase = fxInitialize;
fxInitialize = async function rc3Initialize() {
  rc3RefreshRailsAfterServiceReady();
  await rc3InitializeBase();
  rc3RefreshActiveVerifiedMap();
  rc3RefreshRailsAfterServiceReady();
  const internalPhones = RC3_IS_GOHEUNG ? {stores: []} : await fetchJson(RC3_PHONE_INTERNAL_URL, {stores: []});
  rc3InternalPhoneByStore = new Map((internalPhones.stores || []).map(item => [String(item.store_id), item]));
  const activeStoreId = String($('#modalContent .store-detail')?.dataset.storeId || '');
  const activeStore = activeStoreId ? fxStoreById(activeStoreId) : null;
  if (activeStore) void rc3RecoverVerifiedPhysicalMap(activeStore);
  renderCategories();
  fxRenderRails();
};

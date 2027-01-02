'use strict';

(() => {
  const menuCache = new Map();
  const menuPending = new Map();
  const menuOrderLinkRequests = new Map();
  let menuOrderLinkIndex;
  let menuOrderSelection = 0;
  const SHOW_MENU_PRICE_COMPARISON =
    ['daedongmap.com', 'www.daedongmap.com', 'preview.daedongmap.com'].includes(window.location?.hostname) ||
    (['127.0.0.1', 'localhost', '[::1]'].includes(window.location?.hostname) && window.DAEDONG_MENU_COMPARISON_PREVIEW === true);
  const entryCaption = SHOW_MENU_PRICE_COMPARISON ? '메뉴 사진 · 주문앱별 가격 비교' : '메뉴 사진과 설명 보기';
  window.storeMenuEntryCaption = entryCaption;
  const MENU_PRICE_NOTICE_KEY = 'daedongMenuPriceNoticeDayV2';
  let menuPriceNoticeDay = '';
  const MENU_PRICE_APP_LABELS = {
    mukkebi: '먹깨비',
    ddangyo: '땡겨요',
    baemin: '배달의민족',
    coupang: '쿠팡이츠',
    yogiyo: '요기요'
  };
  const menuPriceFormatter = new Intl.NumberFormat('ko-KR');
  const menuPriceDateFormatter = new Intl.DateTimeFormat('ko-KR', {timeZone: 'Asia/Seoul', dateStyle: 'medium'});
  const menuPriceRequests = new Map();
  let activeMenuCardPrices = null;
  const MENU_ORDER_LINK_ROOT = 'data/menu-order-links/';
  const MENU_ORDER_LINK_VERSION = 'menu-delta-20261221-26198-catalog12-names1221b-batch1222a-batch1223a-mk1223';
  const MENU_ORDER_LINK_HOSTS = {
    baemin: ['www.baemin.com', 's.baemin.com'],
    coupang: ['web.coupangeats.com'],
    yogiyo: ['ws.yogiyo.co.kr', 'yogiyo.airbridge.io'],
    mukkebi: ['mukkebi.com', 'www.mukkebi.com', 'app.mukkebi.com'],
    ddangyo: ['fdofd.ddangyo.com', 'www.ddangyo.com', 'ddangyo.com']
  };
  const INITIAL_MENU_RENDER_COUNT = 12;
  const MENU_RENDER_CHUNK_SIZE = 12;
  let activeStore = null;
  let activeMenu = null;
  let activeMenuById = new Map();
  let lastFocused = null;
  let lastMenuSelection = null;
  let lastMenuVariantId = '';
  let menuChromeRevealTimer = 0;
  let menuRenderRun = 0;
  let menuRenderObserver = null;
  let menuImageObserver = null;
  let menuImageQueue = [];
  let activeMenuImageLoads = 0;
  let menuImageLoadRun = 0;
  const menuImageTasks = new Map();
  const MENU_IMAGE_RETRY_DELAYS = [500, 1500];
  const MAX_CONCURRENT_MENU_IMAGE_LOADS = 2;
  const OFFICIAL_MENU_PLACEHOLDER_IMAGE = 'assets/app-icons/daedong-app-icon-512.png?v=matjido-master-20261003-preview-1';
  const MENU_PREFIX_PRICE_PATTERN = /(?:가격\s*[:：]?\s*)?(?:₩|\$|krw|usd)\s*(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?:\s*(?:원|krw|usd))?/giu;
  const MENU_SUFFIX_PRICE_PATTERN = /(?:가격\s*[:：]?\s*)?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?\s*(?:원|₩|krw|usd)(?:\s*[~～~-]\s*(?:(?:₩|\$|krw|usd)\s*)?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?\s*(?:원|₩|krw|usd)?)?/giu;
  const MENU_BARE_PRICE_PATTERN = /^(?:가격\s*[:：]?\s*)?(?:\d{1,3}(?:,\d{3})+|\d{4,6})$/u;
  const MENU_PRIVATE_PRICE_FIELDS = ['price', 'menu_unitprc', 'menuPrice', 'salePrice', 'discountPrice', 'originalPrice', 'unitPrice', 'basePrice'];
  const MENU_HIDDEN_MEMBERSHIP_PATTERN = /(?:와우|wow)\s*회원/iu;
  let menuCloseActivatedAt = 0;
  const menuCloseTouches = new Map();
  const MENU_HISTORY = Object.freeze({
    preview: 'daedongMenuPreview',
    search: 'daedongMenuSearch',
    order: 'daedongMenuOrder'
  });

  const escapeMenuHtml = value => String(value ?? '').replace(/[&<>'"]/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  })[char]);

  function showMenuPriceNotice(preview) {
    const dialog = preview?.querySelector('[data-menu-price-notice]');
    const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10); // 한국 날짜
    if (!dialog || !dialog.isConnected || dialog.closest('[hidden]') || menuPriceNoticeDay === today ||
        typeof dialog.showModal !== 'function') return;
    try {
      if (window.localStorage.getItem(MENU_PRICE_NOTICE_KEY) === today) return;
    } catch {
      // Keep the daily notice available when browser storage is restricted.
    }
    dialog.addEventListener('keydown', event => {
      if (event.key === 'Escape') event.stopPropagation();
    });
    dialog.showModal();
    menuPriceNoticeDay = today;
    try {
      window.localStorage.setItem(MENU_PRICE_NOTICE_KEY, today);
    } catch {
      // Storage may be blocked. Avoid repeats in this page until tomorrow.
    }
  }

  function isQuarantinedMenuImage(value) {
    const clean = String(value || '').split(/[?#]/, 1)[0].replace(/\\/g, '/');
    return /\/api\/media\/coupang-menu\/v1\/[a-f0-9]{64}\.jpg$/i.test(clean);
  }

  function publicMenuDescription(value) {
    const text = String(value || '').normalize('NFKC')
      .replace(MENU_PREFIX_PRICE_PATTERN, ' ')
      .replace(MENU_SUFFIX_PRICE_PATTERN, ' ')
      .replace(/^[\s·•|/,:：;~～-]+|[\s·•|/,:：;~～-]+$/g, ' ')
      .replace(/\s*([·•|])\s*\1+/g, ' $1 ')
      .replace(/\s+/g, ' ')
      .trim();
    return MENU_BARE_PRICE_PATTERN.test(text) ? '' : text;
  }

  function publicMenuIdentity(value) {
    return String(value || '').normalize('NFKC')
      .replace(/^(?:(?:[\[(（【]\s*(?:new|best|hit|추천|인기|대표|신메뉴)\s*[\])）】])|(?:new|best|hit))\s*/i, '')
      .replace(/\s*[\[(（【]\s*(?:(?:공기|공깃)\s*)?밥\s*(?:은\s*)?(?:포함|제공)(?:\s*(?:입니다|됨))?\s*[\])）】]\s*/giu, ' ')
      .replace(/\s+(?:(?:공기|공깃)\s*)?밥\s*(?:은\s*)?(?:포함|제공)(?:\s*(?:입니다|됨))?\s*$/giu, '')
      .toLocaleLowerCase('ko-KR')
      .replace(/[™®]/g, '')
      .replace(/[^\p{L}\p{N}]/gu, '');
  }

  function publicMenuItem(item) {
    if ([item?.name, item?.description, item?.category]
      .some(value => MENU_HIDDEN_MEMBERSHIP_PATTERN.test(String(value || '').normalize('NFKC')))) return null;
    const next = {...item, description: publicMenuDescription(item?.description)};
    delete next.__catalogName;
    for (const key of MENU_PRIVATE_PRICE_FIELDS) delete next[key];
    if (isQuarantinedMenuImage(next.image)) next.image = '';
    next.__sourceIds = [...new Set([...(Array.isArray(item?.__sourceIds) ? item.__sourceIds : []), String(item?.id || '')].filter(Boolean))];
    return next;
  }

  function publicMenuItemQuality(item, index) {
    return (item.image ? 1_000_000 : 0)
      + (item.description ? 100_000 + Math.min(item.description.length, 10_000) : 0)
      + (item.category ? 10_000 : 0)
      - index / 100_000;
  }

  function menuWithoutQuarantinedImages(menu) {
    if (!menu || typeof menu !== 'object') return menu;
    // Match reviewed distance rows only. Preserve corrected labels and other stores.
    if (Array.isArray(menu.items)) {
      const distanceRows = new Set([
        "5deb911df92c645a|coupang-987703-1|· 0.5km",
        "5deb911df92c645a|coupang-987703-8|· 4.0km",
        "5deb911df92c645a|coupang-987703-22|· 4.6km",
        "5deb911df92c645a|coupang-987703-36|· 4.5km",
        "5deb911df92c645a|coupang-987703-42|· 3.5km",
        "2cccd02c50e16e55|coupang-1007507-5|· 3.5km",
        "2cccd02c50e16e55|coupang-1007507-11|· 2.8km",
        "2cccd02c50e16e55|coupang-1007507-15|· 4.9km",
        "8bc468a9baa551b4|coupang-608808-27|· 4.6km",
        "8bc468a9baa551b4|coupang-608808-35|· 5.0km",
        "13632d0b9e0b3d6a|coupang-695129-9|· 4.6km",
        "13632d0b9e0b3d6a|coupang-695129-15|· 5.1km",
        "13632d0b9e0b3d6a|coupang-695129-24|· 4.8km",
        "13632d0b9e0b3d6a|coupang-695129-30|· 5.3km",
        "13632d0b9e0b3d6a|coupang-695129-36|· 0.5km",
        "13632d0b9e0b3d6a|coupang-695129-45|· 1.3km",
        "13632d0b9e0b3d6a|coupang-695129-48|· 3.4km",
      ]);
      menu = {...menu, items: menu.items.filter(item =>
        !distanceRows.has([menu.storeId, item?.id, item?.name].join("|"))
      )};
    }
    if (window.daedongMenuFamilies?.project) {
      const projected = window.daedongMenuFamilies.project(menu, {store: storeById(menu.storeId)});
      return {
        ...projected,
        mainImage: isQuarantinedMenuImage(menu.mainImage) ? '' : menu.mainImage,
        items: projected.items.map(item => ({
          ...publicMenuItem(item),
          __variants: (item.__variants || []).map(publicMenuItem).filter(Boolean)
        }))
      };
    }
    const groups = new Map();
    (Array.isArray(menu.items) ? menu.items : []).forEach((source, index) => {
      const item = publicMenuItem(source);
      if (!item) return;
      const key = publicMenuIdentity(item.name) || `__unnamed__${index}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({item, index});
    });
    const items = [...groups.values()].map(candidates => {
      const ranked = [...candidates].sort((left, right) => publicMenuItemQuality(right.item, right.index) - publicMenuItemQuality(left.item, left.index));
      const winner = {...ranked[0].item};
      winner.image = ranked.map(candidate => candidate.item.image).find(Boolean) || '';
      winner.category = ranked.map(candidate => candidate.item.category).find(Boolean) || '';
      winner.description = ranked.map(candidate => candidate.item.description)
        .filter(Boolean).sort((left, right) => right.length - left.length || left.localeCompare(right, 'ko'))[0] || '';
      winner.__sourceIds = [...new Set(candidates.flatMap(candidate => candidate.item.__sourceIds || []))];
      return {item: winner, index: Math.min(...candidates.map(candidate => candidate.index))};
    }).sort((left, right) => left.index - right.index).map(entry => entry.item);
    const categories = ['전체', ...new Set(items.map(item => String(item.category || '').trim()).filter(Boolean))];
    return {
      ...menu,
      mainImage: isQuarantinedMenuImage(menu.mainImage) ? '' : menu.mainImage,
      categories,
      items
    };
  }

  function menuHeroImage(menu) {
    const store = storeById(menu?.storeId);
    // Same-store food image is a hero only, never a substitute for an individual dish.
    const gallery = store && typeof photoResolver !== 'undefined' ? (photoResolver?.resolveGallery?.(store) || [photoResolver?.resolve?.(store)]) : [];
    const storePhoto = gallery.find(photo => /^(food|menu|menu_food)$/.test(photo?.classification || ''))?.src || '';
    const candidates = [menu?.mainImage, ...(Array.isArray(menu?.items) ? menu.items.map(item => item?.image) : []), storePhoto];
    return candidates
      .map(value => String(value || '').trim())
      .find(image => image
        && !isQuarantinedMenuImage(image)
        && !/^(?:\.\/|\/)?assets\/logo\.png(?:[?#].*)?$/i.test(image)
        && !/(?:^|\/)assets\/app-icons\/daedong-app-icon(?:-maskable)?-(?:192|512)\.png(?:[?#].*)?$/i.test(image))
      || OFFICIAL_MENU_PLACEHOLDER_IMAGE;
  }

  function storeById(id) {
    if (typeof fxStoreById === 'function') {
      const store = fxStoreById(id);
      if (store) return store;
    }
    if (typeof stores !== 'undefined' && Array.isArray(stores)) {
      const store = stores.find(item => String(item.id) === String(id));
      if (store) return store;
    }
    if (typeof allStores !== 'undefined' && Array.isArray(allStores)) {
      return allStores.find(item => String(item.id) === String(id)) || null;
    }
    return null;
  }

  function ensureMenuEntryButton() {
    const detail = document.querySelector('#modalContent .store-detail[data-store-id]');
    if (!detail) return;
    const storeId = String(detail.dataset.storeId || '');
    const store = storeById(storeId);
    if (!store || store.hasMenu !== true) return;
    // The detail skeleton is already visible, so warm the menu in parallel
    // instead of waiting for a second network round trip after the tap.
    if (!menuCache.has(storeId) && !menuPending.has(storeId)) void loadMenu(storeId).catch(() => {});
    const entry = detail.querySelector('[data-store-menu-preview]');
    if (entry) {
      const subtitle = entry.querySelector('small');
      if (SHOW_MENU_PRICE_COMPARISON && subtitle && subtitle.textContent !== entryCaption) {
        subtitle.textContent = entryCaption;
      }
      return;
    }
    const topStatus = detail.querySelector('[data-store-service-top-status]');
    const target = topStatus
      || detail.querySelector('.detail-routes')
      || detail.querySelector('.detail-personal-actions');
    if (!target) return;
    const entryImage = photoResolver?.resolve?.(store)?.src || '';
    target.insertAdjacentHTML(topStatus ? 'afterend' : 'beforebegin', `
      <button class="store-menu-preview-entry" type="button" data-store-menu-preview="${storeId}">
        ${entryImage ? `<img src="${escapeMenuHtml(entryImage)}" alt="" data-photo-kind="menu-entry" data-photo-store-id="${escapeMenuHtml(storeId)}">` : ''}
        <span>
          <b>음식보기</b>
          <small>${entryCaption}</small>
        </span>
        <strong>메뉴 보기 ›</strong>
      </button>
    `);
  }

  async function loadMenu(storeId) {
    if (menuCache.has(storeId)) return menuCache.get(storeId);
    if (menuPending.has(storeId)) return menuPending.get(storeId);
    void loadMenuOrderLinks(storeId);
    const pending = window.daedongDataApi.menu(storeId).then(menu => {
      const safeMenu = menuWithoutQuarantinedImages(menu);
      menuCache.set(storeId, safeMenu);
      return safeMenu;
    }).finally(() => menuPending.delete(storeId));
    menuPending.set(storeId, pending);
    return pending;
  }

  function menuDisplayPriority(item) {
    if (item?.__reviewedAddition) return 50;
    if (item?.__kind === 'alcohol') return 40;
    if (item?.__kind === 'drink') return 30;
    if (item?.__kind === 'option') return 20;
    const category = String(item?.category || '').normalize('NFKC').replace(/\s+/g, '').toLowerCase();
    if (/주류|술|소주|맥주|막걸리|와인/.test(category)) return 40;
    if (/음료|커피|차|에이드|주스|탄산/.test(category)) return 30;
    if (/추가|사이드|곁들임|토핑|옵션|소스|피클|밥류/.test(category)) return 20;
    return 0;
  }

  // Preserve the original join key for existing app links and price records.
  const REVIEWED_MENU_NAMES = {
    "1022e8b309074e19": {"baemin-13937313-1006393940":["얼큰 소고기육계장","얼큰 소고기육개장"]},
    "20c4d1a484e47732": {"ddangyo-1175137-10000002":["마늘대패삼결살","마늘대패삼겹살"]},
    "237786570786cdce": {"baemin-14926838-1047128666":["치즈떡복이","치즈떡볶이"]},
    "2857b7140087f6ab": {"ddangyo-1202198-10000391":["어니언소스닭겁질튀김","어니언소스닭껍질튀김"]},
    "295dc97b6abaf2e2": {"ddangyo-1199090-10000010":["4. 탕수육+볶음밤1","4. 탕수육+볶음밥1"]},
    "3ca0807ea15bebda": {"yogiyo-3ca0807ea15bebda-88":["허니머드타드소스","허니머스타드소스"]},
    "404f1649d53b97eb": {"ddangyo-1134869-10000165":["된장찌게","된장찌개"],"ddangyo-1134869-10000166":["순두부찌게","순두부찌개"],"ddangyo-1134869-10000172":["부대찌게","부대찌개"],"ddangyo-1134869-10000174":["양푼비빔밥+ 된장찌게 (2인)","양푼비빔밥+ 된장찌개 (2인)"]},
    "420af240943ff849": {"ddangyo-1317034-10000019":["[치즈가득] 완전쫀듯 찹쌀치즈볼(3가지 시즈닝맛 선택)","[치즈가득] 완전쫀득 찹쌀치즈볼(3가지 시즈닝맛 선택)"]},
    "57ae8848b4ccc2a1": {"ddangyo-1216976-10000062":["낚지볶음(국산)","낙지볶음(국산)"],"ddangyo-1216976-10000057":["육계장","육개장"]},
    "793ce4c7d0f32994": {"ddangyo-1133251-10000024":["붉닭고구마피자","불닭고구마피자"]},
    "7b80f8d10b67089e": {"ddangyo-1235670-30000548":["허니머드타드 소스","허니머스타드 소스"]},
    "90e006413bc79cbc": {"ddangyo-1237244-10000007":["옛날양배추셀러드","옛날양배추샐러드"]},
    "a41099f14d13ccbd": {"baemin-14310365-1033621958":["[중화풍]매꼼오징어볶음면","[중화풍]매콤오징어볶음면"]},
    "a8c1d5512cb8e4f4": {"baemin-14797889-1040964277":["분포후에 쌀국수(매콤한쌀국수)","분보후에 쌀국수(매콤한쌀국수)"]},
    "abb76aa470e26f7a": {"ddangyo-1218446-10000036":["고구마불닭피자스폐셜","고구마불닭피자스페셜"]},
    "b16e0ede6fecba9f": {"ddangyo-1277865-10000454":["얼사박 각성제 lced (한잔 때리고 일 시작)","얼사박 각성제 Iced (한잔 때리고 일 시작)"],"ddangyo-1277865-10000274":["시원한 하우스 수박 (가득욕량)","시원한 하우스 수박 (가득용량)"]},
    "db28774d00c0d9ba": {"ddangyo-1181454-10000002":["짜짱+짬뽕+탕수육[미니]","짜장+짬뽕+탕수육[미니]"],"ddangyo-1181454-10000004":["짜짱+볶음밥+탕수육[미니]","짜장+볶음밥+탕수육[미니]"]},
    "dddc8ea5032e3c62": {"ddangyo-1226541-10000126":["그린티라뗴","그린티라떼"]},
    "e1dce2b840e4cd65": {"baemin-14509425-1021076812":["사리곱배기","사리곱빼기"]},
    "e66f136d0e468b6e": {"baemin-13326416-1037069949":["팹시 제로콜라1.25L","펩시 제로콜라1.25L"]},
    "fa5bca3967c25462": {"baemin-10469944-1034294138":["펲시제로355ml","펩시제로355ml"]},
  };

  function reviewedMenuTitle(item, names) {
    if (!names || !item) return item;
    const pair = Object.hasOwn(names, item.id) && names[item.id];
    const next = pair && item.name === pair[0] ? {...item, __catalogName: item.name, name: pair[1]} : item;
    if (!item.__variants?.length) return next;
    return {...next, __variants: item.__variants.map(variant => reviewedMenuTitle(variant, names))};
  }

  function orderedMenu(menu) {
    const items = Array.isArray(menu?.items) ? menu.items : [];
    return {
      ...menu,
      items: items
        .map((item, index) => ({item, index, priority: menuDisplayPriority(item)}))
        .sort((a, b) => a.priority - b.priority || a.index - b.index)
        .map(entry => reviewedMenuTitle(entry.item, REVIEWED_MENU_NAMES[menu.storeId]))
    };
  }

  async function fetchMenuOrderLinkData(file) {
    try {
      const response = await fetch(`${MENU_ORDER_LINK_ROOT}${file}?v=${MENU_ORDER_LINK_VERSION}`);
      return response.ok ? await response.json() : null;
    } catch {
      return null;
    }
  }

  function loadMenuOrderLinkIndex() {
    return menuOrderLinkIndex ??= fetchMenuOrderLinkData('index.json');
  }

  function loadMenuOrderLinks(storeId) {
    const id = String(storeId || '');
    if (!/^[a-f0-9]{14,16}$/i.test(id)) return Promise.resolve(null);
    if (!menuOrderLinkRequests.has(id)) {
      const pending = loadMenuOrderLinkIndex().then(async index => {
        if (!Array.isArray(index?.stores) || !index.stores.includes(id)) return null;
        const data = await fetchMenuOrderLinkData(`${id}.json`);
        return data?.storeId === id ? data : null;
      });
      menuOrderLinkRequests.set(id, pending);
    }
    return menuOrderLinkRequests.get(id);
  }

  function loadMenuPriceComparison(storeId) {
    if (!SHOW_MENU_PRICE_COMPARISON || !/^[a-f0-9]{14,16}$/i.test(storeId)) return Promise.resolve(null);
    if (!menuPriceRequests.has(storeId)) {
      const request = loadMenuOrderLinkIndex().then(async index => {
        if (!Array.isArray(index?.storesWithPrices) || !index.storesWithPrices.includes(storeId)) return null;
        const response = await fetch(`data/menu-order-prices/${storeId}.json`, {cache: 'no-store'});
        const data = response.ok ? await response.json() : null;
        return data?.storeId === storeId ? data : null;
      }).catch(() => null).finally(() => menuPriceRequests.delete(storeId));
      menuPriceRequests.set(storeId, request);
    }
    return menuPriceRequests.get(storeId);
  }

  async function loadReviewedMenuPrices(storeId) {
    if (!SHOW_MENU_PRICE_COMPARISON) return null;
    const index = await loadMenuOrderLinkIndex();
    const ids = index?.storesWithReviewedMenus;
    return Array.isArray(ids) && ids.includes(String(storeId)) ? loadMenuPriceComparison(storeId) : null;
  }

  async function loadCoupangMenuAdditions(storeId) {
    if (!/Android/i.test(window.navigator?.userAgent || '')) return null;
    const index = await loadMenuOrderLinkIndex();
    const supplementalStores = index?.storesWithCoupangAdditions;
    return Array.isArray(supplementalStores) && supplementalStores.includes(String(storeId)) ? loadMenuOrderLinks(storeId) : null;
  }

  function appendCoupangMenuAdditions(menu, store, data) {
    if (!menu || !Array.isArray(data?.coupangExtraMenuIds) || !data.coupangStoreUrl ||
        data.coupangStoreUrl !== channelUrl(orderChannels(store).externalOrder?.coupangEats)) return menu;
    const items = Array.isArray(menu.items) ? menu.items : [];
    const existingLinks = new Set(items.flatMap(item => [item.id, ...(item.__sourceIds || [])])
      .map(id => data.menus?.[id]?.links?.coupang).filter(Boolean));
    const additions = [];
    const storeUrl = new URL(data.coupangStoreUrl, location.href);
    const storeId = storeUrl.searchParams.get('storeId');
    const category = '쿠팡이츠 메뉴';
    for (const id of data.coupangExtraMenuIds) {
      const name = data.menus?.[id]?.name;
      if (!menuOrderLinkName(name)) continue;
      const address = menuLinksForStore(store, {id, name}, data).coupang;
      if (!address || existingLinks.has(address)) continue;
      const url = new URL(address);
      const dishId = url.searchParams.get('dishId');
      if (url.origin !== 'https://web.coupangeats.com' || url.pathname !== '/share' ||
          url.searchParams.get('storeId') !== storeId || !/^\d{1,12}$/u.test(dishId || '') ||
          id !== `coupang-verified-${storeId}-${dishId}`) continue;
      existingLinks.add(address);
      additions.push({id, name, category, description: '', image: '', __sourceIds: [id]});
    }
    if (!additions.length) return menu;
    return {...menu, items: [...items, ...additions], categories: [...new Set([...(menu.categories || []), category])]};
  }

  function appendReviewedMenuAdditions(menu, store, prices, includeStarting = true) {
    if (!menu || prices?.storeId !== String(store?.id) || !Array.isArray(prices?.verifiedMenuAdditions)) return menu;
    const channels = menuPriceChannels(store);
    const categories = {mukkebi: '먹깨비 메뉴', ddangyo: '땡겨요 메뉴', yogiyo: '요기요 메뉴'};
    const items = Array.isArray(menu.items) ? menu.items : [];
    const existing = items.flatMap(item => [item, ...(item.__variants || [])]);
    const ids = new Set(existing.flatMap(item => [item.id, ...(item.__sourceIds || [])]));
    const distinct = name => String(name || '').normalize('NFC').toLowerCase().replace(/\s+/gu, '');
    // A family heading can hide different sizes. Only compare orderable items.
    const names = new Set(items.flatMap(item => item.__variants?.length ? item.__variants : [item])
      .filter(item => !String(item.id).startsWith('coupang-verified-')).map(item => distinct(item.name)));
    const extras = items.filter(item => String(item.id).startsWith('coupang-verified-'));
    const combined = new Map();
    const additions = [];
    for (const pair of prices.verifiedMenuAdditions) {
      if (!Array.isArray(pair)) continue;
      const [key, id] = pair;
      const match = /^pc-(mukkebi|ddangyo|yogiyo)-\d{1,18}-\d{1,18}$/u.exec(id);
      if (!match || key !== match[1] || ids.has(id) || ids.has(id.slice(3))) continue;
      const url = channelUrl(channels[key]);
      const sources = key === 'yogiyo' ? [prices.listingStart] : [prices.catalogPrices];
      const source = sources.map(group => group?.[key]).find(data => menuCatalogMatchesStore(key, data?.storeUrl, url) && data.items?.[id]);
      const name = source?.items[id].name;
      if (typeof name !== 'string' || !distinct(name) || name.length > 95 || names.has(distinct(name)) ||
          /[\u0000-\u001f<>]|https?:\/\/|회원전용|주류|미성년/iu.test(name)) continue;
      const item = {id, name, category: categories[key], description: '', image: '', __sourceIds: [id], __reviewedAddition: true};
      const offer = menuAppPrice(prices, key, '', item, channels[key], includeStarting);
      if (!offer.amount || !offer.checked) continue;
      ids.add(id);
      names.add(distinct(name));
      // Android includes additional Coupang dishes. Keep the verified link on its original card.
      const same = extras.filter(extra => extra.name === name);
      if (same.length === 1 && key !== 'yogiyo') {
        const extra = same[0];
        combined.set(extra, {...extra, __sourceIds: [...(extra.__sourceIds || [extra.id]), id]});
      } else {
        additions.push(item);
      }
    }
    if (!additions.length && !combined.size) return menu;
    return {...menu, items: [...items.map(item => combined.get(item) || item), ...additions],
      categories: [...new Set([...(menu.categories || []), ...additions.map(item => item.category)])]};
  }

  function menuOrderLinkName(name) {
    return String(name || '').normalize('NFKC').replace(/\s+/gu, '');
  }

  function selectedMenuOrderLinks(item, menuLinks) {
    const name = menuOrderLinkName(item.__catalogName || item.name);
    const ids = new Set([item.id, ...(item.__sourceIds || [])].filter(Boolean));
    const found = new Map();
    for (const id of ids) {
      if (!menuLinks || !Object.hasOwn(menuLinks, id)) continue;
      const record = menuLinks[id];
      const projectedName = window.daedongMenuFamilies?.publicName?.(record?.name);
      if (menuOrderLinkName(record?.name) !== name &&
          (!projectedName || menuOrderLinkName(projectedName) !== name)) continue;
      for (const [key, address] of Object.entries(record.links || {})) {
        if (!Object.hasOwn(MENU_ORDER_LINK_HOSTS, key) || typeof address !== 'string') continue;
        let link;
        try {
          link = new URL(address);
        } catch {
          continue;
        }
        if (link.protocol !== 'https:' || link.username || link.password || link.port ||
            !MENU_ORDER_LINK_HOSTS[key].includes(link.hostname)) continue;
        if (!found.has(key)) found.set(key, new Set());
        found.get(key).add(link.href);
      }
    }
    return Object.fromEntries([...found].filter(([, links]) => links.size === 1)
      .map(([key, links]) => [key, [...links][0]]));
  }

  function channelUrl(channel) {
    return channel?.url || channel?.appLink || '';
  }

  function menuLinksForStore(store, item, data, includeMobileLinks = false) {
    const links = selectedMenuOrderLinks(item, data.menus);
    const channels = orderChannels(store);
    const android = includeMobileLinks || /Android/i.test(window.navigator?.userAgent || '');
    if (data.baeminStoreUrl && links.baemin &&
        data.baeminStoreUrl !== channelUrl(channels.externalOrder?.baemin)) {
      delete links.baemin;
    }
    if (data.yogiyoStoreUrl && links.yogiyo &&
        (data.yogiyoStoreUrl !== channelUrl(channels.externalOrder?.yogiyo) ||
          (new URL(links.yogiyo).hostname === 'yogiyo.airbridge.io' && !android))) {
      delete links.yogiyo;
    }
    if (data.ddangyoStoreUrl && (!android || data.ddangyoStoreUrl !== channelUrl(channels.primaryOrder?.ddangyo))) {
      delete links.ddangyo;
    }
    if (data.coupangStoreUrl && links.coupang) {
      const current = channelUrl(channels.externalOrder?.coupangEats);
      if (!android) delete links.coupang;
      else if (data.coupangStoreUrl !== current) {
        // A new share key is valid only for the specific dish verified on that route.
        const row = data.menus?.[item.id];
        const shop = /^https:\/\/web\.coupangeats\.com\/share\?storeId=(\d+)&dishId&key=[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/u;
        const dish = /^https:\/\/web\.coupangeats\.com\/share\?storeId=(\d+)&dishId=\d+&key=[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/u;
        const id = shop.exec(current)?.[1];
        if (!id || shop.exec(data.coupangStoreUrl)?.[1] !== id || dish.exec(links.coupang)?.[1] !== id ||
            row?.coupangVerifiedRoute !== current || row?.links?.coupang !== links.coupang) delete links.coupang;
      }
    }
    if (data.mukkebiStoreUrl && links.mukkebi &&
        data.mukkebiStoreUrl.replace(/^http:/i, 'https:') !== channelUrl(channels.primaryOrder?.mukkebi).replace(/^http:/i, 'https:')) {
      delete links.mukkebi;
    }
    return links;
  }

  function phoneHref(channel) {
    const directPhone = String(channel?.phone || '').replace(/\D/g, '');
    if (directPhone) return `tel:${directPhone}`;
    const url = channelUrl(channel);
    if (String(url).startsWith('tel:')) return url;
    const routePhone = String(url).match(/tel(\d{9,12})/i)?.[1] || '';
    return routePhone ? `tel:${routePhone}` : url;
  }

  function storeIconMarkup() {
    return `
      <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <path d="M12 27v24h40V27M9 24l6-13h34l6 13" fill="none" stroke="#ff4d1f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9 24c0 7 11 7 11 0 0 7 12 7 12 0 0 7 12 7 12 0 0 7 11 7 11 0M25 51V38h14v13" fill="none" stroke="#ff4d1f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `;
  }

  function phoneIconMarkup() {
    return `
      <svg viewBox="0 0 28 28" aria-hidden="true" focusable="false">
        <circle cx="14" cy="14" r="13" fill="#ff7756"></circle>
        <path d="M9.2 7.8c.7-.7 1.7-.5 2.2.3l1.5 2.5c.4.7.3 1.5-.3 2l-1.2 1c1.1 2.2 2.8 3.9 5 5l1.1-1.2c.5-.6 1.3-.7 2-.3l2.5 1.5c.8.5 1 1.5.3 2.2l-1.2 1.2c-1.1 1.1-2.8 1.4-4.2.7-5.5-2.6-9-6.1-11.6-11.6-.7-1.4-.4-3.1.7-4.2Z" fill="#fff" stroke="#fff" stroke-width=".7" stroke-linejoin="round"></path>
      </svg>
    `;
  }

  function channelIcon(key, channel) {
    if (key === 'direct' || key === 'naver_order') {
      return storeIconMarkup();
    }
    if (key === 'brand') {
      return channel?.icon
        ? `<img src="${escapeMenuHtml(window.mobilePhotoPath?.(channel.icon) || channel.icon)}" alt="">`
        : storeIconMarkup();
    }
    if (key === 'mukkebi' || key === 'ddangyo') {
      const compactHomeIcon = document.querySelector(`[data-order-key="${key}"] img`)?.getAttribute('src');
      const fallback = key === 'mukkebi' ? 'assets/mukkebi-v7.mobile.webp' : 'assets/ddangyo-v7.mobile.webp';
      return `<img src="${escapeMenuHtml(compactHomeIcon || fallback)}" alt="">`;
    }
    if (key === 'ondongne') return '<img src="assets/ondongne.mobile.webp" alt="">';
    if (key === 'phone') return phoneIconMarkup();
    return '';
  }

  function pushMenuHistory(layer) {
    const nextState = {...(history.state || {}), [MENU_HISTORY.preview]: true};
    if (layer === 'search') nextState[MENU_HISTORY.search] = true;
    if (layer === 'order') nextState[MENU_HISTORY.order] = true;
    try {
      history.pushState(nextState, '', location.href);
      return true;
    } catch {
      return false;
    }
  }

  let menuCloseGestureTimer = 0;

  function guardMenuCloseGesture() {
    document.documentElement.dataset.daedongMenuCloseGesture = '1';
    window.clearTimeout(menuCloseGestureTimer);
    menuCloseGestureTimer = window.setTimeout(() => {
      delete document.documentElement.dataset.daedongMenuCloseGesture;
    }, 600);
  }

  function requestMenuLayerBack(layer, fallback) {
    window.daedongConfirmIntentionalSurfaceNavigation?.();
    if (history.state?.[MENU_HISTORY[layer]]) {
      fallback();
      document.documentElement.dataset.daedongMenuHistoryClose = '1';
      history.back();
      return;
    }
    fallback();
  }

  function requestCloseMenuPreview() {
    window.daedongConfirmIntentionalSurfaceNavigation?.();
    const state = history.state || {};
    guardMenuCloseGesture();
    closeMenuPreview();
    if (state[MENU_HISTORY.preview] || state[MENU_HISTORY.search] || state[MENU_HISTORY.order]) {
      const cleanState = {...state};
      delete cleanState[MENU_HISTORY.preview];
      delete cleanState[MENU_HISTORY.search];
      delete cleanState[MENU_HISTORY.order];
      try {
        history.replaceState(cleanState, '', location.href);
      } catch {
        // The visual close must still win even if a restrictive webview rejects history replacement.
      }
    }
  }

  function activateMenuPreviewClose(event) {
    const now = performance.now();
    if (menuCloseActivatedAt > 0 && now - menuCloseActivatedAt < 700) return false;
    menuCloseActivatedAt = now;
    event?.preventDefault?.();
    event?.stopImmediatePropagation?.();
    requestCloseMenuPreview();
    return true;
  }

  function menuPreviewCloseTarget(event) {
    return event.target?.closest?.('[data-menu-preview-close]') || null;
  }

  function menuCloseTouchByIdentifier(list, identifier) {
    return [...(list || [])].find(touch => touch.identifier === identifier) || null;
  }

  function onMenuCloseTouchStart(event) {
    if (event.touches?.length !== 1) return;
    const target = menuPreviewCloseTarget(event);
    const touch = event.changedTouches?.[0] || event.touches[0];
    if (!target || !touch) return;
    menuCloseTouches.set(touch.identifier, {
      target,
      x: touch.clientX,
      y: touch.clientY,
      moved: false
    });
  }

  function onMenuCloseTouchMove(event) {
    for (const [identifier, state] of menuCloseTouches) {
      const touch = menuCloseTouchByIdentifier(event.touches, identifier)
        || menuCloseTouchByIdentifier(event.changedTouches, identifier);
      if (!touch) continue;
      if (Math.hypot(touch.clientX - state.x, touch.clientY - state.y) > 10) state.moved = true;
    }
  }

  function onMenuCloseTouchCancel(event) {
    for (const touch of [...(event.changedTouches || [])]) menuCloseTouches.delete(touch.identifier);
  }

  function onMenuCloseTouchEnd(event) {
    for (const touch of [...(event.changedTouches || [])]) {
      const state = menuCloseTouches.get(touch.identifier);
      if (!state) continue;
      menuCloseTouches.delete(touch.identifier);
      if (state.moved || (menuCloseActivatedAt > 0 && performance.now() - menuCloseActivatedAt < 700)) continue;
      const hit = document.elementFromPoint(touch.clientX, touch.clientY);
      const target = hit?.closest?.('[data-menu-preview-close]')
        || menuPreviewCloseTarget(event)
        || (state.target?.isConnected ? state.target : null);
      if (!target) continue;
      activateMenuPreviewClose(event);
      return;
    }
  }

  function orderChannels(store) {
    if (!store || typeof resolveStoreChannels !== 'function') {
      return {primaryOrder: {}, externalOrder: {}};
    }
    return resolveStoreChannels(store) || {primaryOrder: {}, externalOrder: {}};
  }

  function rehearsalView() {
    if (typeof window === 'undefined' ||
        !['preview.daedongmap.com', '127.0.0.1', 'localhost'].includes(window.location?.hostname)) return false;
    return new URLSearchParams(window.location.search).get('food-rehearsal') === '1';
  }

  function rehearsalDirectOrder(store, item) {
    if (!rehearsalView() || ![
      '7bc7239e6b509c44', '84c118675c0caa4c', 'd86586aaef8454c9',
      '04910f606ba038a6', '7697e395ee4399f2', 'f7385d8006310630'
    ].includes(store?.id)) return null;
    const url = new URL('http://127.0.0.1:9055/');
    url.searchParams.set('store', store.id);
    if (item?.name) url.searchParams.set('menuName', item.name);
    return {url: url.href, directOrderVerified: true};
  }

  function primaryOrderMarkup(store, menuLinks, excludeComparisonApps = false, selectedItem = null) {
    const channels = orderChannels(store);
    const rehearsal = rehearsalDirectOrder(store, selectedItem);
    const definitions = [
      ['direct', rehearsal || channels.primaryOrder?.directOrder,
        rehearsal ? '가게바로주문 · 시연' : '가게바로주문 결제하기',
        rehearsal ? '여기서저기로 시연 주문' : '가게가 등록한 주문 페이지로 이동'],
      ['brand', channels.primaryOrder?.brandApp, '브랜드앱', '브랜드 공식 앱으로 이동'],
      ['mukkebi', channels.primaryOrder?.mukkebi, '먹깨비', '먹깨비로 주문'],
      ['ddangyo', channels.primaryOrder?.ddangyo, '땡겨요', '땡겨요로 주문'],
      ['ondongne', channels.primaryOrder?.ondongne, '온동네', '온동네로 주문'],
      ['naver_order', channels.primaryOrder?.naverOrder, '네이버 주문', '이 매장의 네이버 주문 페이지로 이동'],
      ['phone', channels.primaryOrder?.phoneOrder, '전화주문하기', '통화 중에도 이 메뉴를 계속 볼 수 있어요']
    ];
    const available = definitions.filter(([key, channel]) =>
      !(excludeComparisonApps && (key === 'mukkebi' || key === 'ddangyo')) &&
      Boolean(menuLinks?.[key] || (channel && (channelUrl(channel) || channel.phone))));
    if (!available.length) return excludeComparisonApps ? '' : '<p class="menu-order-empty">현재 연결된 주문방법을 확인 중입니다.</p>';
    return available.map(([key, channel, label, note]) => {
      const menuHref = menuLinks?.[key];
      const rawHref = menuHref || (key === 'phone' ? phoneHref(channel) : channelUrl(channel));
      const destination = menuHref ? '메뉴 상세로 이동'
        : ['mukkebi', 'ddangyo'].includes(key) ? '가게에서 메뉴 선택' : note;
      const href = escapeMenuHtml(rawHref);
      const external = rawHref && !rawHref.startsWith('tel:') ? ' target="_blank" rel="noopener"' : '';
      const emphasis = key === 'direct' ? ' menu-order-card-direct' : key === 'phone' ? ' menu-order-card-phone' : '';
      if (key === 'direct' && channel.directOrderVerified !== true) {
        return `
          <button class="menu-order-card${emphasis} menu-order-card-coming-soon" type="button" disabled data-menu-order="direct" aria-label="가게바로주문 준비중">
            <span class="menu-order-icon">${channelIcon(key, channel)}</span>
            <span><b>가게바로주문</b><small>(준비중)</small></span>
            <strong>준비중</strong>
          </button>
        `;
      }
      return `
        <a class="menu-order-card${emphasis}" href="${href}"${external} data-menu-order="${key}">
          <span class="menu-order-icon">${channelIcon(key, channel)}</span>
          <span><b>${label}</b><small>${destination}</small></span>
          <strong>›</strong>
        </a>
      `;
    }).join('');
  }

  function formattedMenuAppPrice(prices, key, link) {
    return formatMenuAppAmount(link && prices?.prices?.[key]?.[link]);
  }

  function formatMenuAppAmount(amount) {
    if (Number.isSafeInteger(amount) && amount > 0) return `${menuPriceFormatter.format(amount)}원`;
    if (Number.isSafeInteger(amount?.min) && Number.isSafeInteger(amount?.max) &&
        amount.min > 0 && amount.max > amount.min) return `${menuPriceFormatter.format(amount.min)}~${menuPriceFormatter.format(amount.max)}원`;
    return '';
  }

  function priceCheckedLabel(value) {
    const timestamp = Date.parse(value);
    return Number.isFinite(timestamp) ? `${menuPriceDateFormatter.format(timestamp)} 확인` : '';
  }

  function menuCatalogMatchesStore(key, stored, current) {
    if (typeof stored !== 'string' || typeof current !== 'string' || !stored) return false;
    if (stored === current) return true;
    if (key !== 'mukkebi') return false;
    // Historical store routes vary only in scheme. Keep the original link for navigation.
    const route = /^https?:\/\/mukkebi\.com\/shop\.php\?data=([0-9]{1,18})$/u;
    const id = route.exec(stored)?.[1];
    return !!id && id === route.exec(current)?.[1];
  }

  function menuAppPrice(prices, key, link, item, channel, display = false) {
    const amount = formattedMenuAppPrice(prices, key, link);
    if (amount) {
      const info = key === 'mukkebi' && prices.mukkebiPriceNotes?.[link];
      const note = info && info.amount === prices.prices[key][link] ? (
        info.kind === 'initial' && Number.isSafeInteger(info.listed) && info.listed > 0 && info.amount > info.listed
          ? (info.baseSize || '기본가') + ' ' + formatMenuAppAmount(info.listed) +
            ' · ' + (info.selection || '선택 옵션') + ' +' + formatMenuAppAmount(info.amount - info.listed) :
        info.kind === 'small' ? '소 사이즈 기준' :
        info.kind === 'sale' && info.listed > info.amount ? '할인 전 ' + formatMenuAppAmount(info.listed) : ''
      ) : '';
      return {amount, checked: priceCheckedLabel(prices?.priceCheckedAt?.[key]?.[link] || prices?.checkedAt?.[key]), note};
    }
    const catalog = prices?.catalogPrices?.[key];
    const listing = display && key === 'yogiyo' && prices?.listingStart?.[key];
    const start = listing && item && listing.items?.[item.id];
    if (start && listing.storeUrl && listing.storeUrl === channelUrl(channel) && start.name === (item.__catalogName || item.name) &&
        !(item.__sourceIds || [item.id]).some(id => catalog?.items?.[id]) &&
        Number.isSafeInteger(start.amount) && start.amount > 0 && priceCheckedLabel(start.checkedAt)) {
      return {amount: formatMenuAppAmount(start.amount) + '부터', checked: priceCheckedLabel(start.checkedAt)};
    }
    if (!item || !catalog || !menuCatalogMatchesStore(key, catalog.storeUrl, channelUrl(channel))) return {};
    const entries = (item.__sourceIds || [item.id]).map(id => catalog.items?.[id]).filter(entry => entry?.name === (item.__catalogName || item.name))
      .map(entry => ({amount: formatMenuAppAmount(entry.amount),
        checkedAt: entry.checkedAt, regular: entry.regularAmount > entry.amount && Number.isSafeInteger(entry.regularAmount)
          ? formatMenuAppAmount(entry.regularAmount) : ''})).filter(entry => entry.amount);
    const amounts = new Set(entries.map(entry => entry.amount));
    if (amounts.size !== 1) return {};
    entries.sort((a, b) => Date.parse(b.checkedAt) - Date.parse(a.checkedAt));
    const quote = {amount: entries[0].amount, checked: priceCheckedLabel(entries[0].checkedAt)};
    if (key === 'mukkebi' && entries[0].regular && entries.every(e => e.regular === entries[0].regular)) {
      quote.note = '할인 전 ' + entries[0].regular;
    }
    return quote;
  }

  function knownProductionMenuLinks(store, linkItem) {
    if (!linkItem) return {};
    if (linkItem.__catalogName) linkItem = {...linkItem, name: linkItem.__catalogName};
    const channels = orderChannels(store);
    const knownLinks = {};
    const baeminUrl = window.daedongBaeminSelectedMenus?.href(store.id, linkItem, channelUrl(channels.externalOrder?.baemin));
    if (baeminUrl) knownLinks.baemin = baeminUrl;
    for (const [key, channel] of [
      ['mukkebi', channels.primaryOrder?.mukkebi],
      ['ddangyo', channels.primaryOrder?.ddangyo],
      ['yogiyo', channels.externalOrder?.yogiyo],
      ['coupang', channels.externalOrder?.coupangEats]
    ]) {
      const link = window.daedongProviderMenuLinks?.href(store.id, key, linkItem, channelUrl(channel));
      if (link) knownLinks[key] = link;
    }
    return knownLinks;
  }

  function menuPriceChannels(store) {
    const {primaryOrder, externalOrder} = orderChannels(store);
    return {
      mukkebi: primaryOrder?.mukkebi, ddangyo: primaryOrder?.ddangyo,
      baemin: externalOrder?.baemin, coupang: externalOrder?.coupangEats, yogiyo: externalOrder?.yogiyo
    };
  }

  function estimateMenuTotal({unit, minimum, closed}, count, fee, discount) {
    const won = n => n.toLocaleString('ko-KR') + '원';
    const parse = s => /^(?:\d{1,8}|\d{1,2},\d{3}(?:,\d{3})?)$/.test(s) ? Number(s.replaceAll(',', '')) : NaN;
    if (closed) return {reason: '오늘 정기휴무'};
    if (!Number.isSafeInteger(unit) || unit <= 0) return {reason: '단가 확인 필요'};
    if (!Number.isInteger(count) || count < 1 || count > 99) return {reason: '수량 확인 필요'};
    const subtotal = unit * count;
    if (!Number.isSafeInteger(minimum) || minimum <= 0) return {reason: '최소금액 미확인'};
    if (subtotal < minimum) return {reason: won(minimum - subtotal) + ' 더 담아야 해요'};
    if (!fee) return {reason: '배달비 입력 필요'};
    const delivery = parse(fee);
    const saving = discount === '' ? 0 : parse(discount);
    if (!Number.isFinite(delivery)) return {reason: '배달비 확인 필요'};
    if (!Number.isFinite(saving) || saving > subtotal + delivery) return {reason: '할인액 확인 필요'};
    const total = subtotal + delivery - saving;
    if (!Number.isSafeInteger(total)) return {reason: '금액 확인 필요'};
    return {total, before: subtotal + delivery, saving};
  }

  function hasMenuTerms(o) {
    return !o.closed && Number.isSafeInteger(o.unit) && o.unit > 0 &&
      Number.isSafeInteger(o.minimum) && o.minimum > 0;
  }

  // 여서동 한 배송지에서 확인한 금액이다. 동 전체의 확정 운임으로 사용하지 않는다.
  const menuFeeAreas = {
    '6df173b638236d49': {
      여서동: {
        date: '2026-12-18',
        baemin: {가게배달: [[13000,2300],[36000,1500],[50000,0]]},
        ddangyo: {가게배달: [[13000,1900],[36000,900],[50000,0]]},
        yogiyo: {가게배달: [[13000,1900],[36000,900],[55000,0]]},
        mukkebi: {배달: {menu: '[해장 추천] 콩나물국밥 얼큰', unit: 10000, carts: {2:2900,4:1900,5:1000}}}
      }
    }
  };

  // Public store ID, minimum order and fixed fee at one Yeoseo-dong lookup point.
  // Only use the store conditions attached to the verified app URL.
  const yeoseoDdFees = {
    "0104c356b7c6428c": ["1268766", 20000, 0, "V6AXOD7", "2026-12-19"],
    "04036067da3dde5f": ["1226830", 20000, 0, "3Ji3crc", "2026-12-19"],
    "04910f606ba038a6": ["1215130", 15000, 100, "5Jdwduf", "2026-12-19"],
    "0619092f600c5be4": ["1180349", 18500, 3000, "TtesUwr", "2026-12-19"],
    "068b2ae8fe32874a": ["1131475", 12900, 2000, "5enh7ye", "2026-12-19"],
    "06f2a251304b0a51": ["1290610", 12000, 0, "37n4Mfq", "2026-12-19"],
    "0a4aaf8ee1103e4f": ["1139341", 30000, 0, "mJCLG0Y", "2026-12-19"],
    "113625d415b9f815": ["1174655", 30000, 0, "", "2026-12-19"],
    "11442d3b3328f951": ["1176615", 20000, 0, "UgtJvrk", "2026-12-19"],
    "13c8e99cd1a7d7a1": ["1135861", 15000, 1000, "68EyqLO", "2026-12-19"],
    "20c4d1a484e47732": ["1175137", 20900, 0, "jQUo677", "2026-12-19"],
    "21a676f860851a5a": ["1259766", 15000, 0, "vUEUPCH", "2026-12-19"],
    "28d026e568750a34": ["1138804", 18000, 3000, "", "2026-12-19"],
    "295dc97b6abaf2e2": ["1199090", 12000, 1000, "", "2026-12-19"],
    "2a9d8cca37c85154": ["1175149", 19900, 1900, "FUg3pNF", "2026-12-19"],
    "2d02a2e077e2f5b7": ["1175582", 12000, 0, "", "2026-12-19"],
    "301ec0c8f43636c7": ["1339102", 11900, 1400, "bBEemjf", "2026-12-19"],
    "3100ee478d0cde1f": ["1316816", 25000, 1000, "", "2026-12-19"],
    "315dee55700b0a02": ["1134988", 15000, 0, "xoXbBjx", "2026-12-19"],
    "3163472c4122fa8e": ["1268825", 3000, 0, "Tz1yRQf", "2026-12-19"],
    "36d31c0f01bd0e9a": ["1164372", 14000, 0, "4Vr4NEF", "2026-12-19"],
    "3733c57e37212005": ["1132821", 20000, 0, "RzfP680", "2026-12-19"],
    "39b2241021f9616c": ["1228889", 15000, 0, "oTJnS5x", "2026-12-19"],
    "39f3c8acab504b00": ["1175656", 18000, 0, "12cwC5U", "2026-12-19"],
    "3a6078da746f1953": ["1208725", 12000, 0, "ec6qGUs", "2026-12-19"],
    "3ca0807ea15bebda": ["1363469", 14000, 2000, "", "2026-12-19"],
    "404f1649d53b97eb": ["1134869", 15000, 3000, "JdHJpCo", "2026-12-19"],
    "424a3dadd34b19fa": ["1314426", 14000, 3500, "LCROEJo", "2026-12-19"],
    "455d17a622d0d0e8": ["1175142", 3000, 0, "H1mraoW", "2026-12-19"],
    "4597954f924a4979": ["1208489", 20000, 0, "QbTvzo3", "2026-12-19"],
    "47b56ab22cab7ce0": ["1216241", 25000, 1000, "1rGPLwo", "2026-12-19"],
    "48033be58064b50c": ["1175814", 15900, 2000, "kt935VK", "2026-12-19"],
    "49470f61773e41e2": ["1152791", 18000, 3000, "cQumn1y", "2026-12-19"],
    "4c6d5dcf82e3e56b": ["1250110", 21000, 0, "hFVFPF9", "2026-12-19"],
    "4ec7dd8e93675267": ["1135872", 10000, 3000, "uYufo8k", "2026-12-19"],
    "508a76b426a6dc38": ["1278967", 12000, 1000, "", "2026-12-19"],
    "5715d93adf0f739c": ["1137928", 17900, 0, "", "2026-12-19"],
    "585904750de0000c": ["1204994", 23000, 0, "r7ihWQo", "2026-12-19"],
    "5c623277799849cd": ["1214497", 14000, 1900, "", "2026-12-19"],
    "6047251f50214125": ["1178291", 12900, 2000, "Yk74iGN", "2026-12-19"],
    "60ea2342c71bd2f6": ["1175120", 15900, 0, "d4AymKz", "2026-12-19"],
    "6390834d3238c3eb": ["1175753", 26000, 0, "51LzxQf", "2026-12-19"],
    "68ba9ebef219905e": ["1164193", 11000, 0, "moUx7v1", "2026-12-19"],
    "6b9cd0db516caad6": ["1360110", 5000, 500, "", "2026-12-19"],
    "6c0bbc178676cb2e": ["1316862", 15000, 1000, "", "2026-12-19"],
    "6c346115a1a4bed3": ["1234759", 12900, 2000, "", "2026-12-19"],
    "6d48c7e2bca79c18": ["1169335", 19000, 0, "J1z92gs", "2026-12-19"],
    "6ff53b9e03316347": ["1118264", 15000, 3000, "UFJHLBR", "2026-12-19"],
    "709d27cafd434e30": ["1227793", 15000, 500, "Vw7j0wR", "2026-12-19"],
    "796e9fd8e3672604": ["1134984", 15000, 0, "O8tUXsc", "2026-12-19"],
    "7ab5118c20f82e1b": ["1216966", 20000, 0, "0rRhSmR", "2026-12-19"],
    "7bc7239e6b509c44": ["1176197", 15000, 0, "4kCXp4R", "2026-12-19"],
    "7c03a236a9c011b4": ["1198511", 15000, 2000, "F23gMS2", "2026-12-19"],
    "7c9ca9471d15acc4": ["1175221", 16000, 0, "PxRU11i", "2026-12-19"],
    "7d9f7e5be4bb49db": ["1133515", 23500, 1500, "zHZtp7U", "2026-12-19"],
    "7e19c55f7f55538d": ["1118777", 15000, 3000, "Ms92vsH", "2026-12-19"],
    "7f48f499a367b2b8": ["1134874", 25000, 0, "", "2026-12-19"],
    "814e74bdb10935c0": ["1137877", 7500, 2500, "", "2026-12-19"],
    "81f4a2d7ef343793": ["1285790", 25000, 0, "RT91cbq", "2026-12-19"],
    "82fb6c389b7aced5": ["1259768", 14900, 0, "dGJ5tvE", "2026-12-19"],
    "83a409add1950550": ["1138020", 20000, 2000, "huYbT4F", "2026-12-19"],
    "83efed7d2768d111": ["1244259", 15000, 3000, "", "2026-12-19"],
    "84c118675c0caa4c": ["1176199", 15000, 0, "HEM8Sgo", "2026-12-19"],
    "851e8e945b0281ea": ["1176298", 18900, 0, "", "2026-12-19"],
    "869f7cbe9df9ca9a": ["1118830", 15000, 3000, "Z8LgRUy", "2026-12-19"],
    "86df23f2e79b3bb8": ["1290928", 20000, 2000, "jx3D338", "2026-12-19"],
    "879de86ac80a2c3d": ["1225957", 22900, 0, "", "2026-12-19"],
    "884076b36adf9697": ["1216979", 17000, 0, "", "2026-12-19"],
    "884d23981fd2429a": ["1195676", 20000, 0, "fFJkCjM", "2026-12-19"],
    "895a9425dc41ddf7": ["1224730", 20000, 1000, "BmWhhb7", "2026-12-19"],
    "8c32ac5fa89bf428": ["1175144", 20900, 0, "Svirsbs", "2026-12-19"],
    "90808050c7cbff32": ["1343509", 15000, 2900, "YaN3xHB", "2026-12-19"],
    "91622c10687d56dd": ["1179824", 17000, 0, "c8CbNp7", "2026-12-19"],
    "925f6f828599eb4f": ["1207373", 18000, 0, "d6SWtRV", "2026-12-19"],
    "92c0c6cc2688ef0d": ["1221801", 18000, 2500, "JvenUEh", "2026-12-19"],
    "9846929c4427576a": ["1120968", 19900, 0, "LGe0H32", "2026-12-19"],
    "996f54c7c66ec979": ["1170019", 23000, 2000, "fAaRsnt", "2026-12-19"],
    "9a8243a043f3735c": ["1202670", 15000, 0, "mZp0KYT", "2026-12-19"],
    "9c7b5c85a8c79a6a": ["1340232", 11900, 0, "4cm0Vkw", "2026-12-19"],
    "9cb90900e5057c72": ["1317745", 13000, 4000, "ZTMYH2M", "2026-12-19"],
    "9dcbffc6c6a5ba77": ["1355630", 20000, 0, "", "2026-12-19"],
    "9dfd510d9bacac38": ["1175140", 3000, 0, "XsQjmkF", "2026-12-19"],
    "a031d396da0bd915": ["1137901", 14000, 3000, "", "2026-12-19"],
    "a089d1d54720b48e": ["1138433", 14900, 1500, "KLHLcXa", "2026-12-19"],
    "a694212fc736ef45": ["1235826", 8000, 3500, "", "2026-12-19"],
    "a6f3cc0da6d5c044": ["1273824", 19000, 2000, "VFGnKkP", "2026-12-19"],
    "a6ff0bcfc0afe5b6": ["1138331", 19000, 0, "vYrtFPS", "2026-12-19"],
    "abd3c4c1fae55d22": ["1157494", 10000, 3500, "222yGDP", "2026-12-19"],
    "ac32669b8752e48b": ["1133573", 9900, 3000, "", "2026-12-19"],
    "ac8d6d71732856d2": ["1218753", 25000, 0, "71QYhRw", "2026-12-19"],
    "b5e31af3d61fc8fe": ["1133399", 16000, 0, "5hQT0hN", "2026-12-19"],
    "b9501772f0f6b1fb": ["1135973", 15000, 2000, "F6b6Lk7", "2026-12-19"],
    "ba7577041d64a394": ["1216108", 13000, 0, "acPAmKj", "2026-12-19"],
    "bb036844c501c40a": ["1335915", 15000, 500, "HwuCmTH", "2026-12-19"],
    "bc6152833cd076f5": ["1273830", 19000, 2000, "3QxZyDN", "2026-12-19"],
    "bc89627508bf7a16": ["1210893", 15000, 0, "EV4M2qT", "2026-12-19"],
    "bceccf3d5d1009d1": ["1142817", 10000, 2900, "", "2026-12-19"],
    "bd9e87dc55b20b99": ["1211442", 13000, 1000, "AOUHuML", "2026-12-19"],
    "c057c0a0076a8eb1": ["1339406", 14000, 2000, "", "2026-12-19"],
    "c56d65926bf2b224": ["1173653", 17000, 2000, "h3rPiwO", "2026-12-19"],
    "c7a234ae0185bdee": ["1339404", 15000, 2000, "", "2026-12-19"],
    "c8633f33e72e2e0a": ["1271705", 15000, 2000, "8NzkSL0", "2026-12-19"],
    "cd2ecfcd707cd2c7": ["1196077", 18000, 3000, "3BOtGLO", "2026-12-19"],
    "cfbe5cf5a951a422": ["1259578", 13000, 0, "", "2026-12-19"],
    "d09fa15da80ff88e": ["1246432", 15000, 1000, "uwWsdEZ", "2026-12-19"],
    "d556f1478e479e75": ["1116741", 18000, 1000, "J2cjSq6", "2026-12-19"],
    "d5a91ccf9edca566": ["1138779", 19000, 0, "vxJ15LZ", "2026-12-19"],
    "d63ddce8d5bb466b": ["1175145", 24900, 0, "VajhuVo", "2026-12-19"],
    "d79722d51c71da59": ["1213984", 22000, 0, "o4Uozqi", "2026-12-19"],
    "d86586aaef8454c9": ["1176198", 15000, 0, "SAORPPi", "2026-12-19"],
    "dabbebff4fca3c56": ["1192583", 11900, 2500, "GesMowg", "2026-12-19"],
    "dba6beeeb774318f": ["1218502", 17000, 0, "SvxiM0o", "2026-12-19"],
    "dddbfea45ca50ef8": ["1360111", 5000, 500, "", "2026-12-19"],
    "df0dbbc6c7f50e68": ["1139342", 14300, 0, "", "2026-12-19"],
    "e4d80f7d9fe12291": ["1211445", 13000, 1000, "Hcoo3qg", "2026-12-19"],
    "e6ac7de74abcd1d9": ["1138000", 15000, 0, "jJUpis6", "2026-12-19"],
    "e9987143c4d2590a": ["1137900", 15000, 2500, "", "2026-12-19"],
    "eb850ecfb17945a7": ["1312282", 12800, 0, "sA5Rs9Q", "2026-12-19"],
    "ec911391ba907955": ["1360107", 5000, 500, "tFzvjae", "2026-12-19"],
    "ecbf6e38294f1f79": ["1353929", 15900, 3500, "q7FLqba", "2026-12-19"],
    "ed2d9957f0a6e2a9": ["1187275", 25000, 1000, "mpvA4wQ", "2026-12-19"],
    "edd16499c460ff96": ["1210307", 23900, 3500, "Sn7wQk1", "2026-12-19"],
    "eece2e5afa1bbfcd": ["1133220", 10500, 2000, "", "2026-12-19"],
    "fa5bca3967c25462": ["1175790", 17000, 0, "AkdMHga", "2026-12-19"],
    "fbf90dcb8bf85a24": ["1138553", 18000, 0, "uW07D2N", "2026-12-19"],
    "fe09f5cbf190ca3d": ["1135719", 13000, 0, "", "2026-12-19"],
    "fe6328f970d2d3e2": ["1360103", 5000, 500, "", "2026-12-19"],
  };

  function menuFeeArea(saved) {
    const text = String(saved?.address || '').trim();
    if (!/(?:^|\s)여수시(?:\s|$)/u.test(text)) return '';
    const area = String(saved.addressArea || saved.area || '').trim();
    const local = text.split(/여수시\s+/u).at(-1);
    const town = local.match(/^([가-힣]+[읍면])\s/u)?.[1];
    const village = town && local.match(/\(([가-힣]+리)(?=[,)])/u)?.[1];
    if (village && !/^[가-힣]+[읍면]\s+[가-힣]+리(?=\s|$)/u.test(local)) {
      const name = town + ' ' + village;
      return !area || ['여수시 전체',town,village,name].includes(area) ? name : '';
    }
    const rural = local.match(/^([가-힣]+[읍면])\s+([가-힣]+리)(?=[\s,)]|$)/u);
    if (rural) return area && area !== '여수시 전체' && ![rural[0],rural[1],rural[2]].includes(area)
      ? '' : rural[1] + ' ' + rural[2];
    if (/^[가-힣]+[읍면]\s/u.test(local)) return '';
    const district = local.match(/(?:^|[\s(])([가-힣]+동)(?=[\s),]|$)/u)?.[1];
    if (district && area && area !== '여수시 전체' && area !== district) return '';
    return district || (/^[가-힣]{1,12}동$/u.test(area) ? area : '');
  }

  // The browser requests a public shop shard only. No address leaves the device.
  const addressFeeCache = new Map();
  async function readAddressFees(id) {
    if (!/^[0-9a-f]{16}$/.test(id)) return {};
    const bucket = id[0];
    let item = addressFeeCache.get(bucket);
    if (!item || Date.now() - item.at > 300000) {
      const request = fetch('data/address-fees-v1/' + bucket + '.json', {cache:'no-cache',credentials:'same-origin'})
        .then(r => {
          if (!r.ok) throw Error('delivery fees');
          return r.json();
        }).catch(() => {
          addressFeeCache.delete(bucket);
          return {};
        });
      item = {at:Date.now(),request};
      addressFeeCache.set(bucket,item);
    }
    return (await item.request)?.[id] || {};
  }

  // A shop may be catalogued as HTTPS even though its fee record used HTTP.
  // Only the numeric Mukkebi shop URL has these two equivalent spellings.
  function sameFeeShop(recordUrl, offer) {
    if (!recordUrl || !offer.storeUrl) return false;
    if (recordUrl === offer.storeUrl) return true;
    const id = url => /^https?:\/\/mukkebi\.com\/shop\.php\?data=([1-9]\d*)$/.exec(url)?.[1];
    return offer.key === 'mukkebi' && !!id(recordUrl) && id(recordUrl) === id(offer.storeUrl);
  }

  // Only use explicit public, non-member tariffs. A point observation is not a tariff.
  function tariffRate(rule, area, subtotal, location) {
    const valid = n => Number.isSafeInteger(n) && n >= 0 && n <= 1000000;
    if (rule?.verified !== true || rule.audience !== 'general' ||
        !Array.isArray(rule.areas) || !rule.areas.includes(area)) return null;
    let extra = 0;
    if (rule.kind === 'area') {
      extra = rule.extra?.[area];
    } else if (rule.kind === 'distance') {
      // Never approximate a road distance with a radius or a district centre.
      const good = p => p?.lat >= 33 && p.lat <= 39 && p.lng >= 124 && p.lng <= 132 &&
        Number.isFinite(p.lat) && Number.isFinite(p.lng);
      const from = rule.origin, to = location?.coords;
      if (rule.metric !== 'straightLineMetres' || !good(from) || !good(to) ||
          !(location.mapVerified === true || ['browser-geolocation','map-selection'].includes(location.coordinateSource)) ||
          !Array.isArray(rule.bands)) return null;
      const rad = n => n * Math.PI / 180;
      const h = Math.sin(rad(to.lat - from.lat) / 2) ** 2 +
        Math.cos(rad(to.lat)) * Math.cos(rad(from.lat)) * Math.sin(rad(to.lng - from.lng) / 2) ** 2;
      const metres = 12742000 * Math.asin(Math.sqrt(h));
      let end = 0;
      extra = undefined;
      for (const band of rule.bands) {
        if (!Array.isArray(band) || band.length !== 2 || !valid(band[0]) || band[0] <= end || !valid(band[1])) return null;
        end = band[0];
        if (extra == null && metres <= end) extra = band[1];
      }
    } else if (rule.kind !== 'fixed') return null;
    if (!valid(extra) || !Array.isArray(rule.steps) || rule.steps[0]?.[0] !== rule.min) return null;
    let fee, last = -1;
    for (const step of rule.steps) {
      if (!Array.isArray(step) || step.length !== 2 || !valid(step[0]) || step[0] <= last || !valid(step[1])) return null;
      last = step[0];
      if (subtotal >= last) fee = step[1] + extra;
    }
    // A zero base fee alone does not waive a neighbourhood surcharge.
    if (rule.freeAt != null) {
      if (!valid(rule.freeAt) || rule.freeAt < rule.min) return null;
      if (subtotal >= rule.freeAt) fee = 0;
    }
    if (fee != null && !valid(fee)) return null;
    return {fee, basis: {fixed:'고정 요금',area:'지역 요금',distance:'직선거리 요금'}[rule.kind],
      freeAt:rule.freeAt};
  }

  function areaRate(record, area, offer, method, count, now, location) {
    if (!record || !area || !sameFeeShop(record.url, offer) ||
        !Number.isSafeInteger(offer.unit) || offer.unit <= 0 || !Number.isInteger(count) || count < 1 || count > 99 ||
        !Number.isSafeInteger(record.min) || record.min <= 0 ||
        (offer.minimum != null && offer.minimum !== record.min)) return null;
    const age = now - Date.parse(record.day + 'T00:00:00+09:00');
    if (!(age >= 0 && age < 7 * 86400000)) return null;
    const money = v => Number.isSafeInteger(v) && v >= 0 && v <= 1000000;
    const subtotal = offer.unit * count;
    const base = {minimum:record.min,date:record.day};
    if (record.tariffs) {
      if (offer.key === 'coupang' && method !== '일반배달') return null;
      const rule = record.tariffs[method];
      if (!rule) return null;
      const rate = tariffRate({...rule,min:record.min},area,subtotal,location);
      return rate ? {...base,...rate} : null;
    }
    if (offer.key === 'mukkebi' && method === '배달') {
      const extra = record.extra?.[area];
      if (!money(extra) || !Array.isArray(record.steps) || record.steps[0]?.[0] !== record.min) return null;
      let last = 0, fee;
      for (const tier of record.steps) {
        if (!Array.isArray(tier) || !money(tier[0]) || tier[0] <= last || !money(tier[1])) return null;
        last = tier[0];
        if (last <= subtotal) fee = tier[1] + extra;
      }
      return {...base,fee,extra,rule:record.steps};
    }
    const point = record.services?.[method] ?? (['ddangyo','yogiyo'].includes(offer.key) && method === '가게배달' ? record : null);
    if (!point || point.point !== area || !money(point.low) || !money(point.high) ||
        point.high < point.low || (offer.key === 'coupang' && method !== '일반배달')) return null;
    return {...base,fee:point.low,ceiling:point.high,point:true};
  }


  // Never return a customer quote from a historical screen. Only a separate illustration.
  function feeSample(record, offer, count, now, area = '') {
    const s = record?.sample;
    const methods = {baemin:['가게배달'],ddangyo:['가게배달'],yogiyo:['실속배달','가게배달'],coupang:['세이브배달']};
    if (!s || !methods[offer.key]?.includes(s.method) || !s.url || s.url !== offer.storeUrl ||
        offer.closed || !Number.isSafeInteger(offer.unit) || offer.unit <= 0 || !Number.isInteger(count) ||
        count < 1 || count > 99 || !Number.isSafeInteger(s.min) || s.min < 1 ||
        (offer.minimum != null && offer.minimum !== s.min) || !Array.isArray(s.steps) ||
        s.steps[0]?.[0] !== s.min || !/^\d{4}-\d\d-\d\d$/.test(s.day) ||
        (offer.key === 'ddangyo' && !s.area) || (s.area && area && s.area !== area)) return null;
    const start = Date.parse(s.day + 'T00:00:00+09:00');
    if (!(now >= start && now < start + 604800000) ||
        new Date(start + 32400000).toISOString().slice(0,10) !== s.day) return null;
    const amount = offer.unit * count;
    if (!Number.isSafeInteger(amount) || amount < s.min) return null;
    let fee;
    for (let i = 0; i < s.steps.length; i++) {
      if (!Array.isArray(s.steps[i]) || s.steps[i].length !== 3) return null;
      const [lo,hi,value] = s.steps[i];
      if (!Number.isSafeInteger(lo) || !Number.isSafeInteger(value) || value < 0 || value > 50000 ||
          (i + 1 === s.steps.length ? hi !== null : !(hi > lo && hi === s.steps[i+1]?.[0]))) return null;
      // Coupang intervals don't say which endpoint is included.
      if (amount === lo && offer.key === 'coupang') return null;
      if (amount >= lo && (hi == null || amount < hi)) fee = value;
    }
    if (!fee || !Number.isSafeInteger(amount + fee)) return null;
    const place = s.area ? s.area + ' 한 지점 ' : '';
    const method = place + s.method + (offer.key === 'coupang' ? ' (할인 표시가·일반가 미확인)' : '');
    const won = n => n.toLocaleString('ko-KR') + '원';
    return {day:s.day,fee,amount,sum:amount+fee,method,
      text:method + ' · 음식 ' + won(amount) + ' + 배달비 ' + won(fee) + ' = ' + won(amount+fee)};
  }

  function feeReference(storeId, area, key, mode, menu, unit, count, now = Date.now(), offer = {}) {
    const dd = area === '여서동' && key === 'ddangyo' && mode === '가게배달'
      ? yeoseoDdFees[storeId] : null;
    let record = menuFeeAreas[storeId]?.[area];
    if (dd) {
      const [shopId, minimum, fee, shortCode, date] = dd;
      if (offer.minimum !== minimum || !offer.verifiedUrl || !Number.isSafeInteger(fee) || fee < 0) return null;
      try {
        const url = new URL(offer.verifiedUrl);
        if (url.origin !== 'https://fdofd.ddangyo.com') return null;
        const ids = url.searchParams.getAll('patsto_no');
        const same = shortCode
          ? url.pathname === '/gateway1.html' && url.search === '?' + shortCode
          : url.pathname === '/index.html' && ids.length === 1 && ids[0] === shopId;
        if (!same) return null;
      } catch { return null; }
      record = {date, ddangyo: {가게배달: [[minimum, fee]]}};
    }
    const rule = record?.[key]?.[mode];
    if (!rule || !Number.isSafeInteger(unit) || unit < 1 || !Number.isInteger(count) || count < 1) return null;
    const age = now - Date.parse(record.date + 'T00:00:00+09:00');
    if (!(age >= 0 && age < 7 * 86400000)) return null;
    const fee = Array.isArray(rule) ? rule.filter(([min]) => unit * count >= min).at(-1)?.[1]
      : menu === rule.menu && unit === rule.unit ? rule.carts[count] : null;
    return {fee, rule, date:record.date, point:true};
  }

  function referenceSoupPrice(storeId, item, key, now = Date.now()) {
    const names = {
      'yogiyo-6df173b638236d49-1': '[해장 추천] 콩나물국밥 얼큰',
      'ddangyo-1136055-10000007': '해장 콩나물국밥 얼큰'
    };
    if (storeId !== '6df173b638236d49' || !item?.name ||
        ![item.id, ...(item.__sourceIds || [])].some(id => names[id] === item.name) ||
        now < Date.parse('2026-12-18T00:00:00+09:00') || now >= Date.parse('2026-12-25T00:00:00+09:00')) return null;
    return {baemin:11500, yogiyo:11500, mukkebi:10000, ddangyo:10000, coupang:14500}[key] || null;
  }

  function mountFeeHistory(container, store) {
    const id = String(store.id);
    if (!/^[a-f0-9]{16}$/.test(id) || !globalThis.crypto?.subtle) return;
    const channels = menuPriceChannels(store);
    const verified = Object.entries(MENU_PRICE_APP_LABELS).filter(([key]) => {
      const ch = channels[key];
      return ch?.deliveryConditions?.storeUrl && ch.deliveryConditions.storeUrl === channelUrl(ch);
    });
    if (!verified.length) return;
    const details = document.createElement('details');
    details.className = 'mt-history';
    details.innerHTML = '<summary>이전 배달비 기록 보기</summary><div></div>';
    const body = details.lastElementChild;
    let busy = false;
    details.ontoggle = async () => {
      if (!details.open || busy) return;
      busy = true;
      body.textContent = '이전 기록 확인 중…';
      try {
        const response = await fetch('data/fee-history-1219/' + id[0] + '.json');
        if (!response.ok) throw new Error('history');
        const history = (await response.json())[id];
        const lines = [];
        for (const [key,label] of verified) {
          const record = history?.[key];
          if (!record) continue;
          const url = channelUrl(channels[key]);
          const digest = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(url));
          const tag = Array.from(new Uint8Array(digest,0,12), n=>n.toString(16).padStart(2,'0')).join('');
          if (tag !== record[0]) continue;
          const title = document.createElement('strong');
          title.textContent = label + (key === 'mukkebi' ? ' · 지역·시간 추가금 별도' : '');
          lines.push(title);
          for (const text of record[1]) {
            const p = document.createElement('p');
            p.textContent = text.replace(/^\d{4}-\d{2}-\d{2} · /, '');
            lines.push(p);
          }
        }
        body.textContent = lines.length ? '과거 조회 당시의 표시예요. 현재 주소의 예상 합계에는 넣지 않아요.' : '이 가게와 일치하는 이전 기록이 없어요.';
        body.append(...lines);
      } catch {
        body.textContent = '기록을 불러오지 못했어요. 닫았다가 다시 열어 주세요.';
        busy = false;
      }
    };
    container.append(details);
  }

  function menuCostSummary(offer, count, quote) {
    const won = n => n.toLocaleString('ko-KR') + '원';
    const food = Number.isSafeInteger(offer.unit) && offer.unit > 0 ? '음식 ' + won(offer.unit * count) : '';
    if (quote.total == null) {
      const message = quote.reason === '배달비 미확인'
        ? (offer.key === 'coupang' ? '일반 배달비 확인 필요' : '배달비 확인 필요')
        : quote.reason;
      return {heading:food, note:message};
    }
    const fee = quote.before - offer.unit * count;
    const delivery = offer.key === 'coupang' ? '일반 배달비 ' + won(fee)
      : fee === 0 ? '무료배달' : '배달 ' + won(fee);
    const discount = quote.saving > 0 ? ' − 쿠폰 ' + won(quote.saving) : '';
    return {heading:'예상 ' + won(quote.total), note:food + ' + ' + delivery + discount};
  }

  // A single nearby lookup is a reference, even if it has one precise amount.
  function deliveryDisplay(q) {
    if (q.total == null) return {fee:'—', total:'—', label:''};
    const won = n => n.toLocaleString('ko-KR') + '원';
    const range = (low,high) => high > low ? won(low) + ' ~ ' + won(high) : won(low);
    return {
      fee:range(q.fee, q.ref?.ceiling),
      total:range(q.total, q.max),
      label:q.entered ? '직접 계산' : q.ref?.point ? '참고' : '예상'
    };
  }

  // A branch minimum remains useful even if a size or address is missing.
  // Past observations never enter quote(), the editor or checkout arithmetic.
  function visibleMenuTerms(o, q, note, record, area, now) {
    const won = n => n.toLocaleString('ko-KR') + '원';
    const money = n => Number.isSafeInteger(n) && n >= 0 && n <= 1000000;
    const date = value => {
      const ms = Date.parse(value);
      if (!Number.isFinite(ms) || ms > now) return '';
      return new Date(ms + 32400000).toISOString().slice(0,10);
    };
    const old = day => day && now - Date.parse(day + 'T00:00:00+09:00') >= 604800000;
    const match = record && sameFeeShop(record.url,o) && money(record.min) && record.min > 0 &&
      (!o.minimum || o.minimum === record.min) && /^\d{4}-\d\d-\d\d$/.test(record.day) &&
      date(record.day + 'T00:00:00+09:00') === record.day;
    const min = q.ref?.minimum ?? o.minimum ?? (match ? record.min : null);
    const day = q.ref?.date || date(o.minimumCheckedAt) || (!o.minimum && match ? record.day : '');
    const parts = [];
    let minimum = '';
    if (money(min) && min > 0) {
      minimum = '최소주문 ' + won(min) + (old(day) ? ' (과거 확인)' : '');
      if (note === '최소금액 미확인') note = '';
    }
    if (!q.entered && q.total == null) {
      let hint = '';
      const method = q.method;
      const point = match && (record.services?.[method] ||
        (method === '가게배달' && ['yogiyo','ddangyo'].includes(o.key) ? record : null));
      const history = o.orderEvidence;
      const active = history && history.storeUrl && history.storeUrl === o.storeUrl;
      const observations = active && Array.isArray(history.observedFees) ? history.observedFees : [];
      let recent = null;
      for (const v of observations) {
        if (v?.method !== method || !money(v.amount) || !date(v.checkedAt) ||
            !['가게배달','한집배달','알뜰배달','배달','일반배달'].includes(method)) continue;
        if (!recent || Date.parse(v.checkedAt) > Date.parse(recent.checkedAt)) recent = v;
      }
      if (point?.point && (!area || area === point.point) && money(point.low) && money(point.high) &&
          point.high >= point.low && (!recent || record.day >= date(recent.checkedAt))) {
        hint = point.point + ' 한 지점 배달비 ' + won(point.low) + (point.high > point.low ? '~' + won(point.high) : '') +
          (old(record.day) ? ' (과거 조회 · 합산 제외)' : ' (합산 제외)');
      } else if (recent && (!match || date(recent.checkedAt) >= record.day)) {
        hint = (method === '배달' ? '' : method + ' · ') + '배달비 ' + won(recent.amount) + (recent.freeConditionUnknown ? ' · 무료 조건 미확인' : recent.discountUnknown ? ' · 할인 여부 미확인' : '') + ' (과거 조회 · 주소별 상이 · 합산 제외)';
      }
      const dd = active && o.key === 'ddangyo' && history.pastPoint;
      if (dd && !match && !hint && !recent && method === '가게배달' && dd.min === min &&
          dd.area === '여서동' && (!area || area === dd.area) && money(dd.amount) &&
          date(dd.day + 'T00:00:00+09:00') === dd.day && old(dd.day)) {
        hint = '여서동 한 지점 가게배달비 ' + won(dd.amount) + ' (과거 조회 · 합산 제외)';
      }
      const archive = active && o.key === 'yogiyo' && history.archiveQuote;
      if (archive && date(archive.checkedAt) && old(date(archive.checkedAt))) {
        const samples = [];
        if (!min && money(archive.minimum) && archive.minimum > 0) {
          samples.push('최소주문 ' + won(archive.minimum));
          if (note === '최소금액 미확인') note = '현재 최소주문은 앱에서 확인';
        }
        if (!match && !hint && !recent && money(archive.fee) && archive.fee > 0) {
          samples.push((archive.method === '가게배달' ? '가게배달 ' : '') + '배달비 ' + won(archive.fee) +
            (archive.method === '가게배달' ? ' (주소 미확인)' : ' (방식·주소 미확인)') +
            (archive.freeConditionUnknown ? ' · 무료 조건 미확인' : ''));
        }
        if (!history.weekly && !history.publishedHours && typeof archive.hours === 'string' &&
            /^[가-힣 0-9~]{7,45}$/.test(archive.hours)) samples.push('영업 ' + archive.hours);
        if (samples.length) parts.push('과거 조회 · ' + samples.join(' · ') + ' · 합산 제외');
      }
      const ex = active && history.areaExample;
      if (o.key === 'mukkebi' && ex && ex.min === min && date(ex.checkedAt) && area && money(ex.fees?.[area]) &&
          money(ex.nightExtra) && /^\d\d:\d\d$/.test(ex.nightStart) && /^\d\d:\d\d$/.test(ex.nightEnd) &&
          (!match || date(ex.checkedAt) >= record.day)) {
        hint = area + ' 배달비 ' + won(ex.fees[area]) + ' · ' + ex.nightStart + '~' + ex.nightEnd +
          ' 추가 가능 ' + won(ex.nightExtra) + ' (합산 제외)';
      }
      if (!area && ex && o.key === 'mukkebi' && ex.min === min && date(ex.checkedAt) &&
          ex.fees && typeof ex.fees === 'object' && Object.keys(ex.fees).length && Object.values(ex.fees).every(money) &&
          (!match || date(ex.checkedAt) >= record.day)) {
        const amounts = Object.values(ex.fees);
        const low = Math.min(...amounts), high = Math.max(...amounts);
        hint = '지역별 배달비 ' + won(low) + (high > low ? '~' + won(high) : '') +
          ' (시간 할증 별도 · 합산 제외)';
      }
      if (!hint && match && o.key === 'mukkebi' && area && money(record.extra?.[area]) &&
          Array.isArray(record.steps) && record.steps.length && record.steps[0]?.[0] === min &&
          record.steps.every(t => money(t?.[0]) && money(t?.[1]))) {
        const values = record.steps.map(t => t[1] + record.extra[area]);
        const lo = Math.min(...values), hi = Math.max(...values);
        hint = area + ' 배달비 ' + won(lo) + (hi > lo ? '~' + won(hi) + ' (주문액별)' : '') +
          (old(record.day) ? ' (과거 확인 · 합산 제외)' : ' (합산 제외)');
      }
      if (hint) {
        parts.push(hint);
        if (['배달비 확인 필요','일반 배달비 확인 필요','배달비 확인 중','주소 설정 필요'].includes(note)) note = '';
      }
      if (note === '단가 확인 필요' && o.amount?.includes('~')) note = '옵션별 가격';
    }
    if (note) parts.push(note);
    return {minimum, detail:parts.join(' · ')};
  }

  function mountMethodHistory(container, offers, now) {
    for (const o of offers) {
      const source = o.orderEvidence;
      const history = source?.methodHistory;
      const methods = o.key === 'baemin' ? ['가게배달','알뜰배달','한집배달'] :
        o.key === 'yogiyo' ? ['가게배달','실속배달'] :
        o.key === 'coupang' ? ['한집배달','세이브배달'] : [];
      if (!methods.length || !o.storeUrl || source?.storeUrl !== o.storeUrl ||
          !Array.isArray(history?.rows) || !history.rows.length) continue;
      const stamp = Date.parse(history.checkedAt);
      if (!(stamp <= now && now - stamp < 30 * 86400000)) continue;
      const row = container.querySelector('.menu-price-row[data-price-key="' + o.key + '"]');
      if (!row || new Set(history.rows.map(r => r?.method)).size !== history.rows.length ||
          history.rows.some(r => !methods.includes(r?.method) || !Number.isSafeInteger(r.fee) ||
          r.fee <= 0 || r.fee > 20000 || (r.high != null && (!Number.isSafeInteger(r.high) || r.high <= r.fee || r.high > 20000)) || !Number.isSafeInteger(r.minimum) ||
          r.minimum < 1000 || r.minimum > 300000 || typeof r.freeUnknown !== 'boolean')) continue;
      const bandsValid = r => r.bands == null || (
        ['baemin','coupang','yogiyo'].includes(o.key) && r.high == null && Array.isArray(r.bands) &&
        r.bands.length >= 2 && r.bands.length <= 10 &&
        r.bands.every((pair, i, all) => Array.isArray(pair) && pair.length === 2 &&
          Number.isSafeInteger(pair[0]) && pair[0] <= 1000000 &&
          Number.isSafeInteger(pair[1]) && (pair[1] > 0 || (['coupang','yogiyo'].includes(o.key) && i === all.length - 1 && pair[1] === 0)) && pair[1] <= 20000 &&
          (i ? pair[0] > all[i-1][0] : pair[0] === r.minimum && pair[1] === r.fee)));
      if (!history.rows.every(bandsValid)) continue;
      const panel = document.createElement('details');
      panel.className = 'mt-terms mt-past-fees';
      const summary = document.createElement('summary');
      summary.textContent = o.label + ' 배달비 과거 조회';
      const content = document.createElement('div');
      if (o.key === 'coupang') {
        const [one, save] = history.rows;
        if (history.scope !== 'unlocated-display' || history.rows.length !== 2 ||
            one.method !== '한집배달' || save.method !== '세이브배달' ||
            !one.bands || one.bands.length !== save.bands?.length ||
            one.minimum !== source.minimum || (o.minimum != null && o.minimum !== one.minimum) ||
            (history.distanceIncluded ?? 0) !== one.bands.at(-1)[1] ||
            !one.bands.every(([start, fee], i) => save.bands[i][0] === start && save.bands[i][1] <= fee)) continue;
        const table = document.createElement('table');
        table.style.cssText = 'width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums';
        table.setAttribute('aria-label','주문금액별 과거 배달비');
        function line(values, header) {
          const tr = table.insertRow();
          values.forEach((text, i) => {
            const cell = document.createElement(header ? 'th' : 'td');
            if (header) cell.scope = 'col';
            cell.style.cssText = 'padding:5px 0;border-bottom:1px solid #dce5ef;text-align:' + (i ? 'right' : 'left');
            cell.textContent = text;
            tr.append(cell);
          });
        }
        const won = n => n.toLocaleString('ko-KR') + '원';
        line(['주문금액','한집배달','세이브배달'], true);
        one.bands.forEach(([start, fee], i) => line([won(start) + ' 이상',won(fee),won(save.bands[i][1])], false));
        content.append(table);
        if (history.distanceIncluded) {
          const extra = document.createElement('small');
          extra.textContent = '당시 거리 추가비 ' + won(history.distanceIncluded) + ' 포함';
          content.append(extra);
        }
      } else for (const r of history.rows) {
        const label = document.createElement('b');
        if (r.bands) {
          label.textContent = r.method + ' · 주문금액별 배달비';
          content.append(label);
          for (const [start, fee] of r.bands) {
            const step = document.createElement('small');
            step.textContent = formatMenuAppAmount(start) + ' 이상 → ' + (fee === 0 ? '0원' : formatMenuAppAmount(fee));
            content.append(step);
          }
          if (r.freeUnknown) {
            const hint = document.createElement('small');
            hint.textContent = '무료 적용 조건은 주문앱에서 확인하세요.';
            content.append(hint);
          }
          continue;
        }
        label.textContent = r.method + ' ' + formatMenuAppAmount(r.fee) + (r.high ? '~' + formatMenuAppAmount(r.high) : '');
        const terms = document.createElement('small');
        terms.textContent = '당시 최소주문 ' + formatMenuAppAmount(r.minimum) +
          (r.freeUnknown ? ' · 무료 조건 미확인' : '');
        content.append(label, terms);
      }
      if (o.key === 'yogiyo' && history.timeLabel != null) {
        if (typeof history.timeLabel !== 'string' || !/^\d{2}:\d{2} ~ \d{2}:\d{2} 추가요금 [\d,]+원 포함$/.test(history.timeLabel)) continue;
        const time = document.createElement('div');
        time.textContent = history.timeLabel;
        content.append(time);
      }
      const note = document.createElement('small');
      note.textContent = o.key === 'coupang' ? '조회 주소와 회원 혜택 적용 여부는 미확인입니다. 예상 합계에서 제외했어요.' : '주소와 계정에 따라 달라져요. 예상 합계에서 제외했어요.';
      content.append(note);
      panel.append(summary, content);
      const anchor = row.closest('.mt-card') || row;
      let after = anchor;
      while (after.nextElementSibling?.matches('.mt-baemin,.mt-bm-link')) after = after.nextElementSibling;
      after.after(panel);
    }
  }

  // Never infer a zero fee or a payable total from a missing quote.
  function menuFeeStatus(q, area) {
    if (q.total != null) return '';
    if (q.reason === '오늘 정기휴무') return '오늘 정기휴무 · 합계 미정';
    if (q.reason?.endsWith('더 담아야 해요')) return '배달비·합계는 최소주문 충족 후 확인';
    if (!area) return '배달비는 주소 설정 후 확인 · 합계 미정';
    return (q.reason === '배달비 확인 중' ? '배달비 확인 중' : '배달비 미확인') + ' · 합계 미정';
  }

  function costReport(store, item, app, row, issue, amount) {
    const plain = value => String(value || '').replace(/\s+/g, ' ').trim().slice(0, 180);
    const menu = plain(item.name);
    const quantity = row.closest('.menu-price-rows')?.querySelector('.mt-count b')?.textContent || '1';
    const shown = plain(row.querySelector('.menu-price-row-amount strong')?.textContent);
    const breakdown = plain(row.querySelector('.mt-cost')?.textContent);
    const date = row.querySelector('[data-price-key]')?.dataset?.checked;
    const checked = date ? '가격 확인 ' + plain(date).replace(/ 확인$/, '') : '가격 확인일 미상';
    const lines = [
      '메뉴 · ' + menu,
      '수량 ' + quantity + '개 · 표시 금액 ' + shown,
      app === 'baemin' ? plain(row.querySelector('.mt-bm-head')?.dataset?.method) : '',
      breakdown, checked, amount === '' ? '' : '고객이 확인한 금액 ' + menuPriceFormatter.format(Number(amount)) + '원',
      '메뉴 ID ' + plain(item.id)
    ];
    return {
      reportId: globalThis.crypto?.randomUUID?.() || 'cost-' + Date.now() + '-' + Math.random().toString(36).slice(2),
      storeId:String(store.id), storeName:store.name, issueType:issue, app:MENU_PRICE_APP_LABELS[app],
      details:lines.filter(Boolean).join('\n'), pageUrl:location.origin + location.pathname,
      createdAt:new Date().toISOString()
    };
  }

  function mountCostReports(container, store, item) {
    if (!item?.id || !item.name) return;
    const rows = [...container.querySelectorAll('.menu-price-row')];
    for (const row of rows) {
      const app = row.dataset.priceKey;
      const label = MENU_PRICE_APP_LABELS[app];
      if (!label || !row.querySelector('[data-app-cost]') || row.hasAttribute('data-price-missing')) continue;
      const card = document.createElement('div');
      card.className = 'mt-card';
      const action = document.createElement('div');
      action.className = 'mt-action';
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.textContent = '오류 신고';
      toggle.setAttribute('aria-label', label + ' 가격·배달비 오류 신고');
      toggle.setAttribute('aria-expanded', 'false');
      action.append(toggle);
      const choices = row.nextElementSibling?.matches('.mt-baemin') ? row.nextElementSibling : null;
      const link = choices?.nextElementSibling;
      if (link?.matches('.mt-bm-link')) action.prepend(link);
      row.replaceWith(card);
      card.append(row);
      if (choices) card.append(choices);
      card.append(action);
      const form = document.createElement('form');
      form.className = 'mt-report';
      form.hidden = true;
      form.innerHTML = `
        <strong></strong>
        <fieldset><legend>무엇이 다른가요?</legend>
          <label><input type="radio" name="issue" value="메뉴 가격 오류" required>메뉴 가격</label>
          <label><input type="radio" name="issue" value="배달비 오류">배달비</label>
        </fieldset>
        <label>앱에서 본 금액 (선택)
          <input type="text" name="amount" inputmode="numeric" maxlength="10" placeholder="숫자만 입력 (원)">
        </label>
        <p role="status"></p>
        <div><button type="button">닫기</button><button type="submit">신고 보내기</button></div>`;
      form.querySelector('strong').textContent = [store.name,item.name,label].join(' · ');
      const status = form.querySelector('[role="status"]');
      const submit = form.querySelector('[type="submit"]');
      const close = form.querySelector('button[type="button"]');
      card.append(form);
      function expand(open) {
        form.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        if (open) form.scrollIntoView({block:'nearest'});
      }
      toggle.onclick = () => expand(form.hidden);
      close.onclick = () => { expand(false); toggle.focus(); };
      let last;
      form.onsubmit = async event => {
        event.preventDefault();
        if (submit.disabled) return;
        const amount = form.elements.amount.value.trim();
        if (amount && !/^\d{1,8}$/.test(amount)) {
          status.textContent = '금액은 숫자로만 입력해 주세요.';
          return;
        }
        const report = costReport(store, item, app, card, form.elements.issue.value, amount);
        if (last?.details === report.details && last.issueType === report.issueType) report.reportId = last.reportId;
        last = report;
        const fields = [...form.querySelectorAll('input, button'),toggle];
        fields.forEach(el => { el.disabled = true; });
        status.textContent = '보내는 중…';
        try {
          await deliverFeedbackReport(report);
          status.textContent = '접수됐어요. 알려주셔서 감사합니다.';
          toggle.replaceWith(status);
          form.remove();
        } catch {
          fields.forEach(el => { el.disabled = false; });
          status.textContent = '접수되지 않았어요. 다시 시도해 주세요.';
        }
      };
    }
  }


  function enteredMoney(value) {
    if (typeof value !== 'string' || !/^(?:0|[1-9]\d{0,6}|[1-9]\d{0,2}(?:,\d{3}){1,2})$/.test(value)) return null;
    const n = Number(value.replaceAll(',', ''));
    return n <= 1000000 ? n : null;
  }

  function enteredQuote(offer, count, input) {
    if (!input || offer.closed) return null;
    const fee = enteredMoney(input.fee);
    const unit = offer.unit ?? enteredMoney(input.unit);
    if (!unit || fee == null || !Number.isInteger(count) || count < 1 || count > 99) return null;
    const unknown = offer.minimum == null;
    // A calculation with an unknown minimum is arithmetic only, not an eligible order.
    const quote = unknown ? {total:unit * count + fee, before:unit * count + fee, saving:0}
      : estimateMenuTotal({...offer,unit}, count, String(fee), '');
    if (quote.total == null) return quote;
    return {...quote, fee, unit, entered:true, unknown};
  }

  function feeEditor(panel, render) {
    const box = document.createElement('div');
    box.className = 'mt-calc';
    box.hidden = true;
    box.innerHTML = `<label>직접 계산할 주문앱<select></select></label>
      <label>메뉴 1개 가격(원)<input inputmode="numeric" autocomplete="off" maxlength="10" placeholder="옵션 포함 단가"></label>
      <label>앱에 나온 배달비(원)<input inputmode="numeric" autocomplete="off" maxlength="10" placeholder="무료인 경우 0"></label>
      <output aria-live="polite"></output>`;
    panel.querySelector('.mt-body').append(box);
    const select = box.querySelector('select');
    const [unit,fee] = box.querySelectorAll('input');
    const output = box.querySelector('output');
    const inputs = new Map();
    let active = '', list = '';
    function show() {
      active = select.value;
      const entry = inputs.get(active);
      unit.value = entry?.unit || '';
      fee.value = entry?.fee || '';
    }
    select.onchange = () => { show(); render(); };
    box.oninput = event => {
      if (!active || ![fee,unit].includes(event.target)) return;
      inputs.set(active, {fee:fee.value, unit:unit.value});
      render();
    };
    return {
      reset() { inputs.clear(); show(); },
      entry(key) { return inputs.get(key); },
      update(rows) {
        box.hidden = !rows.length;
        const keys = rows.map(r => r.key).join('|');
        if (keys !== list) {
          list = keys;
          select.replaceChildren(...rows.map(r => new Option(r.label,r.key)));
          if (rows.some(r => r.key === active)) select.value = active;
          show();
        }
        const row = rows.find(r => r.key === active);
        if (!row) return;
        unit.parentElement.hidden = !!row.offer.unit;
        const badUnit = !row.offer.unit && unit.value && !enteredMoney(unit.value);
        const badFee = fee.value && enteredMoney(fee.value) == null;
        unit.setAttribute('aria-invalid',String(!!badUnit));
        fee.setAttribute('aria-invalid',String(!!badFee));
        const q = row.quote;
        const won = n => n.toLocaleString('ko-KR') + '원';
        output.textContent = badUnit || badFee ? '금액을 원 단위로 확인해 주세요.' :
          q.entered ? '입력 기준 예상 ' + won(q.total) + (q.unknown ? ' · 최소주문 미확인' : '') :
          q.reason?.includes('더 담아야') ? q.reason :
          '현재 수량의 배달비를 입력하세요. 수량이나 배달지를 바꾸면 입력이 지워져요.';
      }
    };
  }

  let refreshAddressFees;
  // A nearby observation, a range or a user's input cannot certify a shop's tariff.
  function confirmedMenuFee(q) {
    return Boolean(q?.ref && !q.ref.point && !q.entered && q.max == null &&
      Number.isSafeInteger(q.fee) && q.fee >= 0 && Number.isSafeInteger(q.total) && q.total >= q.fee);
  }

  function canCompareMenuFees(offers, quotes) {
    const linked = offers.filter(o => o.linked);
    return linked.length > 0 && offers.every((o,i) => !o.linked || confirmedMenuFee(quotes[i]));
  }

  // A fixed destination is a comparison example, never a customer quote.
  function deliveryExample(prices, item, offers, count, method, now) {
    const sample = prices?.deliveryExamples?.[item?.id];
    if (!sample || sample.name !== item.name || count !== 1 || method !== '가게배달' ||
        !sample.destination || !sample.rows || offers.length < 2) return null;
    const rows = Object.entries(sample.rows);
    if (!offers.every(o => o.linked && !o.closed && Object.hasOwn(sample.rows,o.key))) return null;
    for (const [key,r] of rows) {
      const time = Date.parse(r.checkedAt);
      const offer = offers.find(o => o.key === key);
      if (!Number.isFinite(time) || time > now || !r.method ||
          !Number.isSafeInteger(r.fee) || r.fee < 0 || r.fee > 100000 ||
          !Number.isSafeInteger(r.minimum) || r.minimum <= 0 ||
          !Number.isSafeInteger(r.unit) || r.unit < r.minimum) return null;
      // A different destination is allowed only as a separate, unlinked note.
      if (r.otherDestination) {
        if (offer || r.otherDestination === sample.destination) return null;
      } else if (!offer || offer.unit !== r.unit || !offer.storeUrl ||
                 offer.storeUrl !== prices.catalogPrices?.[key]?.storeUrl ||
                 (offer.minimum && offer.minimum !== r.minimum)) return null;
    }
    return sample;
  }

  function mountMenuTotals(container, offers, storeId, menu, prices, item) {
    container.removeAttribute('data-fees-ready');
    if (!offers.length) {
      if (!menu) return;
      offers = [{key:'manual', label:'직접 계산', unit:null}];
    }
    if (offers.some(o => o.reference)) menu = '[해장 추천] 콩나물국밥 얼큰';
    const panel = document.createElement('div');
    panel.className = 'menu-totals';
    const cards = offers.map(o => container.querySelector('[data-app-cost="' + o.key + '"]'));
    const won = n => menuPriceFormatter.format(n) + '원';
    const saved = () => typeof getSavedAddress === 'function' ? getSavedAddress() : null;
    let address = JSON.stringify(saved());
    let area = menuFeeArea(saved());
    let count = 1;
    let records = null;
    let selected = '가게배달';
    panel.innerHTML = `<div class="mt-count" role="group" aria-label="비교 수량" aria-describedby="menuQuantityGuide"><span>비교 수량</span>
          <button type="button" aria-label="수량 줄이기">−</button><b>1</b>
          <button type="button" aria-label="수량 늘리기">+</button>
        </div>
        <details class="mt-edit"><summary>배달비 기준</summary>
          <div class="mt-body"><div class="mt-rules"></div>
            <p>참고 금액은 같은 동네 한 지점에서 조회한 값이에요. 추가 옵션·쿠폰·회원 혜택과 배달 거리에 따라 달라질 수 있어요.</p>
          </div>
        </details>
        <div class="mt-area" aria-live="polite"></div>`;
    const [minus, plus] = panel.querySelectorAll('button');
    const bm = offers.findIndex(o => o.key === 'baemin');
    const methods = [];
    const row = cards[bm]?.closest('.menu-price-row');
    if (row && offers[bm].unit) {
      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'menu-price-row mt-bm-head';
      Object.assign(head.dataset,row.dataset);
      head.append(...row.childNodes);
      const display = head.querySelector('.mt-target');
      const choices = document.createElement('div');
      choices.className = 'mt-baemin';
      choices.innerHTML = '<div class="mt-bm-grid"><span>배달 방식</span><span>배달비</span><span>합계</span></div>';
      row.replaceWith(head,choices);
      if (row.matches('a[href]')) {
        row.className = 'mt-bm-link';
        row.textContent = display.textContent;
        row.setAttribute('aria-label','배달의민족 ' + display.textContent);
        choices.after(row);
      }
      function showMethods(open) {
        choices.hidden = !open;
        head.setAttribute('aria-expanded', String(open));
        head.dataset.method = selected;
        display.textContent = selected + (open ? ' · 접기 ▴' : ' · 비교 ▾');
      }
      head.onclick = () => showMethods(choices.hidden);
      showMethods(false);
      for (const name of ['가게배달','알뜰배달','한집배달']) {
        const line = document.createElement('div');
        line.className = 'mt-bm-grid';
        line.innerHTML = `<button type="button">${name}</button><span></span><span aria-live="polite"></span>`;
        choices.append(line);
        const button = line.querySelector('button');
        const [cost,output] = line.querySelectorAll('span');
        methods.push({name,button,cost,output});
        button.onclick = () => {
          selected = name;
          showMethods(false);
          render();
          head.focus({preventScroll:true});
        };
      }
    }
    const editor = feeEditor(panel, render);
    const exampleToggle = document.createElement('button');
    exampleToggle.type = 'button';
    exampleToggle.className = 'mt-example-switch';
    let useExample = true;
    exampleToggle.onclick = () => { useExample = !useExample; render(); };
    const exampleInfo = document.createElement('div');
    exampleInfo.className = 'mt-example-info';
    if (prices?.deliveryExamples?.[item?.id]) {
      panel.append(exampleInfo);
      panel.querySelector('.mt-area').before(exampleToggle);
    }
    const extraRows = [];
    for (const [key,r] of Object.entries(prices?.deliveryExamples?.[item?.id]?.rows || {})) {
      if (!r.otherDestination) continue;
      const row = [...container.querySelectorAll('[data-price-key]')].find(el => el.dataset.priceKey === key);
      if (!row || row.matches('a')) continue;
      const note = document.createElement('span');
      note.className = 'mt-other-point';
      note.hidden = true;
      row.append(note);
      const header = row.querySelector('.menu-price-row-amount strong');
      const target = row.querySelector('.mt-target');
      extraRows.push({note,key,header,target,title:header.textContent,original:target.textContent});
    }
    const inputKey = (o,method) => o.key + '/' + method;
    function quote(o,method) {
      const now = Date.now();
      const ref = areaRate(records?.[o.key],area,o,method,count,now, saved()) ||
        feeReference(storeId,area,o.key,method,menu,o.unit,count,now,o);
      const fee = ref?.fee;
      const terms = {...o, minimum:ref?.minimum ?? o.minimum};
      const key = inputKey(o,method);
      const editable = fee == null && !o.closed;
      const manual = editable && enteredQuote(terms,count,editor.entry(key));
      if (manual) return {...manual, method, key, editable};
      const q = estimateMenuTotal(terms,count,String(fee ?? ''),'');
      if (q.reason === '배달비 입력 필요') q.reason = !area ? '주소 설정 필요' :
        !records ? '배달비 확인 중' : '배달비 미확인';
      if (q.total != null && ref.ceiling > fee) q.max = q.total + ref.ceiling - fee;
      return {...q,ref,method,fee,key,editable};
    }
    function render() {
      const current = saved();
      if (JSON.stringify(current) !== address) {
        editor.reset();
        address = JSON.stringify(current);
        area = menuFeeArea(current);
      }
      minus.disabled = count === 1;
      plus.disabled = count === 99;
      panel.querySelector('.mt-count b').textContent = count;
      const quotes = offers.map((o,i) => {
        const method = i === bm ? selected : o.key === 'coupang' ? '일반배달' : o.key === 'mukkebi' ? '배달' : '가게배달';
        return quote(o,method);
      });
      // Re-evaluate the entire comparison before painting any app, including after
      // an address, quantity or Baemin delivery-method change.
      const ready = canCompareMenuFees(offers,quotes);
      container.toggleAttribute('data-fees-ready',ready);
      const sample = !ready && !quotes.some(q => q.entered) &&
        deliveryExample(prices,item,offers,count,selected,Date.now());
      const example = useExample && sample ? sample : null;
      exampleToggle.hidden = !sample;
      exampleToggle.textContent = example ? '내 주소 기준으로 보기' : (sample?.destination || '') + ' 기준으로 보기';
      exampleInfo.hidden = !example;
      container.toggleAttribute('data-delivery-example',Boolean(example));
      if (example) {
        const past = Object.values(example.rows).some(r => Date.now() - Date.parse(r.checkedAt) >= 604800000);
        exampleInfo.textContent = [past && '과거 조회', '주소에 따라 달라져요. 쿠폰·회원 혜택 제외',example.notice].filter(Boolean).join(' · ');
      }
      for (const {note,key,header,target,title,original} of extraRows) {
        const r = example?.rows[key];
        note.hidden = !r;
        header.textContent = r ? r.otherDestination + ' ' + won(r.unit+r.fee) : title;
        target.textContent = r ? '여수시청 배달 미확인 · 비교 제외' : original;
        note.textContent = r ? r.otherDestination + ' 별도 참고 · ' + r.method + '\n음식 ' + won(r.unit) +
          ' + 배달비 ' + won(r.fee) + ' = ' + won(r.unit+r.fee) + '\n최소주문 ' + won(r.minimum) +
          ' · 금요일 ' + example.fridayHours : '';
      }
      const rules = [];
      if (ready) quotes.forEach((q,i) => {
        const o = offers[i];
        const {ref,method} = q;
        if (o.linked && ref) {
          const rule = document.createElement('p');
          const extra = ref.extra ? ' · 지역 추가 ' + won(ref.extra) + ' 포함' : '';
          const desc = Array.isArray(ref.rule) ? ref.rule.map(([min,cost]) =>
            won(min) + ' 이상 ' + won(cost + (ref.extra || 0))).join(' / ') :
            q.fee == null ? '해당 수량 요금 미확인' : won(q.fee) + (q.max ? ' ~ ' + won(ref.ceiling) : '');
          rule.textContent = o.label + ' · ' + method + '\n' +
            area + (ref.basis ? ' ' + ref.basis : ref.extra != null ? ' 요금표' : ' 한 지점 조회') + extra + '\n' + desc +
            (ref.freeAt != null ? ' · ' + won(ref.freeAt) + ' 이상 무료' : '');
          rules.push(rule);
        }
      });
      for (const m of methods) {
        const q = quote(offers[bm],m.name);
        m.button.setAttribute('aria-pressed', String(selected === m.name));
        const display = ready && confirmedMenuFee(q) ? deliveryDisplay(q) : deliveryDisplay({});
        m.cost.textContent = display.fee;
        m.output.textContent = !display.label ? '—' : display.label + ' ' + display.total;
      }
      const editable = quotes.flatMap((q,i) => q.editable ? [{key:q.key, offer:offers[i], quote:q,
        label:offers[i].key === 'manual' ? '직접 계산 · 배달 가능 여부 확인 필요' : offers[i].label + ' · ' + q.method}] : []);
      editor.update(editable);
      panel.querySelector('.mt-area').textContent = ready ? area + ' · 배달비 포함' :
        '음식 가격만 비교해요 · 배달비 별도';
      panel.querySelector('.mt-edit summary').textContent = ready ? '배달비 기준' : '직접 계산';
      panel.querySelector('.mt-edit').hidden = Boolean(example) || (!ready && !editable.length);
      if (example) panel.querySelector('.mt-area').textContent = example.destination + ' 배달 기준 · 1개 주문 시 예상 합계';
      panel.querySelector('.mt-rules').replaceChildren(...rules);
      quotes.forEach((q,i) => {
        const line = cards[i];
        if (!line) return;
        const o = offers[i];
        const row = line.closest('.menu-price-row');
        const price = row.querySelector('.menu-price-row-amount strong');
        const includeFee = ready && o.linked;
        const summary = menuCostSummary(o,count,includeFee ? q : {reason:q.reason});
        if (includeFee) {
          const display = deliveryDisplay(q);
          summary.heading = display.label + ' ' + display.total;
        }
        if (Number.isSafeInteger(o.unit) && o.unit > 0) price.textContent = summary.heading;
        else price.textContent = o.amount || '앱에서 확인';
        row.classList.toggle('mt-quoted',includeFee);
        const terms = visibleMenuTerms(o,q,'',records?.[o.key],area,Date.now());
        const minimum = row.querySelector('[data-menu-order-conditions] span');
        if (minimum) minimum.textContent = terms.minimum || '최소주문 미확인';
        const r = example?.rows[o.key];
        const info = prices?.deliveryExamples?.[item?.id] && row.querySelector('[data-menu-order-conditions] span + span');
        if (info) {
          info.dataset.originalHours ??= info.textContent;
          info.textContent = r && info.dataset.originalHours.includes('미확인') ?
            '금요일 영업시간 ' + example.fridayHours : info.dataset.originalHours;
        }
        if (r) {
          const estimate = estimateMenuTotal(r,1,String(r.fee),'');
          price.textContent = example.destination + ' ' + won(estimate.total);
          line.textContent = '음식 ' + won(r.unit) + ' + ' + (r.method === '배달' ? '배달비' : r.method) + ' ' + won(r.fee);
          if (minimum) minimum.textContent = '최소주문 ' + won(r.minimum);
          return;
        }
        const foodNote = q.reason === '오늘 정기휴무' || q.reason?.endsWith('더 담아야 해요')
          ? q.reason : o.amount?.endsWith('부터') ? '옵션에 따라 달라져요' : '';
        line.textContent = [!minimum && terms.minimum,includeFee ? summary.note : foodNote].filter(Boolean).join('\n');
      });
      globalThis.daedongSearchPath?.compare(container,storeId,offers,quotes);
    }
    function change(delta) {
      editor.reset();
      count = Math.min(99, Math.max(1, count + delta));
      render();
    }
    minus.onclick = () => change(-1);
    plus.onclick = () => change(1);
    panel.querySelector('.mt-edit').ontoggle = render;
    container.prepend(panel);
    render();
    refreshAddressFees = () => { if (panel.isConnected) render(); };
    readAddressFees(storeId).then(data => { records = data; render(); });
  }

  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('storage', () => refreshAddressFees?.());
    window.addEventListener('pageshow', () => refreshAddressFees?.());
    window.addEventListener('focus', () => refreshAddressFees?.());
  }


  function menuPriceComparisonMarkup(store, menuLinks, prices, loading = false, priceLinks = menuLinks, item = null, offers = null) {
    const channels = menuPriceChannels(store);
    const today = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Seoul'}).format(new Date());
    return Object.entries(MENU_PRICE_APP_LABELS).map(([key, label]) => {
      const channel = channels[key];
      const detail = menuLinks?.[key];
      const href = loading ? '' : detail || channelUrl(channel);
      const {amount, checked, note} = menuAppPrice(prices, key, priceLinks?.[key], item, channel, true);
      const hasRoute = href || priceLinks?.[key];
      const reference = offers && referenceSoupPrice(store.id,item,key);
      let facts = typeof rc3StoreOrderDetails === 'function' ? rc3StoreOrderDetails(store, key) : null;
      if (reference && key !== 'coupang' && facts?.minimum == null) {
        facts = {...facts, minimum:13000, minimumCheckedAt:'2026-12-18T14:10:00+09:00'};
      }
      if (offers && (href || reference) && item) {
        const unit = /^[\d,]+원$/.test(amount) ? Number(amount.replace(/[,원]/g, '')) : null;
        offers.push({key, label, amount, checked, linked:Boolean(href), storeUrl:channelUrl(channel), unit: unit ?? reference, minimum: facts?.minimum,
          minimumCheckedAt: facts?.minimumCheckedAt, orderEvidence: channel?.deliveryConditions,
          verifiedUrl: channel?.deliveryConditions?.storeUrl === channelUrl(channel) ? channelUrl(channel) : '',
          reference: Boolean(reference), closed: facts?.hours === '정기휴무'});
      }
      const price = amount || (reference ? formatMenuAppAmount(reference) : '') || (loading ? '확인 중' : href ? '앱에서 확인' : hasRoute ? '가격 확인 필요' : '연결 없음');
      const benefit = prices?.benefits?.[key];
      const benefitVisible = benefit && !(key === 'coupang' && /와우|wow|무료배달|배달비\s*0원/iu.test(benefit.label)) && (!benefit.startsAt || benefit.startsAt <= today) &&
        (!benefit.endsAt || today <= benefit.endsAt);
      const target = loading ? '주문 경로 확인 중' : detail ? '메뉴 보기 ›' : href ? '가게 보기 ›' : '주문 경로 없음';
      const appAssets = {baemin: 'baemin.jpg', coupang: 'coupang-eats.jpg', yogiyo: 'yogiyo.jpg'};
      const appIcon = channelIcon(key, channel) || (appAssets[key] ? `<img src="assets/${appAssets[key]}" alt="">` : '');
      const publicApp = key === 'mukkebi' || key === 'ddangyo';
      const className = `menu-price-row${publicApp ? ' menu-price-row-public' : ''}`;
      const lines = (amount || channelUrl(channel) || hasRoute || reference) && typeof rc3OrderConditionLines === 'function'
        ? rc3OrderConditionLines(facts) : [];
      const checkedHours = Date.parse(facts?.hoursCheckedAt);
      if (facts?.hours && lines[1] && Number.isFinite(checkedHours) && Date.now() - checkedHours >= 604800000) {
        lines[1] = {...lines[1], text: lines[1].text + ' (과거 확인)'};
      }
      const conditions = lines.length ? `<small class="menu-price-row-conditions" data-menu-order-conditions>
        ${lines.map(line => `<span title="${escapeMenuHtml(line.title.split(" · ")[0])}">${escapeMenuHtml(line.text)}</span>`).join('')}
      </small>` : '';
      const benefitText = benefitVisible ? `<small>${escapeMenuHtml(benefit.label)}</small>` : '';
      const notes = conditions || benefitText
        ? `<span class="menu-price-row-notes">${conditions}${benefitText}</span>` : '';
      const verifiedDate = checked || (reference && !amount ? '2026. 12. 14. 확인' : '');
      const meta = `${amount || reference ? '' : 'data-price-missing '}data-price-key="${key}" data-checked="${escapeMenuHtml(verifiedDate)}"`;
      const content = `
        ${appIcon ? `<span class="menu-price-row-icon">${appIcon}</span>` : ''}
        <span class="menu-price-row-label"><b>${label}</b></span>
        <span class="menu-price-row-amount"><strong>${price}</strong></span>
        <span class="mt-sub">
          ${offers && item && (amount || reference || href) ? `<span class="mt-cost" data-app-cost="${key}" aria-live="polite"></span>` : ''}
          ${note ? `<small class="mt-price-basis">${escapeMenuHtml(note)}</small>` : ''} <small class="mt-target">${target}</small>
        </span>
        ${notes}`;
      if (!href) return `<div class="${className}" ${meta}>${content}</div>`;
      const orderAttribute = publicApp ? 'data-menu-order' : 'data-menu-external-key';
      return `<a class="${className}" ${meta} data-menu-price-app="${key}" ${orderAttribute}="${key}" href="${escapeMenuHtml(href)}" target="_blank" rel="noopener">${content}</a>`;
    }).join('');
  }

  function otherOrderMarkup(store, menuLinks) {
    const external = orderChannels(store).externalOrder || {};
    const definitions = [
      ['yogiyo', '요기요', external.yogiyo],
      ['coupang', '쿠팡이츠', external.coupangEats],
      ['baemin', '배달의민족', external.baemin]
    ].filter(([key, , channel]) => Boolean(menuLinks?.[key] || channelUrl(channel)));
    if (!definitions.length) return '';
    return `
      <div class="menu-other-orders">
        <div class="menu-other-order-list" data-menu-other-list aria-live="polite" hidden>
          <p>다른 주문앱을 선택하세요</p>
          ${definitions.map(([key, label, channel]) => `
            <a href="${escapeMenuHtml(menuLinks?.[key] || channelUrl(channel))}" target="_blank" rel="noopener" data-menu-external-key="${escapeMenuHtml(key)}">
              <span>${label}<small>${menuLinks?.[key] ? '메뉴 상세로 이동' : '가게에서 메뉴 선택'}</small></span><b>›</b>
            </a>
          `).join('')}
          <small>앱 이름은 주문 경로 안내를 위해 표시되며, 공식 제휴·후원을 의미하지 않습니다.</small>
        </div>
        <button type="button" data-menu-other-toggle aria-expanded="false">
          <strong data-menu-other-label>다른 주문앱 보기</strong>
          <span><b>${definitions.length}개</b><i aria-hidden="true">⌄</i></span>
        </button>
      </div>
    `;
  }

  function stickyOrderMarkup(store) {
    const channels = orderChannels(store);
    const rehearsal = rehearsalDirectOrder(store);
    const primaryDefinitions = [
      ['direct', rehearsal || channels.primaryOrder?.directOrder, rehearsal ? '가게바로주문 · 시연' : '가게바로주문'],
      ['brand', channels.primaryOrder?.brandApp, '브랜드앱'],
      ['mukkebi', channels.primaryOrder?.mukkebi, '먹깨비'],
      ['ddangyo', channels.primaryOrder?.ddangyo, '땡겨요'],
      ['ondongne', channels.primaryOrder?.ondongne, '온동네'],
      ['naver_order', channels.primaryOrder?.naverOrder, '네이버 주문'],
      ['phone', channels.primaryOrder?.phoneOrder, '전화주문']
    ].map(([key, channel, label]) => {
      const rawHref = key === 'phone' ? phoneHref(channel) : channelUrl(channel);
      return {key, channel, label, rawHref};
    }).filter(item => Boolean(item.rawHref));
    const externalDefinitions = [
      ['yogiyo', channels.externalOrder?.yogiyo, '요기요'],
      ['coupang-eats', channels.externalOrder?.coupangEats, '쿠팡이츠'],
      ['baemin', channels.externalOrder?.baemin, '배달의민족']
    ].map(([key, channel, label]) => {
      const rawHref = channelUrl(channel);
      return {key, channel, label, rawHref};
    }).filter(item => Boolean(item.rawHref));

    if (!primaryDefinitions.length && !externalDefinitions.length) return '';
    return `
      <section class="store-menu-sticky-actions" aria-label="이 가게 주문방법">
        <header>
          <b>주문방법</b>
          <small>다른 주문앱은 버튼 안에 있습니다</small>
        </header>
        <nav>
          ${primaryDefinitions.map(({key, channel, label, rawHref}) => {
            const external = rawHref.startsWith('tel:') ? '' : ' target="_blank" rel="noopener"';
            const icon = channelIcon(key, channel);
            const compatibilityClass = key === 'direct' ? ' primary' : key === 'phone' ? ' phone' : '';
            if (key === 'direct' && channel.directOrderVerified !== true) {
              return `
                <button class="is-direct${compatibilityClass} is-coming-soon" type="button" disabled data-menu-sticky-order="direct" aria-label="가게바로주문 준비중">
                  ${icon}<b>가게바로주문 <small>(준비중)</small></b>
                </button>
              `;
            }
            return `
              <a class="is-${escapeMenuHtml(key)}${compatibilityClass}" href="${escapeMenuHtml(rawHref)}"${external} data-menu-sticky-order="${escapeMenuHtml(key)}">
                ${icon}<b>${escapeMenuHtml(label)}</b>
              </a>
            `;
          }).join('')}
          ${externalDefinitions.length ? `
            <button class="is-other" type="button" data-menu-sticky-other-toggle aria-expanded="false">
              <span class="store-menu-sticky-other-icon" aria-hidden="true">＋</span>
              <b>다른 주문앱</b>
            </button>
          ` : ''}
        </nav>
        ${externalDefinitions.length ? `
          <section class="store-menu-sticky-other-list" data-menu-sticky-other-list hidden>
            <p>다른 주문앱을 선택하세요</p>
            <div>
              ${externalDefinitions.map(({key, label, rawHref}) => `
                <a href="${escapeMenuHtml(rawHref)}" target="_blank" rel="noopener" data-menu-sticky-external="${escapeMenuHtml(key)}">
                  <b>${escapeMenuHtml(label)}</b><span aria-hidden="true">›</span>
                </a>
              `).join('')}
            </div>
            <small>앱 이름은 주문 경로 안내를 위해 표시되며, 공식 제휴·후원을 의미하지 않습니다.</small>
          </section>
        ` : ''}
      </section>
    `;
  }

  function menuCardPriceRows(menuId) {
    const prices = activeMenuCardPrices?.items.get(menuId);
    return Object.entries(MENU_PRICE_APP_LABELS).map(([key, label]) => {
      const {amount: price, checked} = prices?.[key] || {};
      const hasRoute = Object.hasOwn(prices || {}, key) || channelUrl(activeMenuCardPrices?.channels[key]);
      const status = activeMenuCardPrices ? (hasRoute ? '앱에서 확인' : '연결 없음') : '확인 중';
      return `<div class="store-menu-card-price-row" data-menu-card-price-app="${key}">
        <dt>${key === 'baemin' ? '배민' : label}</dt>
        <dd${price ? '' : ' class="is-unconfirmed"'}${checked ? ` title="${checked}"` : ''}>${price || status}</dd>
      </div>`;
    }).join('');
  }

  function menuCardPriceMarkup(item, descriptionId = '') {
    return `<dl class="store-menu-card-prices"${descriptionId ? ` id="${descriptionId}"` : ''} data-menu-card-prices="${escapeMenuHtml(item.id)}">
      ${menuCardPriceRows(String(item.id))}
    </dl>`;
  }

  function loadMenuCardPrices(preview, store, menu, reviewed = null) {
    void Promise.all([loadMenuOrderLinks(store.id), reviewed || loadMenuPriceComparison(store.id)]).then(([links, prices]) => {
      if (!preview.isConnected || preview.closest('[hidden]') || activeMenu !== menu) return;
      const items = new Map();
      const channels = menuPriceChannels(store);
      if (prices || links) {
        for (const item of menu.items.flatMap(entry => entry.__variants?.length ? entry.__variants : [entry])) {
          const menuLinks = {...knownProductionMenuLinks(store, item),
            ...(links ? menuLinksForStore(store, item, links, true) : {})};
          items.set(String(item.id), Object.fromEntries(Object.entries(channels)
            .filter(([key, channel]) => menuLinks[key] || channelUrl(channel))
            .map(([key, channel]) => [key, menuAppPrice(prices, key, menuLinks[key], item, channel, true)])));
        }
      }
      activeMenuCardPrices = {items, channels};
      for (const list of preview.querySelectorAll('[data-menu-card-prices]')) {
        list.innerHTML = menuCardPriceRows(list.dataset.menuCardPrices);
      }
    });
  }

  function menuCardMarkup(item, query = '') {
    const searchText = `${item.name} ${item.description} ${item.category} ${item.__searchText || ''}`.toLowerCase();
    const photo = item.image
      ? `
        <div class="store-menu-photo">
          <img data-menu-image-src="${escapeMenuHtml(item.image)}" alt="${escapeMenuHtml(item.name)}" data-photo-kind="card" data-photo-crop-audit="yogiyo-menu" width="720" height="546" loading="lazy" decoding="async" fetchpriority="low">
          ${item.adultOnly ? '<span>19세 이상</span>' : ''}
        </div>
      `
      : '';
    const textOnlyClass = item.image ? '' : ' is-text-only';
    const showPrices = SHOW_MENU_PRICE_COMPARISON;
    const priceItem = showPrices && (item.__variants?.length === 1 ? item.__variants[0] : item);
    const priceDescriptionId = showPrices && !(item.__variants?.length > 1) ? `menu-card-prices-${escapeMenuHtml(item.id)}` : '';
    const priceDescription = priceDescriptionId ? ` aria-describedby="${priceDescriptionId}"` : '';
    return `
      <article class="store-menu-card${textOnlyClass}" role="button" tabindex="0" aria-label="${escapeMenuHtml(item.name)} 주문방법 보기"${priceDescription} data-menu-card data-menu-select data-menu-id="${escapeMenuHtml(item.id)}" data-category="${escapeMenuHtml(item.category)}" data-search="${escapeMenuHtml(searchText)}" data-menu-has-photo="${item.image ? 'true' : 'false'}">
        ${photo}
        <div class="store-menu-copy">
          ${item.adultOnly && !item.image ? '<span class="store-menu-age-badge">19세 이상</span>' : ''}
          <p>${highlightedMenuHtml(item.category, query)}</p>
          <h3>${highlightedMenuHtml(item.name, query)}</h3>
          ${item.description ? `<div>${highlightedMenuHtml(item.description, query)}</div>` : ''}
          ${priceDescriptionId ? menuCardPriceMarkup(priceItem, priceDescriptionId) : ''}
          <span class="store-menu-card-action"><b>이 메뉴 주문하기</b><i aria-hidden="true">›</i></span>
        </div>
        ${menuVariantsMarkup(item)}
      </article>
    `;
  }

  function loadMenuImage(image) {
    const source = String(image?.dataset?.menuImageSrc || '').trim();
    if (!source || image.src) return;
    image.dataset.menuImageManaged = '1';
    // IntersectionObserver already selected this image and the queue limits
    // concurrency. Native lazy loading can stall a visibility-hidden retry.
    image.loading = 'eager';
    image.src = source;
  }

  function showMenuImageFailure(image) {
    image.hidden = true;
    image.parentElement?.classList.add('is-menu-photo-unavailable');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'store-menu-photo-retry';
    button.textContent = '사진 다시 불러오기';
    button.setAttribute('aria-label', `${image.alt || '메뉴'} 사진 다시 불러오기`);
    button.addEventListener('keydown', event => event.stopPropagation());
    button.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      button.remove();
      image.parentElement?.classList.remove('is-menu-photo-unavailable');
      image.hidden = false;
      delete image.dataset.menuImageAttempts;
      queueMenuImage(image);
    });
    image.after(button);
  }

  function menuVariantsMarkup(item) {
    const seen = new Set();
    const variants = (item.__variants || []).filter(variant => {
      if (SHOW_MENU_PRICE_COMPARISON) return true;
      // Do not suppress variants if a later API schema adds distinct options.
      const key = JSON.stringify(Object.fromEntries(Object.entries(variant)
        .filter(([field]) => !['id', 'itemId', 'storeId', 'store_id'].includes(field) && !field.startsWith('__'))));
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    if (variants.length < 2) return '';
    return `<details class="store-menu-variants" data-menu-variants>
      <summary>${SHOW_MENU_PRICE_COMPARISON ? '용량·구성별 앱 가격 보기' : '용량·구성 및 사진 보기'}</summary>
      <ul>${variants.map(variant => `<li>
        ${variant.image ? `<img data-menu-image-src="${escapeMenuHtml(variant.image)}" alt="${escapeMenuHtml(variant.name)}" width="720" height="546" loading="lazy" decoding="async">` : ''}
        <span><b>${escapeMenuHtml(variant.name)}</b>${variant.description ? `<small>${escapeMenuHtml(variant.description)}</small>` : ''}</span>
        ${SHOW_MENU_PRICE_COMPARISON ? menuCardPriceMarkup(variant) : ''}
        ${SHOW_MENU_PRICE_COMPARISON && variant.id ? `<button type="button" data-menu-variant-order="${escapeMenuHtml(variant.id)}" aria-label="${escapeMenuHtml(variant.name)} 주문방법 보기">이 구성으로 주문방법 보기</button>` : ''}
      </li>`).join('')}</ul>
      <small>용량·구성은 선택한 주문앱에서 확인해 주세요.</small>
    </details>`;
  }

  function initialMenuItems(menu) {
    return menu.items;
  }

  function drainMenuImageQueue() {
    while (activeMenuImageLoads < MAX_CONCURRENT_MENU_IMAGE_LOADS && menuImageQueue.length) {
      const {image, run} = menuImageQueue.shift();
      if (run !== menuImageLoadRun || !image?.isConnected || !image.dataset.menuImageSrc) continue;
      activeMenuImageLoads += 1;
      let settled = false;
      let timer = 0;
      const cleanup = () => {
        window.clearTimeout(timer);
        image.removeEventListener('load', onLoad);
        image.removeEventListener('error', onError);
        delete image.dataset.menuImageQueued;
        menuImageTasks.delete(image);
      };
      const finish = success => {
        if (settled) return;
        settled = true;
        cleanup();
        if (run !== menuImageLoadRun) return;
        activeMenuImageLoads = Math.max(0, activeMenuImageLoads - 1);
        if (success) {
          image.style.visibility = '';
          delete image.dataset.menuImageSrc;
          delete image.dataset.menuImageAttempts;
        } else {
          image.removeAttribute('src');
          const attempt = Number(image.dataset.menuImageAttempts || 0);
          if (attempt < MENU_IMAGE_RETRY_DELAYS.length && image.isConnected) {
            image.dataset.menuImageAttempts = String(attempt + 1);
            image.dataset.menuImageQueued = '1';
            timer = window.setTimeout(() => {
              cleanup();
              if (run === menuImageLoadRun && image.isConnected) queueMenuImage(image);
            }, MENU_IMAGE_RETRY_DELAYS[attempt]);
            menuImageTasks.set(image, cleanup);
          } else if (image.isConnected) {
            showMenuImageFailure(image);
          }
        }
        drainMenuImageQueue();
      };
      const onLoad = () => finish(true);
      const onError = () => finish(false);
      image.style.visibility = 'hidden';
      image.addEventListener('load', onLoad, {once: true});
      image.addEventListener('error', onError, {once: true});
      timer = window.setTimeout(onError, 15000);
      menuImageTasks.set(image, cleanup);
      loadMenuImage(image);
    }
  }

  function queueMenuImage(image) {
    if (!image?.dataset?.menuImageSrc || image.dataset.menuImageQueued === '1') return;
    image.dataset.menuImageQueued = '1';
    menuImageQueue.push({image, run: menuImageLoadRun});
    drainMenuImageQueue();
  }

  function resetMenuImageLoading({cancelActive = false} = {}) {
    menuImageLoadRun += 1;
    for (const cleanup of [...menuImageTasks.values()]) cleanup();
    menuImageTasks.clear();
    for (const {image} of menuImageQueue) delete image.dataset.menuImageQueued;
    menuImageQueue = [];
    activeMenuImageLoads = 0;
    menuImageObserver?.disconnect();
    menuImageObserver = null;
    if (!cancelActive) return;
    document.querySelectorAll('[data-store-menu-overlay] img[src]').forEach(image => {
      image.removeAttribute('src');
      delete image.dataset.menuImageQueued;
    });
  }

  function observeMenuImages(preview, {reset = false} = {}) {
    if (!preview) return;
    if (reset) {
      resetMenuImageLoading();
    }
    const images = [...preview.querySelectorAll('img[data-menu-image-src]')];
    if (!images.length) return;
    if (typeof IntersectionObserver !== 'function') {
      images.forEach(queueMenuImage);
      return;
    }
    if (!menuImageObserver) {
      menuImageObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          queueMenuImage(entry.target);
          menuImageObserver?.unobserve(entry.target);
        });
      }, {
        root: preview.querySelector('.store-menu-scroll'),
        rootMargin: '160px 0px'
      });
    }
    images.forEach(image => menuImageObserver.observe(image));
  }

  function scheduleMenuRenderTask(callback) {
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(callback, {timeout: 180});
      return;
    }
    window.setTimeout(() => callback(null), 0);
  }

  function restoreProgressiveMenuPosition(preview) {
    const target = Number(preview?.__menuRestoreTarget);
    const scrollRoot = preview?.querySelector('.store-menu-scroll');
    if (!scrollRoot || !Number.isFinite(target) || target <= 0) return;
    const maxScroll = Math.max(0, scrollRoot.scrollHeight - scrollRoot.clientHeight);
    scrollRoot.scrollTop = Math.min(target, maxScroll);
    if (maxScroll >= target - 1) {
      showMenuChrome(preview);
      window.clearTimeout(preview.__menuRestoreClearTimer);
      preview.__menuRestoreClearTimer = window.setTimeout(() => {
        delete preview.__menuRestoreTarget;
        delete preview.__menuRestoreClearTimer;
        showMenuChrome(preview);
      }, 120);
    }
  }

  function scheduleProgressiveMenuCards(preview, items, query = '') {
    const grid = preview?.querySelector('[data-menu-grid]');
    const status = preview?.querySelector('[data-menu-render-status]');
    if (!grid) return;
    menuRenderObserver?.disconnect();
    menuRenderObserver = null;
    const run = ++menuRenderRun;
    const renderedIds = new Set(
      [...grid.querySelectorAll('[data-menu-id]')].map(card => String(card.dataset.menuId || ''))
    );
    const pendingItems = items.filter(item => !renderedIds.has(String(item.id || '')));
    preview.__menuRenderState?.cleanup?.();
    const state = {run, renderedIds, pendingItems, cursor: 0, scrollChunkLocked: false, scrollUnlockTimer: 0};
    preview.__menuRenderState = state;
    grid.setAttribute('aria-busy', String(pendingItems.length > 0));
    if (status) status.hidden = pendingItems.length === 0;
    if (!pendingItems.length) return;

    let chunkScheduled = false;
    let chunkScheduleToken = 0;
    const scrollRoot = preview.querySelector('.store-menu-scroll');
    let onProgressiveScroll = null;
    const cleanupProgressiveTriggers = () => {
      menuRenderObserver?.disconnect();
      menuRenderObserver = null;
      if (onProgressiveScroll) scrollRoot?.removeEventListener('scroll', onProgressiveScroll);
      onProgressiveScroll = null;
      window.clearTimeout(state.scrollUnlockTimer);
      state.scrollUnlockTimer = 0;
    };
    state.cleanup = cleanupProgressiveTriggers;
    const appendChunk = deadline => {
      chunkScheduled = false;
      if (menuRenderRun !== run || !preview.isConnected || preview.__menuRenderState !== state) return;
      const batch = [];
      while (state.cursor < state.pendingItems.length && batch.length < MENU_RENDER_CHUNK_SIZE) {
        if (batch.length >= 4 && deadline?.timeRemaining && deadline.timeRemaining() < 3) break;
        const item = state.pendingItems[state.cursor++];
        const id = String(item.id || '');
        if (!id || state.renderedIds.has(id)) continue;
        state.renderedIds.add(id);
        batch.push(item);
      }
      if (batch.length) {
        grid.insertAdjacentHTML('beforeend', batch.map(item => menuCardMarkup(item, query)).join(''));
        observeMenuImages(preview);
        restoreProgressiveMenuPosition(preview);
      }
      const complete = state.cursor >= state.pendingItems.length;
      grid.setAttribute('aria-busy', String(!complete));
      if (status) status.hidden = complete;
      if (complete) {
        cleanupProgressiveTriggers();
      } else if (Number.isFinite(Number(preview.__menuRestoreTarget))) {
        // Keep yielding between chunks, but do not stop halfway through a
        // search-cancel return just because the sentinel moved below view.
        scheduleNextChunk();
      }
    };
    const scheduleNextChunk = (priority = 'idle') => {
      if (chunkScheduled && priority !== 'interaction') return;
      chunkScheduled = true;
      const token = ++chunkScheduleToken;
      const runChunk = deadline => {
        if (token !== chunkScheduleToken) return;
        appendChunk(deadline);
      };
      if (priority === 'interaction') {
        // The chunk is intentionally capped at 12 cards. Rendering this small
        // batch in the scroll task is more reliable than waiting for a frame or
        // timer that a background/embedded WebView may throttle indefinitely.
        runChunk(null);
        return;
      }
      scheduleMenuRenderTask(runChunk);
    };
    if (typeof IntersectionObserver === 'function' && status) {
      menuRenderObserver = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        scheduleNextChunk();
      }, {
        root: scrollRoot,
        rootMargin: '900px 0px'
      });
      menuRenderObserver.observe(status);
      onProgressiveScroll = () => {
        if (!scrollRoot || state.scrollChunkLocked) return;
        // Layout height can still be settling while remote images and fonts
        // decode. The first real scroll is a stronger intent signal than a
        // transient distance calculation, so prepare exactly one small chunk.
        state.scrollChunkLocked = true;
        scheduleNextChunk('interaction');
        window.clearTimeout(state.scrollUnlockTimer);
        state.scrollUnlockTimer = window.setTimeout(() => {
          state.scrollChunkLocked = false;
          state.scrollUnlockTimer = 0;
        }, 150);
      };
      scrollRoot?.addEventListener('scroll', onProgressiveScroll, {passive: true});
      return;
    }
    const appendFallbackChunk = deadline => {
      appendChunk(deadline);
      if (state.cursor < state.pendingItems.length) window.setTimeout(() => scheduleMenuRenderTask(appendFallbackChunk), 120);
    };
    scheduleMenuRenderTask(appendFallbackChunk);
  }

  function resetProgressiveMenuCards(preview, items, query = '') {
    const grid = preview?.querySelector('[data-menu-grid]');
    if (!grid) return;
    menuRenderRun += 1;
    menuRenderObserver?.disconnect();
    menuRenderObserver = null;
    grid.innerHTML = items.slice(0, INITIAL_MENU_RENDER_COUNT)
      .map(item => menuCardMarkup(item, query)).join('');
    observeMenuImages(preview, {reset: true});
    scheduleProgressiveMenuCards(preview, items, query);
  }

  function ensureMenuCardRendered(preview, menuId) {
    const id = String(menuId || '');
    if (!preview || !id) return null;
    let card = [...preview.querySelectorAll('[data-menu-card]')]
      .find(item => String(item.dataset.menuId || '') === id);
    if (card) return card;
    const item = activeMenuById.get(id);
    const grid = preview.querySelector('[data-menu-grid]');
    if (!item || !grid) return null;
    const canonicalId = String(item.id || id);
    card = [...preview.querySelectorAll('[data-menu-card]')]
      .find(candidate => String(candidate.dataset.menuId || '') === canonicalId);
    if (card) return card;
    grid.insertAdjacentHTML('beforeend', menuCardMarkup(item));
    preview.__menuRenderState?.renderedIds?.add(canonicalId);
    observeMenuImages(preview);
    card = [...grid.querySelectorAll('[data-menu-card]')]
      .find(candidate => String(candidate.dataset.menuId || '') === canonicalId);
    return card || null;
  }

  function menuNotesMarkup(menu) {
    const notes = Array.isArray(menu?.__menuNotes) ? menu.__menuNotes : [];
    const seen = new Set();
    const safeNotes = notes.flatMap(note => {
      if (!note || !['delivery', 'description'].includes(note.kind)) return [];
      const text = publicMenuDescription(note.text);
      if (!text || MENU_HIDDEN_MEMBERSHIP_PATTERN.test(text) || seen.has(text)) return [];
      seen.add(text);
      return [{kind: note.kind, text}];
    });
    if (!safeNotes.length) return '';
    return `<aside class="store-menu-notes" data-menu-notes aria-label="주문과 메뉴 안내">
      ${[['delivery', '배달 안내'], ['description', '메뉴 안내']].map(([kind, title]) => {
        const entries = safeNotes.filter(note => note.kind === kind);
        return entries.length ? `<section><h2>${title}</h2><ul>${entries.map(note => `<li>${escapeMenuHtml(note.text)}</li>`).join('')}</ul></section>` : '';
      }).join('')}
    </aside>`;
  }

  function previewMarkup(menu, store) {
    const counts = menu.items.reduce((result, item) => {
      result[item.category] = (result[item.category] || 0) + 1;
      return result;
    }, {});
    const categoryCandidates = menu.categories.filter(category => category !== '전체');
    const featuredCategories = categoryCandidates.length > 1 ? categoryCandidates.slice(0, 3) : [];
    const heroImage = menuHeroImage(menu);
    return `
      <section class="store-menu-preview" data-store-id="${escapeMenuHtml(store.id)}" role="dialog" aria-modal="true" aria-labelledby="storeMenuTitle">
        <header class="store-menu-topbar">
          <button type="button" data-menu-preview-close aria-label="메뉴 미리보기 닫기">‹</button>
          <strong>음식 미리보기</strong>
          <button type="button" data-menu-preview-close aria-label="메뉴 미리보기 닫기">×</button>
        </header>

        <main class="store-menu-scroll">
          <section class="store-menu-hero">
            <img src="${escapeMenuHtml(heroImage)}" alt="${escapeMenuHtml(menu.displayName)}" fetchpriority="high" data-photo-kind="detail" data-photo-crop-audit="yogiyo-menu" data-photo-store-id="${escapeMenuHtml(store.id)}">
            <div>
              <span>${escapeMenuHtml(window.DAEDONG_REGION?.mapName || '여수맛지도')} · 음식 미리보기</span>
              <p>${featuredCategories.map(escapeMenuHtml).join(' · ')}</p>
              <h1 id="storeMenuTitle">${escapeMenuHtml(menu.displayName)}</h1>
              <p>${SHOW_MENU_PRICE_COMPARISON ? '메뉴 가격과 배달 조건을 계속 업데이트하고 있어요.' : '주문방법을 고르기 전에 사진과 설명으로 메뉴를 먼저 살펴보세요.'}</p>
              <dl>
                <div><dt>${menu.items.length}</dt><dd>전체 메뉴</dd></div>
                ${featuredCategories.map(category => `
                  <div><dt>${counts[category] || 0}</dt><dd>${escapeMenuHtml(category)}</dd></div>
                `).join('')}
              </dl>
            </div>
          </section>

          ${menuNotesMarkup(menu)}

          <section class="store-menu-tools">
            <div class="store-menu-search-row">
              <div class="store-menu-search-box">
                <span aria-hidden="true">⌕</span>
                <input type="search" data-menu-search aria-label="메뉴 검색" placeholder="어떤 메뉴를 찾으시나요?" autocomplete="off">
                <button type="button" data-menu-search-clear aria-label="검색어 지우기" hidden>×</button>
              </div>
              <button class="store-menu-search-cancel" type="button" data-menu-search-cancel>취소</button>
            </div>
            <nav aria-label="메뉴 분류">
              ${menu.categories.map((category, index) => `
                <button type="button" data-menu-category="${escapeMenuHtml(category)}" class="${index === 0 ? 'active' : ''}">
                  ${escapeMenuHtml(category)}
                </button>
              `).join('')}
            </nav>
            <p><span data-menu-result-label>전체 메뉴</span> <strong data-menu-result-count>${menu.items.length}</strong>개 · ${SHOW_MENU_PRICE_COMPARISON ? '확인 당시 가격 · 옵션·배달비 별도' : '가격은 표시하지 않습니다.'}</p>
          </section>

          <p class="store-menu-photo-disclaimer">※ 음식 사진은 실제 조리된 음식과 다를 수 있습니다.</p>

          <section class="store-menu-grid" data-menu-grid aria-live="polite" aria-busy="true">
            ${initialMenuItems(menu).slice(0, INITIAL_MENU_RENDER_COUNT).map(item => menuCardMarkup(item)).join('')}
          </section>
          <p class="store-menu-render-status" data-menu-render-status role="status">나머지 메뉴를 부드럽게 준비하고 있습니다…</p>
          <p class="store-menu-no-results" data-menu-no-results hidden>검색 조건에 맞는 메뉴가 없습니다.</p>

          <footer class="store-menu-notice">
            <p>음식 사진은 실제 조리된 음식과 다를 수 있습니다.</p>
            <p>주류는 만 19세 이상만 주문할 수 있습니다.</p>
            <p>메뉴 구성과 제공 여부는 가게 또는 주문앱 상황에 따라 달라질 수 있습니다.</p>
          </footer>
        </main>

        ${stickyOrderMarkup(store)}

        ${SHOW_MENU_PRICE_COMPARISON ? `<dialog class="menu-price-notice-dialog" data-menu-price-notice
          aria-labelledby="menuPriceNoticeTitle" aria-describedby="menuPriceNoticeText">
          <h2 id="menuPriceNoticeTitle">메뉴 가격과 배달 안내</h2>
          <p id="menuPriceNoticeText">주문앱별 메뉴 가격과 배달비, 최소주문금액, 영업시간을 계속 업데이트하고 있어요. 배달지와 할인에 따라 금액이 달라질 수 있으니 주문 전 앱에서 최종 금액을 확인해 주세요.</p>
          <form method="dialog"><button type="submit" autofocus>확인</button></form>
        </dialog>` : ''}

        <div class="menu-order-sheet${SHOW_MENU_PRICE_COMPARISON ? ' menu-order-sheet-prices' : ''}" data-menu-order-sheet hidden>
          <button class="menu-order-sheet-backdrop" type="button" data-menu-order-sheet-close aria-label="주문방법 선택 닫기"></button>
          <section class="menu-order-sheet-panel" role="dialog" aria-modal="true" aria-labelledby="selectedMenuOrderTitle">
            <header>
              <span>가격 비교하고 주문하기</span>
              <button type="button" data-menu-order-sheet-close aria-label="주문방법 선택 닫기">×</button>
            </header>
            <div class="menu-order-selected">
              <img data-selected-menu-image src="" alt="">
              <div>
                <small data-selected-menu-category></small>
                <h2 id="selectedMenuOrderTitle" data-selected-menu-name></h2>
                <p>가격과 주문 가능 여부는 이동한 주문 화면에서 확인할 수 있습니다.</p>
              </div>
            </div>
            <p class="menu-order-more-tip">
              <b>다른 메뉴도 함께 주문할 수 있어요</b>
              <span>주문앱으로 이동한 뒤 원하는 메뉴를 더 추가해 함께 주문하세요.</span>
            </p>
            <div class="menu-order-sheet-copy">
              <h3>어디서 주문할까요?</h3>
              <p>주문앱을 선택하면 메뉴 상세 또는 가게 화면이 열립니다.</p>
            </div>
            ${SHOW_MENU_PRICE_COMPARISON ? `<div class="menu-price-comparison">
              <div class="menu-price-heading"><h3>주문앱별 가격과 배달비</h3><p>${escapeMenuHtml(store.name || "가게")}</p></div>
              <div class="mt-notice" title="가격·배달 조건 업데이트 중">
                <span>선택한 수량을 기준으로 예상 금액을 비교합니다.</span>
                <strong id="menuQuantityGuide">주문앱에서 수량을 다시 선택해 주세요.</strong>
                <span>실제 결제금액은 주문앱에서 확인해 주세요.</span>
              </div>
              <div class="menu-price-rows" data-menu-price-comparison></div>
            </div>` : ''}
            <div class="menu-order-grid" data-menu-primary-orders>${primaryOrderMarkup(store)}</div>
            <div data-menu-secondary-orders>${otherOrderMarkup(store)}</div>
          </section>
        </div>
      </section>
    `;
  }

  function showMenuChrome(preview) {
    window.clearTimeout(menuChromeRevealTimer);
    menuChromeRevealTimer = 0;
    preview?.classList.remove('menu-chrome-hidden');
  }

  function captureMenuReturnState() {
    const preview = document.querySelector('[data-store-menu-overlay]:not([hidden]) .store-menu-preview');
    const scrollRoot = preview?.querySelector('.store-menu-scroll');
    const storeId = preview?.dataset.storeId || activeStore?.id;
    if (!preview || !scrollRoot || !storeId) return null;
    const rootRect = scrollRoot.getBoundingClientRect();
    const visibleCards = [...preview.querySelectorAll('[data-menu-card]:not([hidden])')]
      .filter(card => {
        const rect = card.getBoundingClientRect();
        return rect.height > 0 && rect.bottom > rootRect.top && rect.top < rootRect.bottom;
      })
      .sort((a, b) => Math.abs(a.getBoundingClientRect().top - rootRect.top) - Math.abs(b.getBoundingClientRect().top - rootRect.top));
    const anchorCard = visibleCards[0] || null;
    const orderSheet = preview.querySelector('[data-menu-order-sheet]');
    return {
      storeId: String(storeId),
      scrollTop: Number(scrollRoot.scrollTop || 0),
      anchorMenuId: String(anchorCard?.dataset.menuId || ''),
      anchorOffset: anchorCard ? anchorCard.getBoundingClientRect().top - rootRect.top : 0,
      category: preview.querySelector('[data-menu-category].active')?.dataset.menuCategory || '전체',
      query: preview.querySelector('[data-menu-search]')?.value || '',
      searchActive: preview.classList.contains('menu-search-active'),
      selectedMenuId: orderSheet && !orderSheet.hidden ? String(lastMenuSelection?.dataset.menuId || '') : '',
      selectedVariantId: orderSheet && !orderSheet.hidden ? lastMenuVariantId : ''
    };
  }

  function stabilizeMenuReturnPosition(preview, saved) {
    const scrollRoot = preview?.querySelector('.store-menu-scroll');
    if (!scrollRoot || !saved) return;
    let cancelled = false;
    const cancel = () => { cancelled = true; };
    for (const type of ['pointerdown', 'touchstart', 'wheel', 'keydown']) scrollRoot.addEventListener(type, cancel, {once: true, passive: true});
    const apply = useFallback => {
      if (cancelled || !scrollRoot.isConnected) return;
      if (useFallback) scrollRoot.scrollTop = Math.max(0, Number(saved.scrollTop || 0));
      const anchor = [...preview.querySelectorAll('[data-menu-id]')]
        .find(card => String(card.dataset.menuId || '') === String(saved.anchorMenuId || ''));
      if (!anchor) return;
      const delta = anchor.getBoundingClientRect().top - scrollRoot.getBoundingClientRect().top - Number(saved.anchorOffset || 0);
      if (Math.abs(delta) > 0.5) scrollRoot.scrollTop = Math.max(0, scrollRoot.scrollTop + delta);
    };
    requestAnimationFrame(() => {
      apply(true);
      requestAnimationFrame(() => apply(false));
    });
    for (const delay of [120, 360, 800, 1600]) setTimeout(() => apply(false), delay);
  }

  function applyMenuReturnState(preview, saved) {
    if (!preview || !saved) return;
    const category = [...preview.querySelectorAll('[data-menu-category]')]
      .find(button => String(button.dataset.menuCategory || '') === String(saved.category || '전체'));
    if (category) preview.querySelectorAll('[data-menu-category]').forEach(button => button.classList.toggle('active', button === category));
    const input = preview.querySelector('[data-menu-search]');
    if (input) input.value = String(saved.query || '');
    preview.classList.toggle('menu-search-active', Boolean(saved.searchActive));
    filterMenus(preview);
    stabilizeMenuReturnPosition(preview, saved);
    if (saved.selectedMenuId) {
      const selected = [...preview.querySelectorAll('[data-menu-card]')]
        .find(card => String(card.dataset.menuId || '') === String(saved.selectedMenuId));
      if (selected) requestAnimationFrame(() => openMenuOrderSheet(selected, saved.selectedVariantId));
    }
  }

  function handleMenuScroll(scrollRoot) {
    const preview = scrollRoot.closest('.store-menu-preview');
    if (!preview) return;
    const currentScrollTop = Number(scrollRoot.scrollTop || 0);
    const previousScrollTop = Number(preview.__menuLastScrollTop);
    preview.__menuLastScrollTop = currentScrollTop;
    if (Number.isFinite(Number(preview.__menuRestoreTarget))) {
      showMenuChrome(preview);
      return;
    }
    if (preview.classList.contains('menu-search-active')) {
      showMenuChrome(preview);
      return;
    }
    if (!window.matchMedia('(max-width: 720px)').matches || currentScrollTop <= 56) {
      showMenuChrome(preview);
      return;
    }
    if (!Number.isFinite(previousScrollTop) || currentScrollTop > previousScrollTop + 2) {
      preview.classList.add('menu-chrome-hidden');
      return;
    }
    if (currentScrollTop < previousScrollTop - 2) showMenuChrome(preview);
  }

  async function openMenuPreview(storeId, trigger, options = {}) {
    if (window.daedongDataApi?.isCustomerHiddenStoreId?.(storeId)) return null;
    const store = storeById(storeId);
    if (!store) return null;
    if (window.daedongDataApi?.isCustomerHiddenStoreId?.(store.id || store.store_id)) return null;
    if (document.body.classList.contains('store-menu-open')) {
      const current = document.querySelector('[data-store-menu-overlay]:not([hidden]) .store-menu-preview');
      if (String(current?.dataset.storeId || '') === String(storeId)) {
        if (options.returnState) applyMenuReturnState(current, options.returnState);
        if (options.menuId) {
          const card = ensureMenuCardRendered(current, options.menuId);
          if (card) openMenuOrderSheet(card, options.menuId);
        }
        return current;
      }
      return null;
    }
    lastFocused = trigger || document.activeElement;
    let overlay = document.querySelector('[data-store-menu-overlay]');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'store-menu-overlay';
      overlay.dataset.storeMenuOverlay = '';
      document.body.append(overlay);
    }
    menuCloseActivatedAt = 0;
    menuCloseTouches.clear();
    overlay.hidden = false;
    overlay.innerHTML = `<div class="store-menu-loading" role="status">${escapeMenuHtml(store.name || '가게')} 메뉴를 불러오는 중입니다…</div>`;
    document.body.classList.add('store-menu-open');
    if (!history.state?.[MENU_HISTORY.preview]) pushMenuHistory('preview');
    try {
      let detailPromise = Promise.resolve(store);
      if (store.__secureDetailReady !== true) {
        const secureDetail = window.daedongSecureStoreDetail;
        if (!secureDetail || typeof secureDetail.enrich !== 'function') {
          throw new Error('이 가게의 주문방법을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
        }
        detailPromise = secureDetail.enrich(store, typeof normalizedStore === 'function' ? normalizedStore : undefined);
      }
      const menuPromise = loadMenu(storeId);
      const additionsPromise = loadCoupangMenuAdditions(storeId);
      const reviewedPromise = loadReviewedMenuPrices(storeId);
      const [, originalMenu] = await Promise.all([detailPromise, menuPromise]);
      const originalWithExtras = appendCoupangMenuAdditions(originalMenu, store, await additionsPromise);
      const reviewed = await reviewedPromise;
      const menu = appendReviewedMenuAdditions(originalWithExtras, store, reviewed);
      activeStore = store;
      activeMenu = orderedMenu(menu);
      activeMenuCardPrices = null;
      activeMenuById = new Map(activeMenu.items.flatMap(item => (
        (item.__sourceIds || [item.id]).map(id => [String(id || ''), item])
      )));
      overlay.innerHTML = previewMarkup(activeMenu, store);
      globalThis.daedongSearchPath?.opened(storeId);
      const preview = overlay.querySelector('.store-menu-preview');
      if (SHOW_MENU_PRICE_COMPARISON) loadMenuCardPrices(preview, store, activeMenu, reviewed);
      const scrollRoot = overlay.querySelector('.store-menu-scroll');
      observeMenuImages(preview, {reset: true});
      scheduleProgressiveMenuCards(preview, initialMenuItems(activeMenu));
      scrollRoot?.addEventListener('scroll', () => handleMenuScroll(scrollRoot), {passive: true});
      const requestedQuery = String(options.query || '').trim();
      if (requestedQuery && preview) {
        const input = preview.querySelector('[data-menu-search]');
        if (input) input.value = requestedQuery;
        if (window.matchMedia('(max-width: 720px)').matches) enterMenuSearch(preview);
        else filterMenus(preview, {revealResults: true});
      }
      const requestedMenuId = String(options.menuId || '');
      if (requestedMenuId && preview) {
        const card = ensureMenuCardRendered(preview, requestedMenuId);
        if (card) window.requestAnimationFrame(() => openMenuOrderSheet(card, requestedMenuId));
      }
      if (options.returnState) applyMenuReturnState(preview, options.returnState);
      const previousFocus = document.activeElement;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (overlay.hidden || !preview?.isConnected ||
              document.activeElement !== previousFocus || preview.contains(previousFocus)) return;
          preview.querySelector('[data-menu-preview-close]')?.focus({preventScroll: true});
        });
      });
      if (!options.returnState) window.requestAnimationFrame(() => showMenuPriceNotice(preview));
      return preview;
    } catch (error) {
      overlay.innerHTML = `
        <div class="store-menu-load-error" role="alert">
          <p>${escapeMenuHtml(error.message)}</p>
          <button type="button" data-menu-preview-close>닫기</button>
        </div>
      `;
      return null;
    }
  }

  function closeMenuPreview() {
    const wasOpen = document.body.classList.contains('store-menu-open');
    window.clearTimeout(menuChromeRevealTimer);
    menuChromeRevealTimer = 0;
    menuRenderRun += 1;
    menuRenderObserver?.disconnect();
    menuRenderObserver = null;
    resetMenuImageLoading({cancelActive: true});
    const overlay = document.querySelector('[data-store-menu-overlay]');
    if (overlay) {
      overlay.hidden = true;
      // Keep the hidden menu subtree until the next open replaces it. Clearing
      // hundreds of nodes here wakes global observers after the X tap and can
      // turn an instant visual close into a multi-second main-thread stall.
    }
    document.body.classList.remove('store-menu-open');
    activeStore = null;
    activeMenu = null;
    activeMenuCardPrices = null;
    activeMenuById = new Map();
    menuCloseTouches.clear();
    lastMenuSelection = null;
    lastMenuVariantId = '';
    lastFocused?.focus?.();
    lastFocused = null;
    if (wasOpen) document.dispatchEvent(new CustomEvent('daedong:menu-preview-closed'));
  }

  function openMenuOrderSheet(card, requestedVariantId = '') {
    const preview = card?.closest('.store-menu-preview');
    const sheet = preview?.querySelector('[data-menu-order-sheet]');
    const family = activeMenu?.items.find(menuItem => String(menuItem.id) === card?.dataset.menuId);
    const variant = requestedVariantId && family?.__variants?.find(candidate =>
      (candidate.__sourceIds || [candidate.id]).some(id => String(id) === String(requestedVariantId)));
    const item = variant || family;
    if (!preview || !sheet || !item) return;
    const linkItem = variant || (family?.__variants?.length === 1 ? family.__variants[0] : item);
    const image = sheet.querySelector('[data-selected-menu-image]');
    const selected = sheet.querySelector('.menu-order-selected');
    const category = sheet.querySelector('[data-selected-menu-category]');
    const name = sheet.querySelector('[data-selected-menu-name]');
    selected?.classList.toggle('no-image', !item.image);
    if (image) {
      if (item.image) {
        image.src = item.image;
        image.alt = item.name;
        image.hidden = false;
      } else {
        image.removeAttribute('src');
        image.alt = '';
        image.hidden = true;
      }
    }
    if (category) category.textContent = item.category;
    if (name) name.textContent = item.name;
    const store = activeStore;
    const selection = ++menuOrderSelection;
    const primary = sheet.querySelector('[data-menu-primary-orders]');
    const secondary = sheet.querySelector('[data-menu-secondary-orders]');
    const comparison = sheet.querySelector('[data-menu-price-comparison]');
    if (comparison) {
      comparison.removeAttribute('data-fees-ready');
      comparison.innerHTML = menuPriceComparisonMarkup(store, null, null, true);
      primary.innerHTML = primaryOrderMarkup(store, null, true, item);
      secondary.replaceChildren();
      const comparisonItem = item === family && family.__variants?.length > 1 ? null : linkItem;
      const knownLinks = knownProductionMenuLinks(store, comparisonItem);
      void Promise.all([loadMenuOrderLinks(store.id), loadMenuPriceComparison(store.id)]).then(([data, prices]) => {
        if (selection !== menuOrderSelection || sheet.hidden || !sheet.isConnected) return;
        const links = data && comparisonItem ? menuLinksForStore(store, comparisonItem, data) : null;
        const priceLinks = data && comparisonItem ? menuLinksForStore(store, comparisonItem, data, true) : null;
        const offers = [];
        comparison.innerHTML = menuPriceComparisonMarkup(store, {...links, ...knownLinks}, prices, false,
          {...knownLinks, ...priceLinks}, comparisonItem, offers);
        mountMenuTotals(comparison, offers, store.id, comparisonItem?.name, prices, comparisonItem);
        mountCostReports(comparison, store, comparisonItem);
        mountMethodHistory(comparison, offers, Date.now());
        if (comparisonItem?.id && offers.some(o => o.amount && !o.reference)) {
          const slot = document.createElement('div');
          slot.className = 'pb-sheet';
          comparison.insertBefore(slot,comparison.querySelector(':scope > .mt-card, :scope > .menu-price-row'));
          void import('/menus/price-actions.js?v=3').then(({mountSheet}) => {
            if (selection === menuOrderSelection && !sheet.hidden && slot.isConnected) {
              return mountSheet(slot, store.id, comparisonItem, offers, store.name);
            }
          }).catch(() => {});
        }
        mountFeeHistory(comparison, store);
      });
    } else {
      const knownLinks = knownProductionMenuLinks(store, family.__variants?.length > 1 && !variant ? null : linkItem);
      if (primary) primary.innerHTML = primaryOrderMarkup(store, knownLinks, false, item);
      if (secondary) secondary.innerHTML = otherOrderMarkup(store, knownLinks);
      if (linkItem && !(family.__variants?.length > 1 && !variant)) void loadMenuOrderLinks(store.id).then(data => {
        if (!data || selection !== menuOrderSelection || sheet.hidden || !sheet.isConnected) return;
        const links = menuLinksForStore(store, linkItem, data);
        if (Object.keys(links).every(key => knownLinks[key])) return;
        const menuLinks = {...links, ...knownLinks};
        if (primary) primary.innerHTML = primaryOrderMarkup(store, menuLinks, false, item);
        if (secondary) {
          const wasExpanded = secondary.querySelector('[data-menu-other-toggle]')?.getAttribute('aria-expanded') === 'true';
          secondary.innerHTML = otherOrderMarkup(store, menuLinks);
          if (wasExpanded) {
            const toggle = secondary.querySelector('[data-menu-other-toggle]');
            const list = secondary.querySelector('[data-menu-other-list]');
            if (toggle && list) {
              toggle.setAttribute('aria-expanded', 'true');
              toggle.classList.add('is-expanded');
              toggle.querySelector('[data-menu-other-label]').textContent = '다른 주문앱 접기';
              list.hidden = false;
            }
          }
        }
      });
    }
    preview.querySelector('[data-menu-search]')?.blur();
    showMenuChrome(preview);
    lastMenuSelection = card;
    lastMenuVariantId = variant ? String(requestedVariantId) : '';
    sheet.hidden = false;
    preview.classList.add('menu-order-sheet-open');
    if (!history.state?.[MENU_HISTORY.order]) pushMenuHistory('order');
    window.requestAnimationFrame(() => {
      sheet.querySelector('.menu-order-sheet-panel [data-menu-order-sheet-close]')?.focus();
    });
  }

  function closeMenuOrderSheet(preview, {restoreFocus = true} = {}) {
    const sheet = preview?.querySelector('[data-menu-order-sheet]');
    if (!sheet || sheet.hidden) return false;
    sheet.hidden = true;
    sheet.querySelector('.menu-totals')?.remove();
    preview.classList.remove('menu-order-sheet-open');
    if (restoreFocus) lastMenuSelection?.focus?.();
    lastMenuSelection = null;
    lastMenuVariantId = '';
    return true;
  }

  function highlightedMenuHtml(value, query) {
    const text = String(value || '');
    const needle = String(query || '').trim();
    if (!needle) return escapeMenuHtml(text);
    const haystack = text.toLocaleLowerCase('ko-KR');
    const lowerNeedle = needle.toLocaleLowerCase('ko-KR');
    let cursor = 0;
    let matchIndex = haystack.indexOf(lowerNeedle);
    if (matchIndex < 0) return escapeMenuHtml(text);
    let result = '';
    while (matchIndex >= 0) {
      result += escapeMenuHtml(text.slice(cursor, matchIndex));
      result += `<mark>${escapeMenuHtml(text.slice(matchIndex, matchIndex + needle.length))}</mark>`;
      cursor = matchIndex + needle.length;
      matchIndex = haystack.indexOf(lowerNeedle, cursor);
    }
    return result + escapeMenuHtml(text.slice(cursor));
  }

  function updateMenuCardText(card, query) {
    const item = activeMenu?.items.find(menuItem => String(menuItem.id) === card.dataset.menuId);
    if (!item) return;
    const category = card.querySelector('.store-menu-copy p');
    const name = card.querySelector('.store-menu-copy h3');
    const description = card.querySelector('.store-menu-copy > div');
    if (category) category.innerHTML = highlightedMenuHtml(item.category, query);
    if (name) name.innerHTML = highlightedMenuHtml(item.name, query);
    if (description) description.innerHTML = highlightedMenuHtml(item.description, query);
  }

  function enterMenuSearch(preview) {
    if (!preview || !window.matchMedia('(max-width: 720px)').matches) return;
    const scrollRoot = preview.querySelector('.store-menu-scroll');
    delete preview.__menuRestoreTarget;
    if (!preview.classList.contains('menu-search-active')) {
      preview.dataset.menuSearchReturn = String(scrollRoot?.scrollTop || 0);
      preview.classList.add('menu-search-active');
      if (!history.state?.[MENU_HISTORY.search]) pushMenuHistory('search');
    }
    showMenuChrome(preview);
    filterMenus(preview, {revealResults: true});
    window.requestAnimationFrame(() => {
      if (scrollRoot) scrollRoot.scrollTop = 0;
    });
  }

  function exitMenuSearch(preview, {restorePosition = true} = {}) {
    if (!preview) return;
    const scrollRoot = preview.querySelector('.store-menu-scroll');
    const input = preview.querySelector('[data-menu-search]');
    const returnPosition = Number(preview.dataset.menuSearchReturn || 0);
    if (input) {
      input.value = '';
      input.blur();
    }
    preview.classList.remove('menu-search-active');
    delete preview.dataset.menuSearchReturn;
    if (restorePosition && returnPosition > 0) preview.__menuRestoreTarget = returnPosition;
    else delete preview.__menuRestoreTarget;
    showMenuChrome(preview);
    filterMenus(preview);
    if (restorePosition) {
      window.requestAnimationFrame(() => {
        restoreProgressiveMenuPosition(preview);
        window.requestAnimationFrame(() => showMenuChrome(preview));
      });
    }
  }

  function filterMenus(root, {revealResults = false} = {}) {
    if (!root || !activeMenu) return;
    const rawQuery = String(root.querySelector('[data-menu-search]')?.value || '').trim();
    const query = rawQuery.toLocaleLowerCase('ko-KR');
    const category = root.classList.contains('menu-search-active')
      ? '전체'
      : root.querySelector('[data-menu-category].active')?.dataset.menuCategory || '전체';
    const matchingItems = activeMenu.items.filter(item => {
      const matchesCategory = category === '전체' || String(item.category || '') === category;
      const searchText = `${item.name || ''} ${item.description || ''} ${item.category || ''} ${item.__searchText || ''}`.toLocaleLowerCase('ko-KR');
      return matchesCategory && (!query || searchText.includes(query));
    });
    const visible = matchingItems.length;
    resetProgressiveMenuCards(root, matchingItems, rawQuery);
    const count = root.querySelector('[data-menu-result-count]');
    if (count) count.textContent = String(visible);
    const label = root.querySelector('[data-menu-result-label]');
    if (label) label.textContent = rawQuery ? '검색 결과' : '전체 메뉴';
    const clear = root.querySelector('[data-menu-search-clear]');
    if (clear) clear.hidden = !rawQuery;
    const empty = root.querySelector('[data-menu-no-results]');
    if (empty) empty.hidden = visible !== 0;
    if (revealResults && root.classList.contains('menu-search-active')) {
      const scrollRoot = root.querySelector('.store-menu-scroll');
      window.requestAnimationFrame(() => {
        if (scrollRoot) scrollRoot.scrollTop = 0;
      });
    }
  }

  document.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !menuPreviewCloseTarget(event)) return;
    activateMenuPreviewClose(event);
  }, {capture: true});

  document.addEventListener('touchstart', onMenuCloseTouchStart, {capture: true, passive: true});
  document.addEventListener('touchmove', onMenuCloseTouchMove, {capture: true, passive: true});
  document.addEventListener('touchend', onMenuCloseTouchEnd, {capture: true, passive: false});
  document.addEventListener('touchcancel', onMenuCloseTouchCancel, {capture: true, passive: true});

  window.installDaedongTapAction?.({
    selector: '[data-menu-order-sheet-close]',
    activate(target) {
      const preview = target.closest('.store-menu-preview');
      const sheet = target.closest('[data-menu-order-sheet]');
      if (!preview || !sheet || sheet.hidden) return false;
      requestMenuLayerBack('order', () => closeMenuOrderSheet(preview));
      return true;
    }
  });

  document.addEventListener('click', event => {
    const variantButton = event.target.closest('[data-menu-variant-order]');
    if (variantButton) {
      const card = variantButton.closest('[data-menu-card]');
      const id = variantButton.dataset.menuVariantOrder;
      const family = activeMenu?.items.find(item => String(item.id) === card?.dataset.menuId);
      const matches = family?.__variants?.filter(item =>
        (item.__sourceIds || [item.id]).some(source => String(source) === id));
      if (id && matches?.length === 1 && String(matches[0].id) === id) openMenuOrderSheet(card, id);
      return;
    }
    if (event.target.closest('[data-menu-variants]')) return;
    const entry = event.target.closest('[data-store-menu-preview]');
    if (entry) {
      openMenuPreview(entry.dataset.storeMenuPreview, entry);
      return;
    }
    if (menuPreviewCloseTarget(event)) {
      activateMenuPreviewClose(event);
      return;
    }
    const selectedMenu = event.target.closest('[data-menu-select]');
    if (selectedMenu) {
      openMenuOrderSheet(selectedMenu);
      return;
    }
    const clearSearch = event.target.closest('[data-menu-search-clear]');
    if (clearSearch) {
      const preview = clearSearch.closest('.store-menu-preview');
      const input = preview?.querySelector('[data-menu-search]');
      if (input) input.value = '';
      filterMenus(preview, {revealResults: true});
      input?.focus();
      return;
    }
    const cancelSearch = event.target.closest('[data-menu-search-cancel]');
    if (cancelSearch) {
      const preview = cancelSearch.closest('.store-menu-preview');
      requestMenuLayerBack('search', () => exitMenuSearch(preview));
      return;
    }
    const category = event.target.closest('[data-menu-category]');
    if (category) {
      const preview = category.closest('.store-menu-preview');
      showMenuChrome(preview);
      preview.querySelectorAll('[data-menu-category]').forEach(button => button.classList.toggle('active', button === category));
      filterMenus(preview);
      return;
    }
    const stickyOther = event.target.closest('[data-menu-sticky-other-toggle]');
    if (stickyOther) {
      const dock = stickyOther.closest('.store-menu-sticky-actions');
      const list = dock?.querySelector('[data-menu-sticky-other-list]');
      if (!list) return;
      const expanded = stickyOther.getAttribute('aria-expanded') !== 'true';
      stickyOther.setAttribute('aria-expanded', String(expanded));
      stickyOther.classList.toggle('is-expanded', expanded);
      list.hidden = !expanded;
      return;
    }
    const other = event.target.closest('[data-menu-other-toggle]');
    if (other) {
      const list = other.parentElement.querySelector('[data-menu-other-list]');
      if (!list) return;
      const expanded = other.getAttribute('aria-expanded') !== 'true';
      other.setAttribute('aria-expanded', String(expanded));
      other.classList.toggle('is-expanded', expanded);
      list.hidden = !expanded;
      const label = other.querySelector('[data-menu-other-label]');
      if (label) label.textContent = expanded ? '다른 주문앱 접기' : '다른 주문앱 보기';
      if (expanded) {
        window.requestAnimationFrame(() => {
          list.scrollIntoView({behavior: 'smooth', block: 'center'});
        });
      }
    }
  });

  document.addEventListener('toggle', event => {
    if (event.target.matches?.('[data-menu-variants]') && event.target.open) {
      observeMenuImages(event.target.closest('.store-menu-preview'));
    }
  }, true);

  document.addEventListener('focusin', event => {
    if (event.target.matches('[data-menu-search]')) {
      enterMenuSearch(event.target.closest('.store-menu-preview'));
    }
  });

  document.addEventListener('input', event => {
    if (event.target.matches('[data-menu-search]')) {
      const preview = event.target.closest('.store-menu-preview');
      showMenuChrome(preview);
      if (!event.isComposing) filterMenus(preview, {revealResults: true});
    }
  });

  document.addEventListener('compositionend', event => {
    if (event.target.matches('[data-menu-search]')) {
      filterMenus(event.target.closest('.store-menu-preview'), {revealResults: true});
    }
  });

  document.addEventListener('keydown', event => {
    if (!document.body.classList.contains('store-menu-open')) return;
    const preview = document.querySelector('.store-menu-preview');
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-menu-select]')) {
      event.preventDefault();
      openMenuOrderSheet(event.target);
      return;
    }
    if (event.key === 'Enter' && event.target.matches('[data-menu-search]')) {
      event.preventDefault();
      event.target.blur();
      return;
    }
    const stickyOther = preview?.querySelector('[data-menu-sticky-other-toggle][aria-expanded="true"]');
    if (event.key === 'Escape' && stickyOther) {
      event.preventDefault();
      stickyOther.setAttribute('aria-expanded', 'false');
      stickyOther.classList.remove('is-expanded');
      const list = preview.querySelector('[data-menu-sticky-other-list]');
      if (list) list.hidden = true;
      stickyOther.focus();
      return;
    }
    const orderSheet = preview?.querySelector('[data-menu-order-sheet]');
    if (event.key === 'Escape' && orderSheet && !orderSheet.hidden) {
      event.preventDefault();
      requestMenuLayerBack('order', () => closeMenuOrderSheet(preview));
      return;
    }
    if (event.key === 'Escape' && preview?.classList.contains('menu-search-active')) {
      event.preventDefault();
      requestMenuLayerBack('search', () => exitMenuSearch(preview));
      return;
    }
    if (event.key === 'Escape') requestCloseMenuPreview();
  });

  window.addEventListener('popstate', event => {
    if (!document.body.classList.contains('store-menu-open')) return;
    const preview = document.querySelector('.store-menu-preview');
    // An app-return pop must be handled before closing the selected menu,
    // search, or preview layer. The return owner validates the exact token.
    if (preview && window.daedongRestoreMenuExternalBack?.(preview.dataset.storeId)) {
      event.stopImmediatePropagation();
      return;
    }
    if (!preview) {
      event.stopImmediatePropagation();
      closeMenuPreview();
      return;
    }
    const sheet = preview.querySelector('[data-menu-order-sheet]');
    if (sheet && !sheet.hidden) {
      closeMenuOrderSheet(preview);
      event.stopImmediatePropagation();
      return;
    }
    if (preview.classList.contains('menu-search-active')) {
      exitMenuSearch(preview);
      event.stopImmediatePropagation();
      return;
    }
    if (!event.state?.[MENU_HISTORY.preview]) {
      closeMenuPreview();
      event.stopImmediatePropagation();
    }
  }, true);

  window.addEventListener('resize', () => {
    if (!window.matchMedia('(max-width: 720px)').matches) {
      const preview = document.querySelector('.store-menu-preview');
      if (preview?.classList.contains('menu-search-active')) {
        preview.classList.remove('menu-search-active');
        delete preview.dataset.menuSearchReturn;
        filterMenus(preview);
      }
      showMenuChrome(preview);
    }
  });

  window.daedongMenuPreview = Object.freeze({
    open: (storeId, options = {}) => openMenuPreview(storeId, null, options),
    has: storeId => Boolean(storeById(storeId)?.hasMenu)
  });
  window.daedongMenuReturn = Object.freeze({
    capture: captureMenuReturnState,
    restore: async saved => Boolean(await openMenuPreview(saved?.storeId, null, {returnState: saved}))
  });

  const menuEntryRoot = document.querySelector('#modalContent');
  if (menuEntryRoot) new MutationObserver(ensureMenuEntryButton).observe(menuEntryRoot, {childList: true, subtree: true});
  ensureMenuEntryButton();
  if (rehearsalView()) {
    const samples = [
      ['.matjido-errand-home-entry-wrap','errand','심부름 예시 주문'],
      ['.matjido-online-store-entry-wrap','market','지역마트 배송 예시 주문'],
      ['.matjido-neighbor-entry--home','used','중고거래 배송 예시 주문']
    ];
    for (const [selector,service,label] of samples) {
      const section = document.querySelector(selector);
      if (!section) continue;
      const link = document.createElement('a');
      link.className = 'matjido-alley-entry';
      link.href = 'http://127.0.0.1:9055/?service=' + service;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = label;
      section.append(link);
    }
  }
})();

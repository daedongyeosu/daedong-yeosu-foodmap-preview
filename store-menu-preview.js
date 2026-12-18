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
  const MENU_PRICE_NOTICE_KEY = 'daedongMenuPriceNoticeSeenV1';
  let menuPriceNoticeShown = false;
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
  const MENU_ORDER_LINK_VERSION = 'menu-delta-20261216-add8a91ed4';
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
    if (!dialog || !dialog.isConnected || dialog.closest('[hidden]') || menuPriceNoticeShown ||
        typeof dialog.showModal !== 'function') return;
    try {
      if (window.localStorage.getItem(MENU_PRICE_NOTICE_KEY) === '1') return;
    } catch {
      // Keep the one-time notice available when browser storage is restricted.
    }
    dialog.addEventListener('keydown', event => {
      if (event.key === 'Escape') event.stopPropagation();
    });
    dialog.addEventListener('close', () => {
      try {
        window.localStorage.setItem(MENU_PRICE_NOTICE_KEY, '1');
      } catch {
        // The in-memory flag still prevents repeats on this page.
      }
    }, {once: true});
    dialog.showModal();
    menuPriceNoticeShown = true;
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
    if (item?.__kind === 'alcohol') return 40;
    if (item?.__kind === 'drink') return 30;
    if (item?.__kind === 'option') return 20;
    const category = String(item?.category || '').normalize('NFKC').replace(/\s+/g, '').toLowerCase();
    if (/주류|술|소주|맥주|막걸리|와인/.test(category)) return 40;
    if (/음료|커피|차|에이드|주스|탄산/.test(category)) return 30;
    if (/추가|사이드|곁들임|토핑|옵션|소스|피클|밥류/.test(category)) return 20;
    return 0;
  }

  function orderedMenu(menu) {
    const items = Array.isArray(menu?.items) ? menu.items : [];
    return {
      ...menu,
      items: items
        .map((item, index) => ({item, index, priority: menuDisplayPriority(item)}))
        .sort((a, b) => a.priority - b.priority || a.index - b.index)
        .map(entry => entry.item)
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

  function menuOrderLinkName(name) {
    return String(name || '').normalize('NFKC').replace(/\s+/gu, '');
  }

  function selectedMenuOrderLinks(item, menuLinks) {
    const name = menuOrderLinkName(item.name);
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
    if (data.coupangStoreUrl && (!android || data.coupangStoreUrl !== channelUrl(channels.externalOrder?.coupangEats))) {
      delete links.coupang;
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

  function menuAppPrice(prices, key, link, item, channel) {
    const amount = formattedMenuAppPrice(prices, key, link);
    if (amount) return {amount, checked: priceCheckedLabel(prices?.priceCheckedAt?.[key]?.[link] || prices?.checkedAt?.[key])};
    const catalog = prices?.catalogPrices?.[key];
    if (!item || !catalog || catalog.storeUrl !== channelUrl(channel)) return {};
    const entries = (item.__sourceIds || [item.id]).map(id => catalog.items?.[id]).filter(entry => entry?.name === item.name)
      .map(entry => ({amount: formatMenuAppAmount(entry.amount),
        checkedAt: entry.checkedAt})).filter(entry => entry.amount);
    const amounts = new Set(entries.map(entry => entry.amount));
    if (amounts.size !== 1) return {};
    entries.sort((a, b) => Date.parse(b.checkedAt) - Date.parse(a.checkedAt));
    return {amount: entries[0].amount, checked: priceCheckedLabel(entries[0].checkedAt)};
  }

  function knownProductionMenuLinks(store, linkItem) {
    if (!linkItem) return {};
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

  function menuFeeArea(saved) {
    if (!saved?.address || !/(?:^|\s)여수시(?:\s|$)/u.test(saved.address)) return '';
    const area = String(saved.area || '').trim();
    const district = saved.address.match(/(?:^|[\s(])([가-힣]+동)(?=[\s),]|$)/u)?.[1];
    if (district && area && area !== '여수시 전체' && area !== district) return '';
    return district || (/^[가-힣]{1,12}(동|읍|면)$/u.test(area) ? area : '');
  }

  function feeReference(storeId, area, key, mode, menu, unit, count, now = Date.now()) {
    const record = menuFeeAreas[storeId]?.[area];
    const rule = record?.[key]?.[mode];
    if (!rule || !Number.isSafeInteger(unit) || unit < 1 || !Number.isInteger(count) || count < 1) return null;
    const age = now - Date.parse(record.date + 'T00:00:00+09:00');
    if (!(age >= 0 && age < 7 * 86400000)) return null;
    const fee = Array.isArray(rule) ? rule.filter(([min]) => unit * count >= min).at(-1)?.[1]
      : menu === rule.menu && unit === rule.unit ? rule.carts[count] : null;
    return {fee, rule, date:record.date};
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

  function mountMenuTotals(container, offers, storeId, menu) {
    if (!offers.some(o => o.unit)) return;
    if (offers.some(o => o.reference)) menu = '[해장 추천] 콩나물국밥 얼큰';
    const panel = document.createElement('details');
    panel.className = 'menu-totals';
    const won = n => menuPriceFormatter.format(n) + '원';
    const saved = () => typeof getSavedAddress === 'function' ? getSavedAddress() : null;
    let address = JSON.stringify(saved());
    let area = menuFeeArea(saved());
    let count = 1;
    panel.innerHTML = `<summary>배달비 포함 예상 금액</summary>
      <div class="mt-body">
        <div class="mt-count"><span>수량</span>
          <button type="button" aria-label="수량 줄이기">−</button><b>1</b>
          <button type="button" aria-label="수량 늘리기">+</button>
        </div>
        <div class="mt-area"></div>
        <div class="mt-results" aria-live="polite"></div>
        <details class="mt-edit"><summary>쿠폰·배달 설정</summary>
        <label class="mt-mode">배민 배달 방식<select aria-label="배민 배달 방식">
          <option>가게배달</option><option>알뜰배달</option><option>한집배달</option>
        </select></label>
        <p>사용 가능한 쿠폰과 배달비만 입력하세요. 무료배달은 0원, 빈칸은 참고 요금이에요.</p>
        <div class="mt-line"><span>주문앱</span><span>배달비</span><span>쿠폰 할인</span></div>
        ${offers.map(o => `<div class="mt-line"><span>${o.label}</span>
          <input inputmode="numeric" maxlength="10" autocomplete="off" aria-label="${o.label} 배달비">
          <input inputmode="numeric" maxlength="10" autocomplete="off" aria-label="${o.label} 쿠폰 할인" placeholder="0"></div>`).join('')}
        <p>수량이나 주소를 바꾸면 입력값이 지워져요.</p>
        </details>
        <details class="mt-info"><summary>계산 내역</summary>
          <div class="mt-breakdown"></div>
          <p class="mt-date"></p>
          ${offers.some(o=>o.reference) ? '<p>12월 14일 메뉴 가격과 18일 최소주문금액을 참고했어요.</p>' : ''}
          <div class="mt-rules"></div>
          <p>옵션은 제외했어요. 거리와 시간에 따라 달라지니 최종 금액은 주문앱에서 확인하세요.</p>
        </details>
        <button class="mt-order" type="button">메뉴 가격·주문 링크 보기</button>
      </div>`;
    panel.querySelector('.mt-order').onclick = () => {
      panel.open = false;
      panel.querySelector('summary').focus({preventScroll:true});
      panel.scrollIntoView({block:'nearest'});
    };
    const [minus, plus] = panel.querySelectorAll('button');
    const rows = [...panel.querySelectorAll('.mt-line')].slice(1);
    const mode = panel.querySelector('select');
    const bm = offers.findIndex(o => o.key === 'baemin');
    if (bm < 0) mode.parentElement.remove();
    const clear = el => el.querySelectorAll('input').forEach(input => { input.value = ''; });
    function render() {
      const current = saved();
      if (JSON.stringify(current) !== address) {
        address = JSON.stringify(current);
        area = menuFeeArea(current);
        clear(panel);
      }
      minus.disabled = count === 1;
      plus.disabled = count === 99;
      panel.querySelector('.mt-count b').textContent = count;
      let date = '';
      const rules = [];
      const quotes = offers.map((o,i) => {
        const [fee,discount] = rows[i].querySelectorAll('input');
        const method = i === bm ? mode.value : o.key === 'mukkebi' ? '배달' : '가게배달';
        const ref = feeReference(storeId,area,o.key,method,menu,o.unit,count);
        if (ref) {
          date = ref.date;
          rules.push('<p><b>' + o.label + ' · ' + method + '</b><br>' +
            (Array.isArray(ref.rule) ? ref.rule.map(([min,cost]) => won(min) + ' 이상 → ' + won(cost)).join('<br>')
              : '얼큰 콩나물국밥 장바구니 확인분만 적용 · 2개 2,900원 / 4개 1,900원 / 5개 1,000원') + '</p>');
        }
        const fallback = String(ref?.fee ?? '');
        fee.placeholder = fallback || '미확인';
        fee.disabled = discount.disabled = !hasMenuTerms(o) || o.unit * count < o.minimum;
        const result = estimateMenuTotal(o,count,fee.value || fallback,discount.value);
        if (result.reason === '배달비 입력 필요') result.reason = '배달비 미확인';
        return {...result,method,manual:Boolean(fee.value),delivery:fee.value || fallback};
      });
      panel.querySelector('.mt-area').textContent = !area ? '홈에서 여수 배달 주소를 설정해 주세요' :
        area + (date ? ' · 동네 참고 요금' : ' · 배달비 미확인');
      panel.querySelector('.mt-date').textContent = date ? date + ' ' + area + ' 한 지점에서 확인한 요금이에요.' : '';
      panel.querySelector('.mt-rules').innerHTML = rules.join('') || '<p>이 조건의 배달비는 주문앱에서 확인해 주세요.</p>';
      const label = i => i === bm ? '배민 · ' + mode.value : offers[i].label;
      panel.querySelector('.mt-results').innerHTML = quotes.map((q,index) => {
        if (offers[index].key === 'coupang' && offers[index].unit) {
          const food = won(offers[index].unit * count);
          const cost = q.total == null ? '' : ' + 배달 ' + won(Number(q.delivery.replaceAll(',','')));
          const summary = q.total == null ? '음식 ' + food : (q.saving ? '쿠폰 적용 시 ' : '') + won(q.total);
          const detail = q.total == null ? (q.reason === '배달비 미확인' ? '일반 배달비 확인 필요' : q.reason) : '음식 ' + food + cost;
          return `<div><span>${label(index)}</span><b>${summary}</b><small style="grid-column:1/-1;text-align:right">${detail}</small></div>`;
        }
        const coupon = q.saving > 0 ? '<small>쿠폰 적용 시 </small>' : '';
        return `<div><span>${label(index)}</span><b>${coupon}${q.reason || won(q.total)}</b></div>`;
      }).join('');
      panel.querySelector('.mt-breakdown').innerHTML = quotes.map((q,index) => {
        const formula = q.total == null ? (offers[index].key === 'coupang' && offers[index].unit ?
          '음식 ' + won(offers[index].unit * count) + ' · ' + q.reason : q.reason) : '음식 ' + won(offers[index].unit * count) + ' + 배달 ' +
          won(Number(q.delivery.replaceAll(',',''))) + (q.manual ? ' (입력)' : ' (참고)');
        const coupon = q.saving > 0 ? '<br>적용 전 ' + won(q.before) + ' − 쿠폰 ' + won(q.saving) + ' = ' + won(q.total) : '';
        return `<p><b>${label(index)}</b><br>${formula}${coupon}</p>`;
      }).join('');
    }
    function change(delta) {
      count = Math.min(99, Math.max(1, count + delta));
      clear(panel);
      render();
    }
    minus.onclick = () => change(-1);
    plus.onclick = () => change(1);
    mode.onchange = () => { clear(rows[bm]); render(); };
    panel.addEventListener('input', e => { if (e.target !== mode) render(); });
    panel.ontoggle = render;
    render();
    container.prepend(panel);
  }

  function menuPriceComparisonMarkup(store, menuLinks, prices, loading = false, priceLinks = menuLinks, item = null, offers = null) {
    const channels = menuPriceChannels(store);
    const today = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Seoul'}).format(new Date());
    return Object.entries(MENU_PRICE_APP_LABELS).map(([key, label]) => {
      const channel = channels[key];
      const detail = menuLinks?.[key];
      const href = loading ? '' : detail || channelUrl(channel);
      const {amount, checked} = menuAppPrice(prices, key, priceLinks?.[key], item, channel);
      const hasRoute = href || priceLinks?.[key];
      const reference = offers && referenceSoupPrice(store.id,item,key);
      if (offers && (href || reference) && item) {
        const facts = typeof rc3StoreOrderDetails === 'function' ? rc3StoreOrderDetails(store, key) : null;
        const unit = /^[\d,]+원$/.test(amount) ? Number(amount.replace(/[,원]/g, '')) : null;
        offers.push({key, label, unit: unit ?? reference, minimum: facts?.minimum ?? (reference && key !== 'coupang' ? 13000 : null),
          reference: Boolean(reference), closed: facts?.hours === '정기휴무'});
      }
      const price = amount || (loading ? '확인 중' : href ? '앱에서 확인' : hasRoute ? '가격 확인 필요' : '연결 없음');
      const benefit = prices?.benefits?.[key];
      const benefitVisible = benefit && !(key === 'coupang' && /와우|wow|무료배달|배달비\s*0원/iu.test(benefit.label)) && (!benefit.startsAt || benefit.startsAt <= today) &&
        (!benefit.endsAt || today <= benefit.endsAt);
      const target = loading ? '주문 경로 확인 중' : detail ? '메뉴 상세로 이동' : href ? '가게에서 메뉴 선택' : '주문 경로 없음';
      const appAssets = {baemin: 'baemin.jpg', coupang: 'coupang-eats.jpg', yogiyo: 'yogiyo.jpg'};
      const appIcon = channelIcon(key, channel) || (appAssets[key] ? `<img src="assets/${appAssets[key]}" alt="">` : '');
      const publicApp = key === 'mukkebi' || key === 'ddangyo';
      const className = `menu-price-row${publicApp ? ' menu-price-row-public' : ''}`;
      const lines = (channelUrl(channel) || hasRoute) && typeof rc3OrderConditionLines === 'function'
        ? rc3OrderConditionLines(rc3StoreOrderDetails(store, key)) : [];
      const conditions = lines.length ? `<small class="menu-price-row-conditions" data-menu-order-conditions>
        ${lines.map(line => `<span title="${escapeMenuHtml(line.title)}">${escapeMenuHtml(line.text)}</span>`).join('')}
      </small>` : '';
      const benefitText = benefitVisible ? `<small>${escapeMenuHtml(benefit.label)}</small>` : '';
      const notes = conditions || benefitText
        ? `<span class="menu-price-row-notes">${conditions}${benefitText}</span>` : '';
      const content = `
        ${appIcon ? `<span class="menu-price-row-icon">${appIcon}</span>` : ''}
        <span class="menu-price-row-label"><b>${label}</b>${notes}</span>
        <span class="menu-price-row-amount"><strong>${price}</strong><small>${target}</small>${checked ? `<small>${checked}</small>` : ''}</span>`;
      if (!href) return `<div class="${className}">${content}</div>`;
      const orderAttribute = publicApp ? 'data-menu-order' : 'data-menu-external-key';
      return `<a class="${className}" data-menu-price-app="${key}" ${orderAttribute}="${key}" href="${escapeMenuHtml(href)}" target="_blank" rel="noopener">${content}</a>`;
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

  function loadMenuCardPrices(preview, store, menu) {
    void Promise.all([loadMenuOrderLinks(store.id), loadMenuPriceComparison(store.id)]).then(([links, prices]) => {
      if (!preview.isConnected || preview.closest('[hidden]') || activeMenu !== menu) return;
      const items = new Map();
      const channels = menuPriceChannels(store);
      if (prices || links) {
        for (const item of menu.items.flatMap(entry => entry.__variants?.length ? entry.__variants : [entry])) {
          const menuLinks = {...knownProductionMenuLinks(store, item),
            ...(links ? menuLinksForStore(store, item, links, true) : {})};
          items.set(String(item.id), Object.fromEntries(Object.entries(channels)
            .filter(([key, channel]) => menuLinks[key] || channelUrl(channel))
            .map(([key, channel]) => [key, menuAppPrice(prices, key, menuLinks[key], item, channel)])));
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
              <p>주문방법을 고르기 전에 사진과 설명으로 메뉴를 먼저 살펴보세요.</p>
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
          <h2 id="menuPriceNoticeTitle">메뉴 가격 안내</h2>
          <p id="menuPriceNoticeText">맛지도는 주문앱별 메뉴 가격을 계속 업데이트하고 있어요. 표시된 가격은 확인 당시 기준이에요. 주문 전 해당 앱에서 최종 가격을 확인해 주세요.</p>
          <form method="dialog"><button type="submit" autofocus>확인</button></form>
        </dialog>` : ''}

        <div class="menu-order-sheet${SHOW_MENU_PRICE_COMPARISON ? ' menu-order-sheet-prices' : ''}" data-menu-order-sheet hidden>
          <button class="menu-order-sheet-backdrop" type="button" data-menu-order-sheet-close aria-label="주문방법 선택 닫기"></button>
          <section class="menu-order-sheet-panel" role="dialog" aria-modal="true" aria-labelledby="selectedMenuOrderTitle">
            <header>
              <span>선택한 메뉴 주문하기</span>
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
              <div class="menu-price-heading"><h3>주문앱별 메뉴 가격</h3><p>${escapeMenuHtml(store.name || "가게")} · 메뉴 단가는 옵션과 배달비 제외</p></div>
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
      const [, originalMenu] = await Promise.all([detailPromise, menuPromise]);
      const menu = appendCoupangMenuAdditions(originalMenu, store, await additionsPromise);
      activeStore = store;
      activeMenu = orderedMenu(menu);
      activeMenuCardPrices = null;
      activeMenuById = new Map(activeMenu.items.flatMap(item => (
        (item.__sourceIds || [item.id]).map(id => [String(id || ''), item])
      )));
      overlay.innerHTML = previewMarkup(activeMenu, store);
      const preview = overlay.querySelector('.store-menu-preview');
      if (SHOW_MENU_PRICE_COMPARISON) loadMenuCardPrices(preview, store, activeMenu);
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
        mountMenuTotals(comparison, offers, store.id, comparisonItem?.name);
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

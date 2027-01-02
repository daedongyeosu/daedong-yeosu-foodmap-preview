/* One in-memory identifier per search. No free text leaves this module. */
(() => {
  'use strict';
  const topics = '가게명 동네 혜택 기타 짜장면 간짜장 쟁반짜장 짬뽕 삼선짬뽕 탕수육 중식 김밥 떡볶이 라면 분식 돈까스 냉면 칼국수 국수 우동 쌀국수 볶음밥 국밥 순대국밥 돼지국밥 해장국 설렁탕 곰탕 갈비탕 삼계탕 백숙 죽 김치찌개 된장찌개 순두부찌개 부대찌개 찌개 제육볶음 비빔밥 덮밥 도시락 백반 한식 고기 삼겹살 갈비 불고기 족발 보쌈 닭발 찜닭 닭강정 치킨 후라이드치킨 양념치킨 피자 햄버거 양식 파스타 샐러드 샌드위치 토스트 빵 베이글 빙수 케이크 커피 아메리카노 음료 디저트 아이스크림 초밥 일식 회 육회 물회 해산물 게장 낙지 전복 생선구이 곱창 만두 마라탕 야식 포장 단체주문'.split(' ').slice(4).sort((a,b) => b.length - a.length);
  const aliases = {자장: '짜장면', 짜장: '짜장면', 김빱:'김밥', 짬봉:'짬뽕', 돈가스:'돈까스',
    통닭:'치킨', 중국집:'중식', 후라이드:'후라이드치킨', 불족:'족발', 카페:'커피', 베이커리:'빵',
    생선회:'회', 횟집:'회', 사시미:'회', 사케동:'덮밥', 후식:'디저트', 버거:'햄버거'};
  const reasons = {minimum:'최소주문금액이 높아요', delivery:'배달비가 비싸요', price:'음식값이 비싸요',
    menu:'원하는 메뉴가 없어요', link:'주문앱이 안 열려요', other:'그 밖의 이유'};
  const compact = s => String(s || '').normalize('NFKC').replace(/\s+/g,'').toLowerCase();
  const validStore = id => /^[a-f0-9]{16}$/.test(id);
  const maxAge = 30 * 60 * 1000;
  let active, timer;
  const current = f => f && f === active && Date.now() - f.start < maxAge;
  const finder = () => document.querySelector('[data-store-service-overview-overlay]');
  const slot = () => finder()?.querySelector('[data-search-feedback]');

  function category(q, entries, benefit) {
    const stores = entries.filter(e => compact(e.store?.name) === q && validStore(e.storeId));
    if (stores.length) return stores.length === 1
      ? {topic:'가게명', storeId:stores[0].storeId} : {topic:'가게명'};
    if (benefit) return {topic:'혜택'};
    if (entries.some(e => e.areas?.some(a => compact(a) === q))) return {topic:'동네'};
    const word = q.replace(/자장/g,'짜장');
    const topic = topics.find(t => t === word || (t.length >= 2 && word.includes(t)));
    const alias = Object.keys(aliases).find(k => k === word || (k.length >= 2 && word.endsWith(k)));
    return {topic:topic || aliases[alias] || '기타'};
  }

  function enabled() {
    return typeof ACTIVE_REGION !== 'undefined' && ACTIVE_REGION.code === 'yeosu' &&
      typeof analyticsOwnerExcluded === 'function' && !analyticsOwnerExcluded() &&
      location.protocol === 'https:' && ['daedongmap.com','www.daedongmap.com'].includes(location.hostname);
  }

  async function send(f, event, extra = {}) {
    if (!current(f) || f.sent.has(event)) return;
    f.sent.add(event);
    try {
      if (!enabled()) return 'preview';
      const response = await fetch(new URL('/api/search-path', ANALYTICS_ENDPOINT).href, {
        method:'POST', mode:'cors', credentials:'omit', keepalive:true, referrerPolicy:'no-referrer',
        headers:{'Content-Type':'text/plain;charset=UTF-8'},
        body:JSON.stringify({flow:f.flow, event, topic:f.topic, ...extra})
      });
      return response.ok ? 'ok' : 'error';
    } catch { return 'error'; } // Never block an order or queue a search in browser storage.
  }

  function feedback(host, f) {
    if (!host || !current(f)) return;
    host.replaceChildren();
    host.hidden = false;
    if (f.sent.has('reason')) {
      host.textContent = f.reply;
      return;
    }
    const box = document.createElement('details');
    box.className = 'search-path-feedback';
    box.innerHTML = '<summary>주문하기 어려우셨나요? <small>선택</small></summary>' +
      '<p>한 가지만 골라 주세요. 누르면 바로 전달됩니다.</p><div>' +
      Object.entries(reasons).map(([key,label]) =>
        '<button type="button" data-search-reason="'+key+'">'+label+'</button>').join('') + '</div>';
    box.addEventListener('click', async event => {
      const reason = event.target.closest('[data-search-reason]')?.dataset.searchReason;
      if (!reason || !Object.hasOwn(reasons,reason)) return;
      if (!current(f)) { host.hidden = true; return; }
      if (f.sent.has('reason')) return;
      f.reply = '의견을 보내고 있어요.';
      const sent = send(f,'reason',{reason});
      feedback(host, f);
      const status = await sent;
      if (!current(f)) return;
      if (status === 'error') {
        f.sent.delete('reason');
        feedback(host, f);
        host.prepend('전송하지 못했어요. 다시 선택해 주세요.');
      } else {
        f.reply = status === 'preview' ? '통계에서 제외된 화면입니다. 전송하지 않았어요.' : '알려 주셔서 고맙습니다.';
        feedback(host, f);
      }
      if (slot() !== host) feedback(slot(),f);
    });
    host.append(box);
  }

  function reset() {
    clearTimeout(timer);
    active = null;
    const field = slot();
    if (field) { field.replaceChildren(); field.hidden = true; }
  }

  function input(text, submitted = false) {
    const key = compact(text);
    if (current(active) && active.key === key) {
      if (submitted) active.confirmed = true;
      return;
    }
    reset();
    if (!key || typeof ACTIVE_REGION === 'undefined' || ACTIVE_REGION.code !== 'yeosu') return;
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    active = {start:Date.now(), key, confirmed:submitted, sent:new Set(),
      flow:Array.from(bytes,b => b.toString(16).padStart(2,'0')).join('')};
  }

  function commit(f) {
    if (!current(f) || !f.outcome || f.committed) return;
    f.committed = true;
    send(f,f.outcome,f.storeId ? {storeId:f.storeId} : {});
    feedback(slot(), f);
  }

  function results(text, entries, ready, benefit) {
    const f = active;
    if (!current(f) || compact(text) !== f.key) return;
    // Keep the first result for the report. Filters can later reveal stores in this search.
    f.canPick = ready && entries.length > 0;
    if (f.committed) {
      if (!slot()?.childNodes.length) feedback(slot(),f);
      return;
    }
    clearTimeout(timer);
    f.outcome = null;
    if (!ready) return;
    const label = category(f.key,entries,benefit);
    f.topic = label.topic;
    f.storeId = label.storeId;
    f.outcome = entries.length ? 'search' : 'no_result';
    if (f.confirmed) commit(f);
    else timer = setTimeout(() => {
      if (finder()?.hidden === false && document.visibilityState !== 'hidden') commit(f);
    }, 900);
  }

  function pick(id) {
    const f = active;
    if (!current(f) || !id || !f.canPick) return;
    commit(f);
    f.picked = String(id);
  }

  function opened(id) {
    if (current(active) && active.picked && active.picked === String(id)) send(active,'store_open');
  }

  function compare(container,id,offers,quotes) {
    const f = active;
    if (!current(f) || !f.picked || f.picked !== String(id) || !container.isConnected ||
        container.closest('[hidden]')) return;
    if (!container.querySelector('[data-path-comparison]')) {
      const host = document.createElement('div');
      host.dataset.pathComparison = '';
      container.append(host);
      feedback(host,f);
    }
    // An unknown price, a closed branch, or a reference-only example cannot establish a shortfall.
    const linked = offers.map((o,i) => o.linked ? i : -1).filter(i => i >= 0);
    const short = linked.filter(i => !offers[i].closed && !offers[i].reference &&
      quotes[i]?.reason?.endsWith('더 담아야 해요'));
    if (short.length) send(f,short.length === linked.length ? 'minimum' : 'partial_minimum');
  }

  function order(id, channel) {
    const f = active;
    if (!current(f) || !f.picked || !f.sent.has('store_open') ||
        (id && String(id) !== f.picked) ||
        !['mukkebi','ddangyo','baemin','coupang','yogiyo'].includes(channel)) return;
    send(f,'order_click');
    f.channel = channel;
  }

  function onFailure(channel) {
    const f = active;
    if (current(f) && f.channel === channel && f.sent.has('order_click')) {
      return () => send(f,'link_failed');
    }
  }

  // Optional analytics can never interrupt search, navigation, or displaying prices.
  const safe = fn => (...args) => { try { return fn(...args); } catch {} };
  globalThis.daedongSearchPath = Object.freeze(Object.fromEntries(
    Object.entries({input, results, pick, opened, compare, order, onFailure, reset})
      .map(([key,fn]) => [key,safe(fn)])
  ));
})();

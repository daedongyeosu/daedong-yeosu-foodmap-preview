import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';

// SOURCE_REF=HEAD runs this regression against the immutable pre-fix source.
const read = name => process.env.SOURCE_REF
  ? execFileSync('git', ['show', `${process.env.SOURCE_REF}:${name}`], {encoding: 'utf8'})
  : fs.readFileSync(new URL(name, import.meta.url), 'utf8');
const HIDDEN = ['732120ab53b3f457', '8d21bc80dd49679e', '19ebb8a649b24af5', '2da10529e7fb987c', '421ecef35a879687',
  '0938581ca9387225', '7b545b383a5c2bce', '54f2213e2351b94c', '1ab061afcae3d295', '5effc0df14254c10', '182fb256017eecf2', '65b83763aa42cb28', 'a2701759862b4189', '878076bcf0ada520', '338efafbb9ecf571', '66e43657703c868c',
  '5ced1ae09c5e6526', '0685808639bae635', '7bf3b9c297c57f7a', '17c91d3e8eddd409',
  '99a561268a2be748', '3ece053a3750adbe', '5a4ba8e07fb28714', '49887c44acb9ca39', 'ff4065c9a9506f66',
  '84f2cbb6b5a9c272', '8517596191afc63c', 'dad9ead5c56f0875', '86db7a3c1cb2d6c1', '29235237e2434002'];
const NORMAL = 'c4906c67947366b6', ALIAS = 'aaaaaaaaaaaaaaaa';
const plain = value => JSON.parse(JSON.stringify(value));
const calls = [];
const rows = [...HIDDEN.map(id => ({id, name: '탐나는피자 여수점'})), {id: NORMAL, name: '앙호두 여수웅천점', address: '여수시 예울마루로 37-16 1층'}, {id: ALIAS, name: '탐나는 이름의 다른 가게'}];
const original = JSON.stringify(rows);
const context = vm.createContext({
  console, URL, AbortController, setTimeout, clearTimeout,
  window: {setTimeout, clearTimeout},
  fetch: async (url, options) => {
    calls.push({url: String(url), method: options?.method || 'GET'});
    const pathname = new URL(url, 'https://fixture.invalid').pathname;
    const body = pathname === '/api/catalog' ? rows
      : pathname === '/api/services' ? Object.fromEntries(rows.map(row => [row.id, {phone: 'fixture'}]))
      : pathname === '/api/menu-search' ? {stores: Object.fromEntries(rows.map(row => [row.id, {i: [['menu', '피자']]}]))}
      : pathname.startsWith('/api/menu/') ? {storeId: NORMAL, items: [{id: 'normal-menu', name: '김밥'}]}
      : {id: NORMAL, name: '정상 가게', routes: [], url: 'https://example.test/'};
    return {ok: true, status: 200, json: async () => body};
  }
});
vm.runInContext(read('data-api.js'), context);
const api = context.window.daedongDataApi;
assert.equal(typeof api.isCustomerHiddenStoreId, 'function', 'Customer hiding must have a shared API policy');
for (const id of HIDDEN) {
  assert.equal(api.isCustomerHiddenStoreId(id), true);
  assert.equal(api.isCustomerHiddenStoreId(id.toUpperCase()), true);
}
for (const id of [NORMAL, ALIAS, '', null, undefined, 'invalid']) assert.equal(api.isCustomerHiddenStoreId(id), false);
assert.deepEqual(plain((await api.catalog()).map(row => row.id)), [NORMAL, ALIAS]);
assert.deepEqual(Object.keys(await api.services()), [NORMAL, ALIAS]);
assert.deepEqual(Object.keys((await api.menuSearch('피자')).stores), [NORMAL, ALIAS]);
assert.equal(JSON.stringify(rows), original, 'Filtering must not mutate source records');
for (const id of HIDDEN) {
  const before = calls.length;
  for (const operation of [() => api.detail(id), () => api.menu(id), () => api.yogiyoWebRoute(id, {lat: 34.7, lng: 127.7})]) {
    await assert.rejects(async () => operation(), /표시되지 않는/);
  }
  assert.equal(calls.length, before, 'Hidden detail/static menu/route must fail before a request');
}
await api.detail(NORMAL);
await api.menu(NORMAL);
await api.yogiyoWebRoute(NORMAL, {lat: 34.7, lng: 127.7});

vm.runInContext(read('data-api-runtime.js'), context);
for (const id of HIDDEN) {
  for (const trusted of [false, true]) {
    await assert.rejects(() => context.window.daedongSecureStoreDetail.enrich({id, __secureDetailReady: trusted}, raw => raw), /표시되지 않는/);
  }
}
const normalTrusted = {id: NORMAL, __secureDetailReady: true};
assert.equal(await context.window.daedongSecureStoreDetail.enrich(normalTrusted, raw => raw), normalTrusted);

const between = (source, start, end) => {
  const a = source.indexOf(start), b = source.indexOf(end, a + start.length);
  assert(a >= 0 && b > a, `Missing source boundary: ${start}`);
  return source.slice(a, b);
};
Object.assign(context, {
  FX_HIDDEN_STORE_IDS: new Set(['6092aabddf5f7194', 'e0c6949efb48f4b2']),
  FX_REGION: {code: 'yeosu'}, normalize: value => String(value || '').replace(/\s/g, '').toLowerCase(),
  fxOriginalNormalizedStore: raw => ({...raw, channelKeys: raw.channelKeys || ['phone']}),
  stores: [{id: NORMAL, name: '정상 가게', mergedStoreIds: [HIDDEN[3]]}, {id: HIDDEN[4], name: '숨김 가게', mergedStoreIds: [ALIAS]}]
});
const fx = read('final-experience.js');
vm.runInContext(
  between(fx, 'function fxVisible(', 'function fxSvg(') +
  between(fx, 'function fxStoreById(', 'function fxPhoto(') +
  between(fx, 'normalizedStore=function(', 'filteredStores=function('), context);
for (const id of HIDDEN) {
  assert.equal(context.fxVisible({id, name: 'stale visible record', customerVisible: true}), false);
  assert.equal(context.normalizedStore({id, name: 'stale record', channelKeys: ['phone']}, 0).customerVisible, false);
  assert.equal(context.fxStoreById(id), undefined, 'Hidden ID must not resolve through another canonical record');
}
assert.equal(context.fxStoreById(ALIAS), undefined, 'An alias must not resolve a hidden canonical record');
assert.equal(context.fxStoreById(NORMAL).id, NORMAL);
assert.equal(context.fxVisible({id: NORMAL, name: '정상 가게'}), true);
assert.equal(context.fxVisible({id: '6092aabddf5f7194', name: '기존 제외 가게'}), false);

Object.assign(context, {
  rc6CampaignVirtualStores: new Map(), rc6StoreByIdBase: null,
  rc6HeroCampaigns: {
    virtualStores: {[HIDDEN[4]]: {name: '탐나는피자', trustedDetail: true}, [NORMAL]: {name: '정상 가게', trustedDetail: true}},
    campaigns: {
      [HIDDEN[4]]: {storeId: HIDDEN[4], entryStoreIds: [HIDDEN[3], ALIAS]},
      [NORMAL]: {storeId: NORMAL, entryStoreIds: [NORMAL]}
    }
  }
});
const rc6 = read('rc6-fixes.js');
vm.runInContext(between(rc6, 'function rc6CampaignStoreById(', 'function rc6RequestedHeroCampaign('), context);
context.rc6PrepareCampaignStores();
assert.equal(context.rc6CampaignVirtualStores.has(HIDDEN[4]), false, 'trustedDetail must not recreate a hidden virtual store');
assert.equal(context.rc6CampaignVirtualStores.has(NORMAL), true);
for (const id of [...HIDDEN, ALIAS]) {
  assert.equal(context.rc6HeroCampaignForEntryStoreId(id), null);
  assert.equal(context.rc6ResolveHeroCampaignStoreId(id), '');
  assert.equal(context.fxStoreById(id), undefined);
}
assert.equal(context.rc6HeroCampaignForEntryStoreId(NORMAL).storeId, NORMAL);
assert.equal(context.rc6CampaignStoreById(NORMAL).id, NORMAL);
context.rc6CampaignVirtualStores.set(ALIAS, {id: HIDDEN[4], name: 'stale virtual alias'});
assert.equal(context.rc6CampaignStoreById(ALIAS), undefined, 'Lookup must reject a resolved hidden ID as well');
assert.equal(context.fxStoreById(ALIAS), undefined);
context.rc6HeroCampaigns.campaigns[ALIAS] = {storeId: HIDDEN[4]};
assert.equal(context.rc6HeroCampaignForEntryStoreId(ALIAS), null);

const preview = read('store-menu-preview.js');
Object.assign(context, {
  storeById: () => ({id: HIDDEN[4], hasMenu: true, __secureDetailReady: true}),
  document: new Proxy({}, {get() { throw new Error('Hidden menu touched the DOM/cache before its guard'); }})
});
vm.runInContext(between(preview, '  async function openMenuPreview(', '  function closeMenuPreview('), context);
for (const id of [...HIDDEN, ALIAS]) assert.equal(await context.openMenuPreview(id, null, {menuId: 'cached-menu'}), null);

const noOrderId = '26a8605762368b09';
const archivedKitchenId = '857e5046918a8364';
const newlyUnavailable = new Map([
  ['41b25554a03f5d75', '청솔김밥'],
  ['51123971e6fd37c3', '친절한 떡곰씨 떡볶이 여수점'],
  ['40bb88b8a7cda455', '로이스푼'],
  ['952003af52cbc75f', '더비빔 여수학동점']
]);
let displayedNotice = '';
let detailRequests = 0;
let availableRoutes = [];
Object.assign(context, {
  allStores: [],
  FX_STORE_SHARE_PARAM: 'store',
  location: {href: 'https://preview.daedongmap.com/?hero=' + noOrderId},
  history: {state: {}, replaceState() {}},
  fxRequestedSharedStoreId: () => noOrderId,
  fxSharedStoreHomeUrl: () => '/',
  fxPendingOrderMethodReentry: () => null,
  fxPrepareOrderMethodReentryUrl() {},
  fxSharedStoreEntryWasDismissed: () => false,
  fxFinishOrderMethodReentry() {},
  escapeHtml: value => value,
  setTimeout: resolve => resolve(),
  openModal: html => { displayedNotice = html; }
});
context.window.daedongDataApi = {...api, async detail(id) {
  detailRequests++;
  return {name: newlyUnavailable.get(id) || (id === noOrderId ? '빵빵김밥 중앙동점' : '김치찜 팝니다 여수시청점'), routes: availableRoutes};
}};
vm.runInContext(between(fx, 'const FX_REVIEWED_CLOSED_QR_NAMES =', 'const FX_ORDER_METHOD_REENTRY='), context);
vm.runInContext(between(fx, 'async function fxOpenSharedStoreFromUrl(', 'function fxHandleHomeShareClick('), context);
assert.equal(await context.fxOpenSharedStoreFromUrl(), true);
assert.match(displayedNotice, /빵빵김밥 중앙동점/);
assert.match(displayedNotice, /현재 연결된 주문 방법이 없습니다/);
assert.doesNotMatch(displayedNotice, /href=/);
assert.equal(context.fxStoreById(noOrderId), undefined);
context.fxRequestedSharedStoreId = () => archivedKitchenId;
context.window.__daedongCatalogProgress = {complete: true};
assert.equal(await context.fxOpenSharedStoreFromUrl(), true);
assert.match(displayedNotice, /김치찜 팝니다 여수시청점/);
for (const [id, name] of newlyUnavailable) {
  context.fxRequestedSharedStoreId = () => id;
  assert.equal(await context.fxOpenSharedStoreFromUrl(), true);
  assert.ok(displayedNotice.includes(name));
  assert.match(displayedNotice, /현재 연결된 주문 방법이 없습니다/);
  assert.doesNotMatch(displayedNotice, /href=/);
}
context.fxRequestedSharedStoreId = () => archivedKitchenId;
availableRoutes = [{key: 'phone', url: 'tel:0615550191', enabled: true}];
displayedNotice = '';
assert.equal(await context.fxOpenSharedStoreFromUrl(), false);
assert.equal(displayedNotice, '');
const detailRequestsBeforeClosedStore = detailRequests;
context.fxRequestedSharedStoreId = () => HIDDEN[5];
assert.equal(await context.fxOpenSharedStoreFromUrl(), false);
assert.equal(detailRequests, detailRequestsBeforeClosedStore, 'A known closed branch must not use the no-order notice');

for (const id of ['54f2213e2351b94c', '1ab061afcae3d295']) {
  for (const entry of ['hero', 'store']) {
    context.location.href = 'https://preview.daedongmap.com/?' + entry + '=' + id + '&keep=1';
    context.fxRequestedSharedStoreId = () => id;
    let homePath;
    context.history.replaceState = (_state, _unused, path) => { homePath = path; };
    displayedNotice = '';
    assert.equal(await context.fxOpenSharedStoreFromUrl(), true);
    assert.match(displayedNotice, /오늘도분식/);
    assert.match(displayedNotice, /폐업한 매장입니다/);
    assert.doesNotMatch(displayedNotice, /href=/);
    assert.equal(homePath, '/?keep=1');
    assert.equal(detailRequests, detailRequestsBeforeClosedStore, 'Closed QR should not request store details');
  }
}

const baekhoId = '4bdb010dcf824c5e';
const baekhoName = '백호횟집';
let currentBaekhoDetail = {id: baekhoId, name: baekhoName, routes: []};
const baekhoCatalogRow = {id: baekhoId, name: baekhoName, customerVisible: false, channelKeys: []};
context.allStores = [baekhoCatalogRow];
const previousDetail = context.window.daedongDataApi.detail;
context.window.daedongDataApi.detail = async id => id === baekhoId ? currentBaekhoDetail : previousDetail(id);
for (const entry of ['hero', 'store']) {
  context.location.href = 'https://preview.daedongmap.com/?' + entry + '=' + baekhoId + '&keep=1';
  context.fxRequestedSharedStoreId = () => baekhoId;
  displayedNotice = '';
  assert.equal(await context.fxOpenSharedStoreFromUrl(), true, 'A known QR with no remaining route opens an availability notice');
  assert.match(displayedNotice, /백호횟집/);
  assert.match(displayedNotice, /현재 연결된 주문 방법이 없습니다/);
  assert.doesNotMatch(displayedNotice, /href=|폐업한 매장/);
}

for (const detail of [
  {...currentBaekhoDetail, id: noOrderId},
  {...currentBaekhoDetail, name: '동명이점'},
  {...currentBaekhoDetail, routes: [{key: 'phone', url: 'tel:0615550191', enabled: true}]},
  null
]) {
  currentBaekhoDetail = detail;
  displayedNotice = '';
  assert.equal(await context.fxOpenSharedStoreFromUrl(), false, 'Detail identity and absence of active routes are required');
  assert.equal(displayedNotice, '');
}
currentBaekhoDetail = {id: baekhoId, name: baekhoName, routes: []};
context.allStores = [{...baekhoCatalogRow, channelKeys: ['phone']}];
assert.equal(await context.fxOpenSharedStoreFromUrl(), false, 'A catalog record with a known channel is not unavailable');
const catalogWithMenu = {...baekhoCatalogRow, hasMenu: true};
let openedMenuStore;
context.storeMenuPreviewEntryMarkup = store => {
  openedMenuStore = store;
  return '<button data-store-menu-preview>음식보기</button>';
};
context.allStores = [catalogWithMenu];
for (const entry of ['hero', 'store']) {
  context.location.href = 'https://preview.daedongmap.com/?' + entry + '=' + baekhoId;
  displayedNotice = '';
  openedMenuStore = undefined;
  assert.equal(await context.fxOpenSharedStoreFromUrl(), true);
  assert.equal(openedMenuStore, catalogWithMenu, 'A verified published menu opens through both QR formats');
  assert.match(displayedNotice, /현재 연결된 주문 방법이 없습니다/);
  assert.match(displayedNotice, /data-store-menu-preview>음식보기/);
  assert.equal(context.fxStoreById(baekhoId), undefined, 'An unavailable store stays out of search');
}
for (const rejectedDetail of [
  {...currentBaekhoDetail, id: noOrderId},
  {...currentBaekhoDetail, routes: [{key: 'phone', url: 'tel:0615550191', enabled: true}]}
]) {
  const validDetail = currentBaekhoDetail;
  currentBaekhoDetail = rejectedDetail;
  openedMenuStore = undefined;
  assert.equal(await context.fxOpenSharedStoreFromUrl(), false);
  assert.equal(openedMenuStore, undefined);
  currentBaekhoDetail = validDetail;
}
context.allStores = [];
assert.equal(await context.fxOpenSharedStoreFromUrl(), false, 'Unknown QR IDs remain unresolved');


console.log('PASS: shared hidden policy; API lists/detail/menu/route; trusted cache; visibility/aliases; virtual campaigns; menu early guard; old QR with unavailable ordering.');

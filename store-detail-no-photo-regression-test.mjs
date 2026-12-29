import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const menu = read('store-menu-preview.js');
const styles = read('store-menu-preview.css');
const rc3 = read('rc3-fixes.js');
const map = JSON.parse(read('data/naver-map-runtime.json')).stores.filter(row => row.store_id === '99465fbf6ad47954');
assert.deepEqual(map, [{
  store_id: '99465fbf6ad47954',
  status: 'verified',
  place_id: '33920107',
  source_url: 'https://map.naver.com/p/entry/place/33920107',
  identity_guard: 'ce1099cfa87e337d',
}]);
const sourceOf = (script, name) => script.match(new RegExp(`^  ?function ${name}\\(.*?^  }|^function ${name}\\(.*?^}`, 'ms'))?.[0];
const target = {
  html: '',
  insertAdjacentHTML(_position, html) { this.html = html; }
};
const store = {id: '99465fbf6ad47954', name: '투다리 부영6차풍성점', hasMenu: true};
for (const image of ['', '/fixture.webp']) {
  const detail = {dataset: {storeId: store.id}, querySelector: value => value === '.detail-routes' ? target : null};
  const renderMenu = menu.match(/const entryCaption = [^;]+;/)[0] + sourceOf(menu, 'ensureMenuEntryButton');
  const context = {
    document: {querySelector: () => detail},
    storeById: () => store,
    menuCache: new Set([store.id]),
    photoResolver: {resolve: () => ({src: image})},
    SHOW_MENU_PRICE_COMPARISON: Boolean(image),
    escapeMenuHtml: String
  };
  vm.runInNewContext(`${renderMenu}\nensureMenuEntryButton()`, context);
  assert.equal(target.html.includes('<img '), Boolean(image));
  assert.equal(target.html.includes('주문앱별 가격 비교'), Boolean(image));
}
assert.match(styles, /^\.store-menu-preview-entry\s*{[^}]*grid-template-columns: auto minmax\(0, 1fr\) auto;/s);
assert.match(styles, /\.store-menu-preview-entry span\s*{[^}]*grid-area: 1 \/ 2;/s);
assert.match(styles, /\.store-menu-preview-entry strong\s*{[^}]*grid-area: 1 \/ 3;/s);
assert.match(read('app.css'), /\.store-modal \.store-detail \.detail-photo-placeholder\{min-height:84px/);

const detail = {
  querySelector: value => value === '[data-store-menu-preview]' ? target : null,
  querySelectorAll: () => []
};
const externalOrder = {baemin: {key: 'baemin'}};
const enhance = sourceOf(rc3, 'rc3EnhanceStoreDetail');
const orderMode = sourceOf(rc3, 'rc3OrderMethodsMode');
const context = {
  store,
  $: () => detail,
  resolveStoreChannels: () => ({primaryOrder: {}, externalOrder, utilities: {}}),
  escapeHtml: String,
  rc3RouteButton: (_store, route) => '<button>' + route.key + '</button>',
  externalAppNoticeMarkup: () => '',
  rc3WeekMarkup: () => '',
  rc3WatchHours: () => {},
  rc3BindOrderMethodsTrigger: () => {},
  rc3BindExternalOrderRoutes: () => {}
};
vm.runInNewContext(`${orderMode}\n${enhance}\nrc3EnhanceStoreDetail(store)`, context);
assert.match(target.html, /다른 주문방법 보기/);
assert.match(target.html, /<button>baemin<\/button>/);
assert.doesNotMatch(target.html, /등록된 주문방법을 확인 중입니다/);
delete externalOrder.baemin;
vm.runInNewContext(`${orderMode}\n${enhance}\nrc3EnhanceStoreDetail(store)`, context);
assert.match(target.html, /등록된 주문방법을 확인 중입니다/);
console.log('store-detail-no-photo-regression-test: pass');

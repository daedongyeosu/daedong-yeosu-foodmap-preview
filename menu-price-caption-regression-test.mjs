import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source = fs.readFileSync('store-menu-preview.js', 'utf8');
const app = fs.readFileSync('app.js', 'utf8');
assert.doesNotMatch(app, /가격 미표시/);
assert.match(app, /window\.storeMenuEntryCaption/);
assert.match(source, /메뉴 사진 · 주문앱별 가격 비교/);
const rows = source.slice(source.indexOf('function menuCardPriceRows('), source.indexOf('function menuCardPriceMarkup('));
const render = (activeMenuCardPrices) => vm.runInNewContext(rows + ';menuCardPriceRows("menu")', {
  activeMenuCardPrices, MENU_PRICE_APP_LABELS: {mukkebi:'먹깨비'}, channelUrl: c => c?.url
});
assert.match(render(null), /확인 중/);
const state = {items:new Map(), channels:{}};
assert.match(render(state), /연결 없음/);
state.channels.mukkebi = {url:'https://example.com/'};
assert.match(render(state), /앱에서 확인/);
state.items.set('menu', {mukkebi:{amount:'39,000~44,000원'}});
assert.match(render(state), /39,000~44,000원/);

import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

function readFlag(filename, name, context) {
  const source = readFileSync(new URL(filename, import.meta.url), 'utf8');
  const declaration = source.match(new RegExp(`const ${name}\\s*=[^;]+;`));
  assert.ok(declaration, `${name} 설정을 찾을 수 있어야 합니다.`);
  return runInNewContext(`${declaration[0]} ${name}`, {...context, URLSearchParams});
}

const location = new URL('https://preview.daedongmap.com/?store=eb1005c7067bc9d4');
assert.equal(readFlag('./data-api.js', 'SHOW_REVIEW_ORDER_CONDITIONS', {location, IS_GOHEUNG:false}), true);
assert.equal(readFlag('./data-api.js', 'SHOW_REVIEW_ORDER_CONDITIONS', {location, IS_GOHEUNG:true}), false);
assert.equal(readFlag('./data-api.js', 'SHOW_REVIEW_ORDER_CONDITIONS', {IS_GOHEUNG:false}), false);
assert.equal(readFlag('./data-api.js', 'SHOW_REVIEW_ORDER_CONDITIONS', {
  location:{origin:'https://daedong-yeosu-admin.sisakim.chatgpt.site'}, IS_GOHEUNG:false
}), false);
assert.equal(readFlag('./store-menu-preview.js', 'SHOW_MENU_PRICE_COMPARISON', {window:{location}}), true);
assert.equal(readFlag('./store-menu-preview.js', 'SHOW_MENU_PRICE_COMPARISON', {
  window:{location:new URL('https://example.test/?menu-review=1')}
}), false);

const detail = readFileSync(new URL('./rc3-fixes.js', import.meta.url), 'utf8');
const start = detail.indexOf('function rc3StoreOrderDetailsMarkup(');
const end = detail.indexOf('function rc3CommunityOrderRoute(', start);
assert.ok(start >= 0 && end > start);
const markup = runInNewContext(detail.slice(start, end) + 'rc3StoreOrderDetailsMarkup({}, "coupang")', {
  URLSearchParams, window:{location}, RC3_DELIVERY_DETAIL_APPS:['coupang'],
  rc3StoreOrderDetails:() => ({minimum:14000}),
  rc3OrderConditionLines:() => [{text:'배달 최소 14,000원', title:'배달 최소주문금액'}],
  escapeHtml:value => value
});
assert.match(markup, /data-store-order-details="coupang"/);
assert.match(markup, /배달 최소 14,000원/);

console.log('프리뷰 기본 주소에서 주문 조건과 메뉴별 가격 표시: PASS');

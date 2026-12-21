import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const js = fs.readFileSync('store-menu-preview.js', 'utf8');
const read = (start, end) => js.slice(js.indexOf(start), js.indexOf(end, js.indexOf(start)));
const context = {
  location:{origin:'https://daedongmap.com',pathname:'/',search:'?private=hidden'},
  node:{dataset:{},querySelector:() => ({textContent:'음식 20,000원 + 배달 1,900원'}),
    closest:() => ({querySelector:() => ({textContent:'2'})})}
};
const make = vm.runInNewContext(read('  const MENU_PRICE_APP_LABELS', '  const menuPriceRequests') +
  read('  function costReport(', '  function mountCostReports(') + 'costReport', context);
for (const [key,label] of Object.entries({baemin:'배달의민족',ddangyo:'땡겨요',mukkebi:'먹깨비',coupang:'쿠팡이츠',yogiyo:'요기요'})) {
  for (const issue of ['메뉴 가격 오류','배달비 오류']) {
    const r = make({id:'0123456789abcdef',name:'예시가게'},{id:'item1',name:'얼큰\n국밥'},key,context.node,issue,'0');
    assert.equal(r.app,label);
    assert.equal(r.storeName,'예시가게');
    assert.equal(r.issueType,issue);
    assert.equal(r.storeId,'0123456789abcdef');
    assert.match(r.details,/^메뉴 · 얼큰 국밥\n수량 2개/);
    assert.match(r.details,/고객이 확인한 금액 0원/);
    assert.match(r.details,/메뉴 ID item1/);
    assert.doesNotMatch(JSON.stringify(r),/private|hidden/);
  }
}
assert.ok(js.includes('<span>가격 비교하고 주문하기</span>'));
assert.ok(js.includes('<span>비교 수량</span>'));
assert.ok(js.includes('aria-describedby="menuQuantityGuide"'));
assert.ok(js.includes('<span>선택한 수량을 기준으로 예상 금액을 비교합니다.</span>'));
assert.ok(js.includes('<strong id="menuQuantityGuide">주문앱에서 수량을 다시 선택해 주세요.</strong>'));
assert.ok(js.includes('<span>실제 결제금액은 주문앱에서 확인해 주세요.</span>'));
const css = fs.readFileSync('store-menu-preview.css', 'utf8');
assert.match(css,/\.mt-notice strong\s*\{[^}]*font-weight:\s*[789]00/);
assert.match(css,/\.mt-count button\s*\{[^}]*height:\s*44px/);
assert.match(js,/await deliverFeedbackReport\(report\)/);
assert.match(js,/mountCostReports\(comparison, store, comparisonItem\)/);
console.log('Five order channels, receipt details and privacy checks passed');
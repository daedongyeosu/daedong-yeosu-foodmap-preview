import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync('store-menu-preview.js','utf8');
const read = name => {
  const start = source.indexOf('  function ' + name + '(');
  assert.ok(start > 0);
  return source.slice(start, source.indexOf('\n  }',start) + 4);
};
const {estimateMenuTotal, menuCostSummary} = vm.runInNewContext(
  read('estimateMenuTotal') + '\n' + read('menuCostSummary') + '\n({estimateMenuTotal, menuCostSummary})'
);
const show = (fee, discount = '', count = 2, props = {}) => {
  const item = {unit:10000, minimum:13000, ...props};
  const q = estimateMenuTotal(item, count, fee, discount);
  return menuCostSummary(item, count, q);
};
assert.equal(show('1900').heading, '예상 21,900원');
assert.equal(show('1900').note, '음식 20,000원 + 배달 1,900원');
assert.equal(show('0','2000').heading, '예상 18,000원');
assert.match(show('0','2000').note, /무료배달.*쿠폰 2,000원/);
assert.equal(show('0','20000').heading, '예상 0원');
assert.equal(show('1900','',1).note, '3,000원 더 담아야 해요');
for (const summary of [show(''), show('oops'), show('0','30000'), show('0','',2,{closed:true}),
  show('0','',2,{minimum:null}), show('0','',2,{unit:null})]) {
  assert.doesNotMatch(summary.heading + summary.note, /예상|무료배달/);
}
assert.match(source,/data-menu-price-app=/);
assert.doesNotMatch(source,/foldMenuConditions|<summary>최소주문 · 영업시간/);
assert.match(source,/class="menu-price-row-conditions" data-menu-order-conditions/);
assert.match(source,/class="menu-price-row-notes">\$\{conditions\}\$\{benefitText\}/);
const css = fs.readFileSync('store-menu-preview.css','utf8');
assert.match(css,/\.menu-price-row \.menu-price-row-notes\s*\{[^}]*grid-row:auto/);
const status = vm.runInNewContext(read('menuFeeStatus') + '\nmenuFeeStatus');
assert.equal(status({total:12000, fee:0},'여서동'),'');
assert.equal(status({reason:'주소 설정 필요'},''),'배달비는 주소 설정 후 확인 · 합계 미정');
assert.equal(status({reason:'배달비 미확인'},'여서동'),'배달비 미확인 · 합계 미정');
assert.equal(status({reason:'배달비 확인 중'},'여서동'),'배달비 확인 중 · 합계 미정');
assert.equal(status({reason:'4,000원 더 담아야 해요',fee:1500},'여서동'),'배달비·합계는 최소주문 충족 후 확인');
assert.equal(status({reason:'오늘 정기휴무'},'여서동'),'오늘 정기휴무 · 합계 미정');
console.log('Mobile order totals and unavailable conditions OK');

// Basic delivery never substitutes membership promos. Only an explicit zero is free.
const cp = {key:'coupang'};
assert.equal(show('2300','',2,cp).note,'음식 20,000원 + 일반 배달비 2,300원');
assert.equal(show('0','',2,cp).note,'음식 20,000원 + 일반 배달비 0원');
assert.equal(menuCostSummary({...cp,unit:10000},2,{reason:'배달비 미확인'}).note,'일반 배달비 확인 필요');
assert.match(source, /o.key === 'coupang' \? '일반배달'/);
assert.match(source, /\['가게배달','알뜰배달','한집배달'\]/);
assert.match(source, /head\.onclick = \(\) => showMethods\(choices\.hidden\);\s*showMethods\(false\)/);
assert.match(source, /choices\.hidden = !open/);
assert.match(source, /head\.setAttribute\('aria-expanded', String\(open\)\)/);
assert.match(source, /let selected = '가게배달'/);
assert.match(source, /selected = name;\s*showMethods\(false\);\s*render\(\)/);
assert.doesNotMatch(source, /mt-stamp|mt-checked|ref\.date \+ ' 확인/);
assert.match(source, /data-checked=.*escapeMenuHtml\(verifiedDate\)/);
assert.match(source, /head\.dataset\.method = selected/);
assert.match(source, /const q = quote\(offers\[bm\],m.name\)/);
assert.match(source, /choices.after\(row\)/);
assert.match(source, /count = Math.min\(99,[^\n]+\n\s+render\(\)/);

const display = vm.runInNewContext(read('deliveryDisplay') + '\ndeliveryDisplay');
const point = {total:17100,max:18900,fee:1200,ref:{point:true,ceiling:3000}};
assert.equal(display(point).fee,'1,200원 ~ 3,000원');
assert.equal(display(point).total,'17,100원 ~ 18,900원');
assert.equal(display(point).label,'참고');
assert.equal(display({total:15900,fee:0}).label,'예상');
assert.equal(display({total:15900,fee:0}).fee,'0원');
assert.equal(display({total:15900,fee:0,entered:true}).label,'직접 계산');
assert.equal(display({reason:'배달비 미확인'}).total,'—');
assert.equal(display({fee:1500,reason:'오늘 정기휴무'}).fee,'—');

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
assert.match(source,/foldMenuConditions\(container\);/);
console.log('Mobile order totals and unavailable conditions OK');

// Basic delivery never substitutes membership promos. Only an explicit zero is free.
const cp = {key:'coupang'};
assert.equal(show('2300','',2,cp).note,'음식 20,000원 + 일반 배달비 2,300원');
assert.equal(show('0','',2,cp).note,'음식 20,000원 + 일반 배달비 0원');
assert.equal(menuCostSummary({...cp,unit:10000},2,{reason:'배달비 미확인'}).note,'일반 배달비 확인 필요');
assert.match(source, /o.key === 'coupang' \? '일반배달'/);
assert.match(source, /<option>가게배달<\/option><option>알뜰배달<\/option><option>한집배달<\/option>/);
assert.match(source, /head.onclick = \(\) => toggle\(choices.hidden\)/);
assert.match(source, /estimateMenuTotal\(offer,count,m.input.value \|\| fallback,m.coupon\)/);
assert.match(source, /choices.after\(row\)/);
assert.match(source, /resetAmounts\(\);\s+render\(\)/);

import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync('store-menu-preview.js','utf8');
const code = src.slice(src.indexOf('  function estimateMenuTotal('), src.indexOf('  function mountMenuTotals('));
const {estimateMenuTotal: quote, hasMenuTerms} = vm.runInNewContext(code + '\n({estimateMenuTotal, hasMenuTerms})');
const item = {unit:6000, minimum:13000};
assert.equal(hasMenuTerms(item),true);
for (const v of [{minimum:null},{unit:null},{closed:true},{minimum:0},{minimum:'13000'}]) {
  assert.equal(hasMenuTerms({...item,...v}),false);
}
const q = (fee, discount='', count=3, overrides={}) => quote({...item,...overrides},count,fee,discount);
assert.equal(q('0').total,18000);
assert.equal(q('2000','3000').total,17000);
const coupon=q('1900','5000',2,{unit:10000});
assert.equal(coupon.before,21900);
assert.equal(coupon.saving,5000);
assert.equal(coupon.total,16900);
assert.equal(q('1900','').saving,0);
assert.match(q('0','',2).reason,/1,000원/);
for (const f of ['', '-1','1.2','1e3','30,00',' ']) assert.equal(q(f).total,undefined);
assert.equal(q('2,000').total,20000);
for (const v of [{minimum:null},{unit:null},{closed:true},{minimum:0}]) assert.equal(q('0','',3,v).total,undefined);
assert.equal(q('0','18001').total,undefined);
assert.equal(q('0','-1').total,undefined);
assert.equal(q('0','',0).total,undefined);
assert.equal(q('0','18000').total,0);
const panel=src.slice(src.indexOf('  function mountMenuTotals('),src.indexOf('  function menuPriceComparisonMarkup('));
assert.match(panel,/quotes\.forEach\(/);
assert.doesNotMatch(panel,/\.sort\(|\.toSorted\(|rankMenuTotals|mt-best|공동 최저|위보다/);
assert.match(panel,/class="mt-edit"[\s\S]*class="mt-bm-grid"/);
assert.doesNotMatch(panel,/<input/);
assert.match(panel,/data-app-cost/);
assert.match(src,/class="mt-cost" data-app-cost/);
assert.doesNotMatch(panel,/mt-results|mt-order|mt-breakdown/);
assert.doesNotMatch(fs.readFileSync('store-menu-preview.css','utf8'),/menu-totals.*menu-price-row.*display:none/);
console.log('customer total OK');

// A previous lifetime dismissal must not suppress the next Korean day.
const noticeSource = src.slice(src.indexOf('  function showMenuPriceNotice('), src.indexOf('  function isQuarantinedMenuImage('));
const saved = new Map([['daedongMenuPriceNoticeSeenV1','1']]);
let clock = Date.parse('2026-12-18T14:59:59Z'), shown = 0;
class TestDate extends Date {static now(){return clock;}}
const fakeDialog = {isConnected:true, closest:()=>null, addEventListener(){}, showModal(){shown++;}};
const openNotice = () => vm.runInNewContext(
  src.slice(src.indexOf('  const MENU_PRICE_NOTICE_KEY'),src.indexOf('  const MENU_PRICE_APP_LABELS')) +
  noticeSource + '\nshowMenuPriceNotice',
  {Date:TestDate, window:{localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}}});
const preview = {querySelector:()=>fakeDialog};
const first = openNotice();
first(preview);
openNotice()(preview);
assert.equal(shown,1);
clock += 1000;
first(preview);
first(preview);
assert.equal(shown,2);
assert.match(src,/메뉴 가격과 배달 조건을 계속 업데이트하고 있어요/);
assert.match(src,/가격·배달 조건 업데이트 중/);
assert.match(src,/if \(!options.returnState\).*showMenuPriceNotice/);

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
assert.match(q('0','',2).reason,/1,000원/);
for (const f of ['', '-1','1.2','1e3','30,00',' ']) assert.equal(q(f).total,undefined);
assert.equal(q('2,000').total,20000);
for (const v of [{minimum:null},{unit:null},{closed:true},{minimum:0}]) assert.equal(q('0','',3,v).total,undefined);
assert.equal(q('0','18001').total,undefined);
assert.equal(q('0','-1').total,undefined);
assert.equal(q('0','',0).total,undefined);
assert.equal(q('0','18000').total,0);
const panel=src.slice(src.indexOf('  function mountMenuTotals('),src.indexOf('  function menuPriceComparisonMarkup('));
assert.match(panel,/quotes\.map\(/);
assert.doesNotMatch(panel,/\.sort\(|\.toSorted\(|rankMenuTotals|mt-best|공동 최저|위보다/);
console.log('customer total OK');

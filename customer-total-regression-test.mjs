import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync('store-menu-preview.js','utf8');
const code = src.slice(src.indexOf('  function estimateMenuTotal('), src.indexOf('  function mountMenuTotals('));
const {estimateMenuTotal: quote, rankMenuTotals: rank, hasMenuTerms} = vm.runInNewContext(code + '\n({estimateMenuTotal, rankMenuTotals, hasMenuTerms})');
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
const ranked=rank([q('2000'),q(''),q('0'),q('1000','1000')]);
assert.equal(ranked.map(x=>x.index).join(), '2,3,0,1');
assert.equal(ranked.map(x=>x.rank).join(), '1,1,3,');
console.log('customer total OK');

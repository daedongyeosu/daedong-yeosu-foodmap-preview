import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = path => fs.readFileSync(new URL(path,import.meta.url),'utf8');
const src = read('store-menu-preview.js');
const run = vm.runInNewContext(src.slice(src.indexOf('  function deliveryExample('),src.indexOf('  function mountMenuTotals(')) + '\ndeliveryExample');
for (const [id,totals] of [['215d025987786df2',[20900,21600,22400,21800,19900]],['4988bb9f7925200f',[76600,71500,76000,76500,76000]]]) {
  const prices = JSON.parse(read('data/menu-order-prices/'+id+'.json'));
  const [key] = Object.keys(prices.deliveryExamples);
  const sample = prices.deliveryExamples[key];
  const item = {id:key,name:sample.name};
  const apps = ['mukkebi','ddangyo','baemin','coupang','yogiyo'];
  const offers = apps.filter(k => !sample.rows[k].otherDestination).map(k => ({
    key:k, linked:true, unit:sample.rows[k].unit, minimum:sample.rows[k].minimum,storeUrl:prices.catalogPrices[k].storeUrl
  }));
  const get = (list=offers,entry=item,count=1,method='가게배달',now=Date.parse('2027-01-02')) => run(prices,entry,list,count,method,now);
  assert.equal(get().destination,'여수시청');
  assert.deepEqual(apps.map(k => get().rows[k].unit + get().rows[k].fee),totals);
  assert.equal(get().rows.yogiyo.otherDestination,offers.length===4?'웅천동':undefined);
  assert.equal(get(offers,{...item,id:'other'}),null);
  assert.equal(get(offers,{...item,name:'다른 메뉴'}),null);
  assert.equal(get(offers,item,2),null);
  assert.equal(get(offers,item,1,'한집배달'),null);
  assert.equal(get(offers,item,1,'가게배달',0),null);
  assert.equal(get(offers.slice(1)),null);
  for (const delta of [{unit:10},{storeUrl:'changed'},{minimum:1},{closed:true},{linked:false}])
    assert.equal(get([{...offers[0],...delta},...offers.slice(1)]),null);
  sample.rows.mukkebi.fee = null;
  assert.equal(get(),null);
}
console.log('Fixed destination, menu, app, amount and method guards passed');


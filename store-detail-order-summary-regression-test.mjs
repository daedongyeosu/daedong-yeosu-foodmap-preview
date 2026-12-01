import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('./store-service-info.js', import.meta.url), 'utf8');
const section = (start, end) => source.slice(source.indexOf(`  function ${start}(`), source.indexOf(end));
const bhc = 'b285c40f90621c5c';
const nativeHours = '예약 주문은 13:00부터 가능합니다.';
const close = {open: '12:00', close: '23:30'};
const verifiedHours = {weekly: {wed: [close]}, displayLines: ['매일 12:00–23:30']};
const store = {id: bhc, detailService: {hours: verifiedHours, delivery: []}};
const context = vm.createContext({
  serviceData: {stores: {}}, serviceLoadState: 'loading',
  stores: [store],
  escapeHtml: value => String(value),
  formatCustomerHours24: value => value
});
const {serviceInfoForStore, storeStatus, storeDetailSummaryMarkup} = vm.runInContext(`
  ${section('storeStatus', '  // Cache ranks')}
  ${section('sourceStores', '  function readRecentSearchStores(')}
  ${section('cardStatusMarkup', '  function detailBenefitItems(')}
  ({serviceInfoForStore, storeStatus, storeDetailSummaryMarkup})
`, context);

assert.equal(serviceInfoForStore(bhc)?.hours, verifiedHours, 'QR uses confirmed hours returned by detail API immediately');
assert.equal(serviceInfoForStore(store)?.hours, verifiedHours, 'Finder resolves the same store hours');
assert.equal(storeStatus(null).label, '영업시간 확인 중');
context.serviceLoadState = 'error';
assert.equal(storeStatus(null).label, '정보 연결 지연');
assert.equal(serviceInfoForStore(bhc)?.hours, verifiedHours);

const currentHours = {weekly: {wed: [{open: '12:30', close: '23:30'}]}};
context.serviceData.stores[bhc] = {hours: currentHours};
context.serviceLoadState = 'ready';
assert.equal(serviceInfoForStore(bhc)?.hours, currentHours, 'Loaded aggregate takes precedence over older detail hours');
assert.equal(storeStatus(null).label, '시간 미확인');

store.nativeHoursSet = true;
store.nativeHours = nativeHours;
assert.equal(serviceInfoForStore(bhc)?.hours?.displayLines[0], nativeHours);
store.nativeHours = '';
assert.equal(serviceInfoForStore(bhc)?.hours?.displayLines.length, 0, 'Published removals must not restore old hours');

const status = {state: 'closed', label: '영업 종료', today: '오늘 12:00–23:30'};
const summary = info => storeDetailSummaryMarkup(info, status);
assert.match(summary({delivery: [{key: 'free-delivery', status: 'unavailable'}]}),
  /<dt>포장<\/dt><dd>확인 필요<\/dd>[\s\S]*<dt>배달<\/dt><dd>확인 필요<\/dd>/);
assert.match(summary({delivery: [{key: 'free-delivery', status: 'available'}]}),
  /<dt>배달<\/dt><dd>가능<\/dd>/);
assert.match(summary({fulfillment: {pickup: true, delivery: false}, delivery: [{key: 'free-delivery', status: 'available'}]}),
  /<dt>포장<\/dt><dd>가능<\/dd>[\s\S]*<dt>배달<\/dt><dd>불가<\/dd>/);

console.log('Store detail hours sources and confirmed fulfillment: PASS');

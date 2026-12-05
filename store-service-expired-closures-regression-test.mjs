import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const runtime = fs.readFileSync(new URL('./store-service-info.js', import.meta.url), 'utf8');
const boundary = runtime.indexOf('  const ready = Promise.race([');
assert.ok(boundary > 0);

// December 5 in Yeosu is still December 4 in UTC.
class FixtureDate extends Date {
  constructor(...args) {
    super(...(args.length ? args : ['2026-12-04T15:05:00Z']));
  }
}
const {status, panel} = vm.runInNewContext(
  runtime.slice(0, boundary) + 'return {status: storeStatus, panel: detailPanelMarkup};\n})();',
  {window: {}, Date: FixtureDate}
);

const past = '임시휴무 2026년 11월 29일 ~ 2026년 12월 4일';
const lastDay = '임시휴무 2026.12.03 ~ 2026.12.05';
const future = '임시휴무 2026.12.07 ~ 2026.12.08';
const unconfirmed = '임시휴무 일정은 매장에 확인';
const weekly = '평일 11:00 ~ 21:00';
const info = {hours: {
  displayLines: [past, lastDay, future, unconfirmed, weekly],
  closures: [
    {type: 'date-range', start: '2026-11-29', end: '2026-12-04'},
    {type: 'date-range', start: '2026-12-03', end: '2026-12-05', label: lastDay},
    {type: 'date-range', start: '2026-12-07', end: '2026-12-08', label: future}
  ]
}};

const markup = panel(info, status(info));
assert.ok(!markup.includes(past), 'The expired holiday remains in the public detail panel');
for (const line of [lastDay, future, unconfirmed, weekly]) assert.ok(markup.includes(line), line);
assert.equal(status({hours: {...info.hours, displayLines: [past]}}).label, '시간 미확인');
assert.equal(status({hours: {...info.hours, partialWeekly: true, observedWeekdays: ['mon'], weekly: {mon: [{open:'11:00', close:'21:00'}]},
  closures: [info.hours.closures[0]], displayLines: [past, weekly]}}).detail, weekly);
assert.equal(status({hours: {...info.hours, weekly: {sat: [{open:'00:00', close:'21:00'}]}}}).label, '임시휴무');

console.log('PASS: expired temporary closures disappear at Seoul midnight');

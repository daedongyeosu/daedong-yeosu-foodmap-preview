import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('./store-service-info.js', import.meta.url), 'utf8');
const bootstrap = source.indexOf('  const ready = Promise.race([');
assert.ok(bootstrap > 0);
const {status, panel} = vm.runInNewContext(
  source.slice(0, bootstrap) + 'return {status: storeStatus, panel: detailPanelMarkup};\n})();', {window:{}}
);

const hours = {displayLines: [
  '화요일 - 오후 12:30 ~ 6:00',
  '수요일 - 오전 9:00 ~ 오후 6:00',
  '평일 - 오후 4:00 ~ 22:00',
  '토요일 - 11:00 ~ 21:00',
  '일요일 - 정기휴무'
]};
const info = {hours};
const result = status(info);
assert.equal(result.state, 'unknown');
assert.equal(result.detail, '화요일 - 12:30 시작 · 종료 시각 미확인');
const html = panel(info, result);
assert.ok(!html.includes('12:30 ~ 6:00'));
for (const line of ['수요일 - 09:00 ~ 18:00','평일 - 16:00 ~ 22:00','토요일 - 11:00 ~ 21:00','일요일 - 정기휴무']) {
  assert.ok(html.includes(line), line);
}
assert.equal(hours.displayLines[0], '화요일 - 오후 12:30 ~ 6:00', 'Keep the source data intact');

console.log('PASS: publicly display verified opening time without guessing an unqualified closing time');

import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const eventJs = fs.readFileSync(new URL('./mukkebi-summer-event.js', import.meta.url), 'utf8');

const popup = html.slice(html.indexOf('<div id="mukkebiSummerEvent"'), html.indexOf('<button id="mukkebiSummerOrder"'));
for (const copy of [
  '전남 연말맞이 · 먹깨비', '5,000원 할인쿠폰', '2026년 12월 9일 ~ 12월 31일',
  '15,000원 주문하면 10,000원!', '쿠폰 적용 시 · 배달비 별도', '전남 먹깨비 회원',
  '1인 1회', '배달·포장 가능', '앱에서 즉시결제', '15,000원 이상 주문',
  '축산·전통시장 제외', '선착순 지급', '예산 소진 시 종료'
]) assert.ok(popup.includes(copy), copy);
assert.doesNotMatch(popup, /섬박람회|18,000매|500매|1일 1회|3천 원 할인|여름휴가/);
assert.match(eventJs, /window.setTimeout\(checkExpiry/);
assert.match(eventJs, /remaining <= 0\) return closeEvent/);
assert.match(eventJs, /EVENT_START = new Date\('2026-12-09T00:00:00\+09:00'\)/,
  '행사 시작일 전에는 팝업이 열리지 않아야 합니다.');
assert.match(eventJs, /EVENT_END = new Date\('2027-01-01T00:00:00\+09:00'\)/,
  '12월 31일 하루가 끝날 때까지 팝업을 표시해야 합니다.');
assert.match(eventJs, /Date\.now\(\) < EVENT_START[\s\S]*campaign-not-started/);
assert.match(eventJs, /Date\.now\(\) >= EVENT_END[\s\S]*campaign-ended/);
assert.match(eventJs, /daedongMukkebiYearEnd2026EventHiddenDateV1/,
  '이전 행사 숨김 기록과 새 연말맞이 행사를 분리해야 합니다.');
assert.match(eventJs, /daedongMukkebiYearEnd2026EventSeenSessionV1/,
  '이전 행사 세션 기록 때문에 새 팝업이 가려지면 안 됩니다.');

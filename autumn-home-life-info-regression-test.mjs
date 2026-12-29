import fs from "node:fs";
import assert from "node:assert/strict";

const html = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("app.css", "utf8");
const experienceCss = fs.readFileSync("final-experience.css", "utf8");
const messageCss = fs.readFileSync("turtle-ship-hero.css", "utf8");
const serviceCss = fs.readFileSync("store-service-info.css", "utf8");
const icons = fs.readFileSync("assets/ui/ui-icons.svg", "utf8");

assert.match(html, /class="autumn-continuous-shell"/);
assert.doesNotMatch(html, /chuseok-seasonal-hero|마음까지 넉넉해지는 한가위|여수의 맛처럼 풍성하고/);
assert.doesNotMatch(html, /추석에도 문 여는 맛집 보기/);
assert.match(html, /class="brand-logo-piece piece-1"/);
assert.equal((html.match(/class="brand-logo-piece/g) || []).length, 6);
assert.match(css, /@keyframes brandLetterPop/);
assert.match(css, /prefers-reduced-motion:reduce/);
assert.match(html, /<h2>오늘의 여수 생활정보<\/h2>/);
assert.match(html, /혜택·행사·모집·교통 소식을 짧게 보고 공식 원문에서 확인하세요\./);
for (const id of ["yeosuGageBtn","holidayMedicalBtn","publicToiletBtn","carAccidentBtn","usedMarketBtn","localNewsBtn","chakBenefitBtn","yeosuLifeNewsBtn"]) assert.match(html, new RegExp(`id="${id}"`));
assert.match(html, /assets\/brand\/yeosugage-app-icon\.png/);
for (const id of ["hospital-pill","restroom","car-crash","used-exchange","news-sheet"]) assert.match(icons, new RegExp(`id="${id}"`));
assert.match(css, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(css, /yeosu-life-gateway-copy small\{[^}]*font-size:13px/);
assert.match(css, /is-accident \.yeosu-life-gateway-copy strong\{[^}]*white-space:nowrap/);
assert.match(css, /autumn-continuous-shell\{[^}]*autumn-dolsan-bridge-2026-tall\.webp/);
assert.equal((css.match(/autumn-dolsan-bridge-2026-tall\.webp/g) || []).length, 1,
  '가을 돌산대교 배경은 홈 상단부터 메인배너 직전까지 한 번만 사용해야 합니다.');
assert.doesNotMatch(css, /autumn-dolsan-bridge-2026-extended\.svg/,
  '모바일 브라우저에서 조각이 투명해질 수 있는 SVG 조립 배경을 다시 사용하면 안 됩니다.');
assert.doesNotMatch(css, /autumn-dolsan-bridge-2026-order\.webp/,
  '주문방법 영역에 돌산대교 사진을 다시 넣어 같은 다리가 반복되면 안 됩니다.');
assert.match(css, /autumn-continuous-shell\{[^}]*background-position:center top,center top[^}]*background-size:100% 100%,100% 100%/,
  '가을 배경은 현재 홈 화면 전체 높이에 맞춘 상단 중앙 배치를 유지해야 합니다.');
assert.match(css, /autumn-continuous-shell \.yeosu-night-shell \.order-section\{[^}]*background:transparent!important/,
  '주문방법 영역은 긴 가을 배경 한 장이 그대로 이어지도록 투명해야 합니다.');
assert.match(css, /autumn-continuous-shell \.yeosu-night-shell\{[^}]*background:[^}]*!important/);
assert.doesNotMatch(css, /autumn-continuous-shell \.yeosu-night-shell\{[^}]*rgba\(242,246,244,\.96\)/,
  '주문 버튼 구역을 불투명한 흰색으로 덮으면 안 됩니다.');
assert.match(html, /turtle-ship-hero\.css\?v=[^"]+-yeosu-daylight-1-sand-1"/);
const daylight = messageCss.slice(messageCss.indexOf('/* Yeosu daylight'));
assert.match(daylight, /html\[data-region="yeosu"\] #app \.autumn-continuous-shell\s*\{[^}]*background:var\(--yeosu-sand\)/);
assert.match(daylight, /\.yeosu-night-shell\s*\{[^}]*linear-gradient\([^}]*var\(--yeosu-sand\) 189px\)[^}]*dolsan-day-mobile\.webp/);
assert.match(daylight, /html\[data-region="yeosu"\]\s*\{[^}]*--yeosu-sand:#e2ceb1/);
for (const surface of ['#yeosuLifeSection', '.category-section', '#recommendSection', '#recommendRails', '.recommend-rail', '.store-service-overview']) {
  assert.ok(daylight.split('}').some(rule => rule.includes(surface) && rule.includes('background:var(--yeosu-sand)')), surface);
}
assert.match(daylight, /\.matjido-online-store-entry-wrap\s*\{[^}]*background:#e2f1ff/);
assert.match(daylight, /\.matjido-neighbor-entry--home\s*\{[^}]*background:#dcf5e9/);
assert.match(daylight, /@media\s*\(min-width:768px\)[^}]*dolsan-day-desktop\.webp/);
assert.match(daylight, /\.order-item\s*\{[^}]*background:#fff!important/);
assert.match(daylight, /\.order-item\[data-order-key="direct"\]\s*\{[^}]*background:#d1f5e9!important/);
assert.match(daylight, /\.community-order-message h2\s*\{[^}]*color:#122e45/);
for (const device of ['mobile', 'desktop']) assert.ok(fs.existsSync('assets/yeosu-rc6/dolsan-day-' + device + '.webp'));
const orderSections = [...html.matchAll(/<section class="section order-section">([\s\S]*?)<\/section>/g)];
assert.equal(orderSections.length, 1, '주문방법 영역은 한 번만 표시합니다.');
const [orderMarkup, orderContent] = orderSections[0];
assert.match(html.slice(0, html.indexOf(orderMarkup)), /<p class="brand-return-slogan">[^\n]+<\/p>\s*$/,
  '주문방법은 여수맛지도 슬로건 바로 다음에 와야 합니다.');
assert.deepEqual([...orderContent.matchAll(/data-order-key="([^"]+)"/g)].map(match => match[1]),
  ['direct', 'mukkebi', 'ddangyo', 'brand', 'ondongne', 'phone', 'other']);
assert.match(orderContent, /data-open="guide"/);
assert.match(orderContent, /id="moreAppsPopover"/);
assert.match(html.slice(html.indexOf(orderMarkup) + orderMarkup.length), /^\s*<section class="hero"[^>]*>[\s\S]*?<\/section>\s*<section class="search-row main-search-row"/,
  '주문방법 바로 아래에 메인 슬라이드와 검색창이 이어져야 합니다.');
assert.match(messageCss, /\.autumn-continuous-shell \.order-section \+ \.hero\s*\{/);
assert.match(html, /<div class="autumn-post-banner-shell">\s*<section class="rider-evergreen-strip"/,
  '배송기사 모집 배너는 기존 배경에 남겨야 합니다.');
assert.match(css, /\.autumn-post-banner-shell\{[^}]*background:#f6f9fc/,
  '메인배너와 배송기사 광고 뒤에는 원래의 불투명 배경을 복원해야 합니다.');
assert.match(css, /autumn-continuous-shell \.autumn-post-banner-shell\{[^}]*padding-top:0[^}]*background:#f6f9fc/,
  '긴 가을 배경과 메인배너 사이에 별도의 반복 배경 띠를 넣으면 안 됩니다.');
assert.match(css, /autumn-continuous-shell \.turtle-ship-passage\{[^}]*height:0[^}]*background:transparent/,
  '숨긴 거북선의 빈 통로가 긴 가을 배경과 메인배너 사이에 남으면 안 됩니다.');
assert.match(experienceCss, /autumn-continuous-shell \.location-chip,[^}]*\.order-item\{[^}]*background-color:rgba\(255,255,255,\.1\)[^}]*backdrop-filter:blur\(4px\)/,
  '홈 유리 캡슐은 돌산대교가 보이는 맑은 유리 농도와 약한 흐림을 유지해야 합니다.');
assert.match(experienceCss, /\.yeosu-gage-home-entry\{[^}]*background:rgba\(255,255,255,\.1\)[^}]*backdrop-filter:blur\(4px\)/,
  '여수가게 안내 캡슐도 다른 홈 유리 캡슐과 같은 맑은 유리를 사용해야 합니다.');
assert.match(experienceCss, /\.yeosu-gage-home-title-row>strong\{[^}]*font-size:27px/,
  '여수가게 이름은 모바일에서 즉시 눈에 띄는 크기여야 합니다.');
assert.match(messageCss, /autumn-continuous-shell \.hero \+ \.main-search-row\{margin-top:6px\}/);
assert.match(messageCss, /community-order-message p strong/);
assert.match(messageCss, /community-order-message h2\{[\s\S]*?color:#fff[\s\S]*?-webkit-text-stroke:1px #073653[\s\S]*?text-shadow:0 1px 2px #073653/,
  '주문방법 제목은 상단 슬로건과 같은 흰 글자·진남색 외곽선·어두운 그림자를 사용해야 합니다.');
assert.match(messageCss, /community-order-message p\{[^}]*background:linear-gradient\(90deg,rgba\(255,255,255,\.26\),rgba\(255,255,255,\.08\) 72%,rgba\(255,255,255,0\)\)/,
  '주문방법 글자 뒤에는 흐림 없이 밝고 얇은 반투명 보정만 있어야 합니다.');
assert.doesNotMatch(messageCss, /community-order-message p\{[^}]*(?:-webkit-)?backdrop-filter/,
  '주문방법 글자 뒤 반투명 보정에 흐림 효과를 다시 넣으면 안 됩니다.');
assert.match(messageCss, /community-order-message p strong\{[\s\S]*?color:#171717[\s\S]*?font-size:20px[\s\S]*?-webkit-text-stroke:0[\s\S]*?text-shadow:0 1px 0 rgba\(0,0,0,\.22\)/,
  '핵심 주문방법 첫 줄은 로고처럼 진회색 단색·무외곽선·약한 그림자로 보여야 합니다.');
assert.match(messageCss, /\.order-section \.section-head\{[^}]*display:grid[^}]*grid-template-columns:minmax\(0,1fr\) auto/,
  '주문방법 제목과 이용안내는 작은 화면에서도 한 줄의 안전한 두 칸을 사용해야 합니다.');
assert.match(messageCss, /\.order-section \.community-order-message\{[^}]*display:contents/,
  '주문방법 설명은 제목 아래에서 전체 폭을 사용해야 합니다.');
assert.match(messageCss, /\.order-section \.community-order-message p\{[^}]*grid-column:1\/-1[^}]*grid-row:2/,
  '크게 표시한 주문방법 문구는 이용안내 버튼 아래의 전체 폭에서 보여야 합니다.');
assert.match(messageCss, /autumn-continuous-shell \.order-section \.text-btn\{[^}]*grid-column:2[^}]*grid-row:1[^}]*flex:0 0 auto/,
  '이용안내 버튼은 자신의 폭을 유지한 채 주문방법 영역 안에 남아야 합니다.');
assert.match(messageCss, /community-order-message \.order-secondary-line\{[\s\S]*?color:#171717[\s\S]*?font-size:17px[\s\S]*?-webkit-text-stroke:0[\s\S]*?text-shadow:0 1px 0 rgba\(0,0,0,\.22\)/,
  '브랜드앱·전화주문도 진회색 단색·무외곽선·약한 그림자로 보여야 합니다.');
assert.match(experienceCss, /autumn-continuous-shell \.order-item strong\{[^}]*color:#05090c/,
  '주문 버튼 이름도 진한 검정으로 보여야 합니다.');
assert.match(serviceCss, /store-finder-quick \{[\s\S]*?background: rgba\(255, 255, 255, \.1\)[\s\S]*?backdrop-filter: blur\(4px\)/,
  '빠른 가게 찾기 캡슐도 돌산대교가 보이는 맑은 유리를 사용해야 합니다.');
for (const file of ["assets/seasonal/autumn-dolsan-bridge-2026.webp","assets/seasonal/autumn-dolsan-bridge-2026-tall.webp","assets/brand/yeosugage-app-icon.png"]) assert.ok(fs.existsSync(file), `missing ${file}`);
assert.ok(fs.statSync("assets/seasonal/autumn-dolsan-bridge-2026-tall.webp").size > 100_000,
  '긴 가을 배경은 투명 구간이 생길 수 없는 실제 래스터 사진 파일이어야 합니다.');
console.log("autumn homepage and life information regression checks passed");


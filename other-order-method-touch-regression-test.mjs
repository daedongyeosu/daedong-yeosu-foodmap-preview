import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = file => fs.readFileSync(new URL(file, import.meta.url), 'utf8');
const app = read('./app.js');
const finalExperience = read('./final-experience.js');
const html = read('./index.html');
const rc2 = read('./rc2-fixes.js');
const rc3 = read('./rc3-fixes.js');
const rc3Css = read('./rc3-fixes.css');
const browserCheck = read('./scripts/browser-other-order-method-touch.mjs');
const previewWorkflow = read('./.github/workflows/preview-api-client-checks.yml');

assert.match(app, /phone:\s*\{label: '전화주문', icon: 'assets\/ui\/phone\.svg'\}/, '전화주문은 첫 렌더링부터 컬러 아이콘을 표시해야 합니다.');
assert.match(app, /if \(key === 'direct'\) return `<svg[^\n]+width="30" height="30"[^\n]+assets\/ui\/ui-icons\.svg#store/, '가게바로주문은 다른 주문 버튼과 같은 크기의 가게 아이콘을 표시해야 합니다.');

const rc3Trigger = rc3.match(/<button class="([^"]*rc3-order-methods-trigger[^"]*)"[^>]*data-rc3-other-methods=/);
assert(rc3Trigger, '새 다른 주문방법 버튼을 찾을 수 없습니다.');
assert(!rc3Trigger[1].split(/\s+/).includes('store-other-toggle'), '새 버튼이 구형 팝업 처리기와 다시 충돌합니다.');

assert.match(rc3, /function rc3BindOrderMethodsTrigger\(detail, \{force = false\} = \{\}\)/, '버튼의 위임 터치 경로 표식이 없습니다.');
assert.match(rc3, /function rc3ActivateOrderMethodsTrigger\(trigger, event\)/, '버튼 활성화 경로가 한곳으로 통합되지 않았습니다.');
assert.match(rc3, /document\.addEventListener\('pointerdown', rc3OnOrderMethodsPointerDown, true\)/, 'HTML 복원 뒤에도 살아 있는 document pointerdown 경로가 없습니다.');
assert.match(rc3, /document\.addEventListener\('pointerup', rc3OnOrderMethodsPointerUp, true\)/, 'HTML 복원 뒤에도 살아 있는 document pointerup 경로가 없습니다.');
assert.match(rc3, /document\.addEventListener\('touchstart', rc3OnOrderMethodsTouchStart, \{capture: true, passive: true\}\)/, '삼성 인앱 브라우저용 document touchstart 대체 경로가 없습니다.');
assert.match(rc3, /document\.addEventListener\('touchend', rc3OnOrderMethodsTouchEnd, \{capture: true, passive: false\}\)/, 'pointer 복귀 실패 시 동작할 document touchend 대체 경로가 없습니다.');
assert.match(rc3, /document\.elementFromPoint\(touch\.clientX, touch\.clientY\)/, '복귀 뒤 실제 최상단 터치 대상을 다시 확인하지 않습니다.');
assert.match(rc3, /function rc3MarkOrderMethodsActivation\(storeId\)[\s\S]*?Date\.now\(\) \+ 800/, '터치 직후 새 모달의 주문앱으로 새는 ghost click 차단 시간이 없습니다.');
assert.match(rc3, /function rc3OrderMethodsGhostActive\(storeId\)[\s\S]*?rc3OrderMethodsGhostClickStoreId/, 'ghost click이 해당 주문방법 버튼에서만 차단되지 않습니다.');
assert.match(rc3, /function rc3ActivateExternalOrderRoute\(external, event\)[\s\S]*?daedongInvalidatePendingReturnRestores\?\.\(\)[\s\S]*?rc3LaunchExternalOrderRoute\(store, routeKey, external\)/, '복귀 뒤 주문앱 항목 활성화가 한 경로에서 복귀 작업을 취소하고 앱을 직접 실행해야 합니다.');
const directExternalLaunch = rc3.match(/function rc3LaunchExternalOrderRoute\(store, routeKey, sourceElement\) \{[\s\S]*?\n\}/)?.[0] || '';
assert.match(directExternalLaunch, /rc2RememberExternalReturn\(sourceElement\)[\s\S]*?rc2LaunchComparedExternal\(sourceElement, href\)/, '복귀 상태를 저장한 뒤 주문앱을 한 번에 실행해야 합니다.');
assert.doesNotMatch(directExternalLaunch, /rc3SetInlineOrderMethods[^\n]*false/, '주문앱에서 돌아온 고객이 다른 앱을 바로 고를 수 있도록 선택 목록을 닫으면 안 됩니다.');
assert.doesNotMatch(directExternalLaunch, /openCommunityChoice|openModal/, '요기요·쿠팡이츠·배달의민족 선택 뒤 같은 주문앱을 다시 묻는 화면을 열면 안 됩니다.');
assert.doesNotMatch(rc3, /rc3ShouldBlockOrderMethodSelection|rc3SelectionStartedAt/, '앱 복귀 때 유실될 수 있는 pointerdown 시각으로 실제 주문앱 터치를 차단하면 안 됩니다.');
assert.match(rc3, /data-rc3-external-route=[\s\S]*?onclick="return window\.daedongActivateExternalOrderRouteFallback/, '복원된 주문앱 항목에도 직접 클릭 대체 경로가 남아 있어야 합니다.');
assert.match(rc3, /Math\.hypot\([\s\S]*?\) > 10\) state\.moved = true;/, '스크롤 중 잘못 열리는 것을 막는 터치 이동 판정이 없습니다.');
assert.match(rc3, /const other = event\.target\.closest\('\[data-rc3-other-methods\]'\);[\s\S]*?rc3ActivateOrderMethodsTrigger\(other, event\)/, '클릭·키보드 보조 경로가 해당 가게 주문방법을 열지 않습니다.');
assert.match(rc3, /window\.addEventListener\('pageshow', rc3ResetOrderMethodsTouchState, true\)/, '외부 주문앱에서 복귀할 때 남은 터치 상태를 초기화하지 않습니다.');
assert.match(rc3, /if \(trigger\.__rc3DirectOrderMethodsBound\) return/, 'HTML 스냅샷과 구분되는 직접 바인딩 가드가 없습니다.');
assert.match(rc3, /trigger\.addEventListener\('pointerdown'[\s\S]*?trigger\.addEventListener\('pointerup'/, '문서 위임이 끊긴 카카오 복귀 화면을 위한 버튼 직접 포인터 경로가 없습니다.');
assert.match(rc3, /trigger\.addEventListener\('touchstart'[\s\S]*?trigger\.addEventListener\('touchend'/, '문서 위임이 끊긴 카카오 복귀 화면을 위한 버튼 직접 터치 경로가 없습니다.');
assert.match(rc2, /function rc2RestoreSnapshot\(snapshot\) \{[\s\S]*?daedongRebindOrderMethodsTrigger\?\.\(\)/, 'HTML 스냅샷 복원 직후 버튼 직접 이벤트를 다시 연결하지 않습니다.');
assert.match(rc3, /orderAnchor\?\.insertAdjacentHTML[\s\S]*?rc3BindOrderMethodsTrigger\(detail\);/, '가게 상세를 그린 뒤 위임 터치 표식이 연결되지 않습니다.');
assert.match(rc3, /data-rc3-inline-order-methods=[\s\S]*?hidden[\s\S]*?data-rc3-order-methods-close/, '외부 주문방법은 가게 상세 DOM 안에 처음부터 숨김 상태로 렌더링되어야 합니다.');
const detailMarkup = rc3.match(/function rc3EnhanceStoreDetail\(store\) \{[\s\S]*?\n\}/)?.[0] || '';
assert.match(detailMarkup, /<div class="detail-routes local-detail-routes"><h3 class="detail-order-store-name">\$\{escapeHtml\(store\.name\)\}<\/h3>\$\{direct\}\$\{apps\}\$\{community\}\$\{phone\}/, '가게 상호는 주문 목록의 첫 줄에서 가게바로주문·브랜드앱·지역 주문앱·전화주문보다 앞에 있어야 합니다.');
const inlineMarkup = detailMarkup.match(/data-rc3-inline-order-methods=[^\n]+/)?.[0] || '';
assert.ok(inlineMarkup, '인라인 외부 주문방법을 찾을 수 없습니다.');
assert.doesNotMatch(inlineMarkup, /선택한 가게|store\.name/, '펼친 주문방법은 가게 상호를 다시 표시하면 안 됩니다.');
assert.match(rc3Css, /\.detail-order-store-name\s*\{[\s\S]*?grid-column:\s*1\s*\/\s*-1/, '상호가 첫 주문버튼과 같은 행에 놓이면 안 됩니다.');
assert.match(rc3Css, /@media \(max-width: 520px\)\s*\{\s*\.store-detail \.local-detail-routes\s*\{\s*grid-template-columns:\s*minmax\(0, 1fr\)/, '휴대폰의 기본 주문방법은 한 줄에 하나씩 표시해야 합니다.');
const inlineOpenFunction = rc3.match(/function rc3OpenOrderMethods\(store, trigger\) \{[\s\S]*?\n\}/)?.[0] || '';
assert.match(inlineOpenFunction, /rc3SetInlineOrderMethods\(trigger, panel\.hidden\)/, '주문방법 버튼은 같은 상세 DOM의 hidden 상태만 전환해야 합니다.');
assert.doesNotMatch(inlineOpenFunction, /openModal|history\.|location\./, '주문방법 보기에서 모달·히스토리·문서를 교체하면 실기기 두 번째 터치가 다시 죽습니다.');
assert.match(finalExperience, /selector:'\[data-rc3-order-methods-close\]'[\s\S]*?daedongCloseInlineOrderMethods/, '인라인 닫기 버튼도 공용 원시 터치 경로를 사용해야 합니다.');
assert.match(finalExperience, /selector:'\[data-rc3-external-route\]'[\s\S]*?daedongActivateExternalOrderRouteFallback/, '주문앱 항목도 pointerup·touchend·click 공용 경로를 사용해야 합니다.');

assert.match(rc2, /const storeSnapshot = \[current, \.\.\.rc2ModalStack\.slice\(\)\.reverse\(\)\]\.find\(snapshot => \{[\s\S]*?\.store-detail\[data-store-id\]/, '여러 겹 주문 모달에서도 원래 가게 상세 복귀 경로를 찾지 못합니다.');
assert.match(rc2, /if \(comparedExternal\)[\s\S]*?event\.stopImmediatePropagation\(\)[\s\S]*?rc2RememberExternalReturn\(comparedExternal\)/, '외부 주문앱 이동 전에 진입 화면과 관계없이 같은 가게 복귀 상태를 저장하고 화면을 안정화해야 합니다.');
assert.doesNotMatch(rc2.match(/if \(comparedExternal\)[\s\S]*?const externalLink =/)?.[0] || '', /window\.location\.assign\(href\)/, '카카오 원본 Preview 화면을 일반 웹 주소로 교체하면 안 됩니다.');

assert.match(rc3Css, /\.rc3-order-methods-trigger\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\)\s+auto\s*!important;[\s\S]*?pointer-events:\s*auto\s*!important;[\s\S]*?touch-action:\s*manipulation;/, '다른 주문방법 버튼의 두 칸 가로 배치와 전체 터치 영역이 고정되지 않았습니다.');
assert.match(rc3Css, /\.rc3-order-methods-trigger\s*>\s*span:first-child\s*\{[\s\S]*?white-space:\s*nowrap;[\s\S]*?word-break:\s*keep-all;/, '다른 주문방법 문구의 한 줄 표시가 고정되지 않았습니다.');
assert.match(rc3Css, /\.rc3-order-methods-trigger\s*>\s*\*\s*\{[\s\S]*?pointer-events:\s*none\s*!important;/, '글자나 화살표 대신 버튼 전체가 터치를 받도록 고정되지 않았습니다.');

assert.match(browserCheck, /isMobile:\s*true/, '모바일 브라우저 조건 검사가 없습니다.');
assert.match(browserCheck, /hasTouch:\s*true/, '실제 터치 입력 조건 검사가 없습니다.');
assert.match(browserCheck, /본스치킨 미평점/, '본스치킨 회귀 검사가 없습니다.');
assert.match(browserCheck, /손수김밥 양지점/, '손수김밥 회귀 검사가 없습니다.');
assert.match(browserCheck, /trigger\.tap\(\)/, '버튼을 마우스 클릭이 아닌 실제 터치로 검사하지 않습니다.');
assert.match(browserCheck, /SM-S938N[\s\S]*KAKAOTALK/, '실제 신고 기종과 카카오 인앱 브라우저 조건이 없습니다.');
assert.match(browserCheck, /context\.waitForEvent\('page'[\s\S]*externalRoute\.tap\(\)[\s\S]*externalPage\.close\(\)[\s\S]*page\.bringToFront\(\)[\s\S]*testPreparedBeforeReturn === '1'/, '주문앱 항목 한 번의 터치로 별도 실행하고 원본 Preview 상세 DOM을 보존하는 검사가 없습니다.');
assert.match(html, /app\.js\?v=[^"\n]*stable-separated-order-return-1/, '별도 주문앱 복귀 app.js 캐시 버전이 갱신되어야 합니다.');
assert.match(finalExperience, /rc2-fixes\.js\?v=[^'\n]*stable-separated-order-return-1/, '별도 주문앱 복귀 rc2 캐시 버전이 갱신되어야 합니다.');
assert.match(html, /final-experience\.js\?v=[^"\n]*stable-separated-order-return-2/, '별도 주문앱 복귀 로더 캐시 버전이 갱신되어야 합니다.');
assert.match(finalExperience, /rc2-fixes\.js\?v=[^'\n]*direct-order-app-one-tap-1/, '한 번 선택 주문앱 직접 실행 rc2 캐시 버전이 갱신되어야 합니다.');
assert.match(finalExperience, /rc3-fixes\.js\?v=[^'\n]*direct-order-app-one-tap-1/, '한 번 선택 주문앱 직접 실행 rc3 캐시 버전이 갱신되어야 합니다.');
assert.match(html, /final-experience\.js\?v=[^"\n]*direct-order-app-one-tap-1/, '한 번 선택 주문앱 직접 실행 로더 캐시 버전이 갱신되어야 합니다.');
assert.match(finalExperience, /rc3-fixes\.js\?v=[^'\n]*keep-order-app-list-on-return-1/, '복귀 뒤 주문앱 목록 유지 rc3 캐시 버전이 갱신되어야 합니다.');
assert.match(html, /final-experience\.js\?v=[^"\n]*keep-order-app-list-on-return-1/, '복귀 뒤 주문앱 목록 유지 로더 캐시 버전이 갱신되어야 합니다.');
assert.match(browserCheck, /document\.dispatchEvent\(new Event\('visibilitychange'\)\)[\s\S]*window\.dispatchEvent\(new Event\('focus'\)\)/, '카카오 네이티브 숨김·복귀 수명주기 검사가 없습니다.');
assert.match(browserCheck, /외부 주문앱이 열린 동안 주문앱 목록을 닫지 않음[\s\S]*외부 주문앱 복귀 뒤 주문앱 목록 열린 상태 유지/, '외부 앱에서 돌아왔을 때 주문앱 목록이 열린 상태인지 검사하지 않습니다.');
assert.match(browserCheck, /returnedExternalRoute[\s\S]*data-rc3-external-route="coupang"[\s\S]*returnedExternalRoute\.tap\(\)[\s\S]*목록을 다시 열지 않고 다른 주문앱 곧바로 실행/, '외부 앱 복귀 뒤 다른 주문앱을 실제 터치로 직접 실행하는 검사가 없습니다.');
assert.match(browserCheck, /async function checkRapidRouteSwitch[\s\S]*MouseEvent\('click',[\s\S]*detail:\s*1[\s\S]*setTimeout\(resolve, 30\)[\s\S]*click\('coupang'\)[\s\S]*state\.launches\.length === 2[\s\S]*rapidPopups\.length === 2/, '빠른 모의복귀의 click-only 입력과 실제 새 창·중복 차단도 별도로 검사해야 합니다.');
assert.match(browserCheck, /document\.elementFromPoint/, '복귀 뒤 투명 가림막이 버튼을 덮는지 검사하지 않습니다.');
assert.match(browserCheck, /window\.daedongCatalogReady && typeof window\.daedongCatalogReady\.then === 'function'[\s\S]*page\.evaluate\(\(\) => window\.daedongCatalogReady\)/,
  '카탈로그 준비 Promise가 생기기 전에 검색을 시작하면 안 됩니다.');
assert.match(browserCheck, /order-methods-sheet[\s\S]*polling: 25, timeout: 3000/,
  '첫 터치 뒤 선택창 렌더링을 실제 DOM 상태로 확인해야 합니다.');
assert.match(browserCheck, /console\.log\(JSON\.stringify\(report, null, 2\)\)/,
  '브라우저 실패 원인은 CI 로그에서 바로 확인할 수 있어야 합니다.');
assert.match(previewWorkflow, /node scripts\/browser-other-order-method-touch\.mjs/, 'PR에서 주문방법 모바일 터치 검사를 실행하지 않습니다.');

assert.match(app, /const menu = toggle\.closest\('\.store-other-wrap'\)\?\.querySelector\('\.store-other-popover'\); if \(!menu\) return;/, '구형 팝업이 없는 버튼을 눌렀을 때의 안전장치가 없습니다.');
assert.match(html, /app\.js\?v=[^"\n]*other-order-method-touch-1/, 'app.js 캐시 갱신 표식이 없습니다.');
assert.match(html, /final-experience\.js\?v=[^"\n]*order-methods-return-touch-5/, 'final-experience.js 캐시 갱신 표식이 없습니다.');
assert.match(finalExperience, /rc3-fixes\.css\?v=[^'\n]*order-methods-return-touch-5/, 'rc3-fixes.css 캐시 갱신 표식이 없습니다.');
assert.match(finalExperience, /rc3-fixes\.js\?v=[^'\n]*order-methods-return-touch-5/, 'rc3-fixes.js 캐시 갱신 표식이 없습니다.');
assert.match(finalExperience, /rc3-fixes\.js\?v=[^'\n]*mobile-order-selection-ghost-2/, '주문방법 잔여 클릭 수정의 캐시 갱신 표식이 없습니다.');
assert.match(html, /final-experience\.js\?v=[^"\n]*inline-order-methods-1/, '인라인 주문방법 로더 캐시 갱신 표식이 없습니다.');
assert.match(finalExperience, /rc3-fixes\.css\?v=[^'\n]*inline-order-methods-1/, '인라인 주문방법 CSS 캐시 갱신 표식이 없습니다.');
assert.match(finalExperience, /rc3-fixes\.js\?v=[^'\n]*inline-order-methods-1/, '인라인 주문방법 스크립트 캐시 갱신 표식이 없습니다.');
assert.match(html, /final-experience\.js\?v=[^"\n]*external-route-return-touch-1/, '복귀 뒤 주문앱 항목 터치 로더 캐시 갱신 표식이 없습니다.');
assert.match(finalExperience, /rc3-fixes\.js\?v=[^'\n]*external-route-return-touch-1/, '복귀 뒤 주문앱 항목 터치 스크립트 캐시 갱신 표식이 없습니다.');

console.log('other-order-method-touch-regression: PASS');

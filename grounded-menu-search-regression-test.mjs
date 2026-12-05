import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('./store-service-info.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const matcher = source.match(/function entryMatchesQuery\(entry\) \{([\s\S]*?)\n  \}/)?.[1] || '';

assert.match(source, /function overviewIdentitySearchText\(entry\)/,
  '상호·브랜드·지점명 검색과 카테고리 검색을 분리해야 합니다.');
assert.match(source, /function overviewMenuContextText\(entry\)/,
  '메뉴 검색의 지역 문맥은 카테고리·태그와 분리해야 합니다.');
assert.match(matcher, /if \(spec && MENU_FAMILIES\.includes\(spec\)\) \{[\s\S]*const isExactFamilyQuery = compact === normalize\(spec\.key\);[\s\S]*return entry\.menuMatches\.length > 0/,
  '알려진 메뉴군 검색은 실제 메뉴 일치 근거가 있어야 합니다.');
assert.match(matcher, /if \(!isExactFamilyQuery && identityText\.includes\(compact\)\) return true;/,
  '구체적인 상호 검색만 메뉴 근거 없는 이름 일치를 허용해야 합니다.');
assert.ok(matcher.indexOf('MENU_FAMILIES.includes(spec)') < matcher.lastIndexOf('if (identityText.includes(compact)) return true'),
  '일반 메뉴명 검색은 상호의 단순 문자열 일치보다 먼저 메뉴 근거를 검사해야 합니다.');
assert.ok(matcher.indexOf('MENU_FAMILIES.includes(spec)') < matcher.indexOf('if (text.includes(compact)) return true'),
  '카테고리·태그의 문자열 일치가 메뉴 근거 검증을 우회하면 안 됩니다.');
assert.match(html, /store-service-info\.js\?v=[^"\s]*grounded-menu-search-2/);

const extract = name => {
  const start = source.indexOf(`  function ${name}(`);
  assert.notEqual(start, -1, name);
  const end = source.indexOf('\n  }', start);
  assert.notEqual(end, -1, name);
  return source.slice(start, end + '\n  }'.length);
};
const normalizer = source.slice(source.indexOf('  const normalize ='), source.indexOf(';', source.indexOf('  const normalize =')) + 1);
const families = source.slice(source.indexOf('  const MENU_FAMILIES ='), source.indexOf('  function menuSearchSpec('));
const context = vm.createContext({
  MENU_FAMILY_QUERY_MAX_LENGTH: 40,
  window: {},
  overviewQuery: '',
  overviewSearchText: entry => entry.store.name,
  overviewIdentitySearchText: entry => entry.store.name,
  overviewMenuContextText: () => '',
  menuSearchData: {stores: {}},
  menuSearchQuery: '',
});
vm.runInContext([
  normalizer, families, ...[
    'menuSearchSpec', 'menuSearchQueries', 'normalizeMenuName', 'specificMenuQuery', 'menuNameMatchesQuery',
    'menuItemMatches', 'menuMatchesForStore', 'entryMatchesQuery', 'overviewIdentityPriority'
  ].map(extract), 'function searchTextValues(value) { return value.flat(Infinity).filter(Boolean); }'
].join('\n'), context);
const store = {name: '궁전횟집'};
const title = '광어회 + 해산물 (2~3인추천)';
const exact = ['exact', title, '활어회', ''];
const related = ['related', '광어회', '활어회', 'photo.jpg'];
context.menuSearchData = {stores: {target: {i: [related, exact]}}};

for (const query of [title, `${store.name} ${title}`, '광어회 해산물', '광어회+해산물', `${store.name} 광어회 해산물`]) {
  assert.deepEqual(Array.from(context.menuSearchQueries(query)), [query, '회']);
  context.overviewQuery = context.menuSearchQuery = query;
  const matches = context.menuMatchesForStore('target', query, store);
  assert.equal(matches[0]?.name, title, 'A photograph on another item cannot displace the typed menu');
  const entry = {store, menuMatches: matches};
  assert.equal(context.entryMatchesQuery(entry), true, 'Keep the exact dish despite the remaining family context words');
  const unrelated = {store: {name: '다른 횟집'}, menuMatches: [{name: '광어회'}]};
  assert.ok(context.overviewIdentityPriority(entry) < context.overviewIdentityPriority(unrelated));
}
assert.deepEqual(Array.from(context.menuSearchQueries('회')), ['회']);
assert.deepEqual(Array.from(context.menuSearchQueries('설빙')), ['설빙', '빙수']);
const standalone = '모듬회 + 해산물';
context.menuSearchData = {stores: {target: {i: [related, ['assortment', standalone, '활어회', '']]}}};
for (const query of [standalone, '모듬회 해산물', '모듬회+해산물']) {
  assert.deepEqual(Array.from(context.menuSearchQueries(query)), [query]);
  context.overviewQuery = context.menuSearchQuery = query;
  const matches = context.menuMatchesForStore('target', query, store);
  assert.equal(matches[0]?.name, standalone, 'Menu-name matching ignores punctuation as the API does');
  assert.equal(context.entryMatchesQuery({store, menuMatches: matches}), true);
}

const bakery = {name: '베이커리 카페 힐론'};
const bakeryDish = '살구잠봉뵈르 소금빵';
context.menuSearchData = {stores: {bakery: {i: [
  ['other', '소금빵', '베이커리', 'other.jpg'],
  ['exact-bread', bakeryDish, '베이커리', ''],
]}}};
for (const query of [bakeryDish, `${bakery.name} ${bakeryDish}`, `힐론 ${bakeryDish}`, `카페 힐론 ${bakeryDish}`]) {
  context.overviewQuery = context.menuSearchQuery = query;
  const matches = context.menuMatchesForStore('bakery', query, bakery);
  assert.equal(matches[0]?.id, 'exact-bread', 'The requested dish stays first when the complete short store name is typed');
  assert.ok(context.entryMatchesQuery({store: bakery, menuMatches: matches}));
}
for (const query of ['론 살구잠봉뵈르 소금빵', '힐론 다른 빵', '다른매장 살구잠봉뵈르 소금빵']) {
  assert.equal(context.menuNameMatchesQuery(bakeryDish, bakery.name, context.normalizeMenuName(query)), false);
}
assert.match(html, /store-service-info\.js\?v=[^"\s]*menu-store-short-name-1/);

console.log('grounded menu search regression: PASS');

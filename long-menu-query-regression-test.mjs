import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = name => fs.readFileSync(new URL(name, import.meta.url), 'utf8');
const calls = [];
const storeId = '96272284ab1a7b76';
const shop = '나는 문어 타코야끼 여수여천점';
const dish = '1인 세트(타코8알+닭강정1인+음료500mL)';
const query = shop + ' ' + dish;
const sampleResult = {stores: {[storeId]: {i: [['set-1', dish, '세트 메뉴', '']]}}};
const context = vm.createContext({
  window: {setTimeout, clearTimeout},
  AbortController,
  console,
  URL,
  fetch: async url => {
    const value = new URL(url).searchParams.get('q');
    calls.push(value);
    return {ok: true, json: async () => value === query ? sampleResult : {stores: {}}};
  }
});

vm.runInContext(read('./data-api.js'), context);
const source = read('./store-service-info.js');
const boot = source.indexOf('  const ready = Promise.race(');
assert.ok(boot > 0, 'search logic must be tested before site startup');
vm.runInContext(source.slice(0, boot) + `
  window.testSearch = async (query, storeId, store) => {
    overviewQuery = query;
    await ensureMenuSearchData();
    const menuMatches = menuMatchesForStore(storeId, query, store);
    return {menuMatches, visible: entryMatchesQuery({store, menuMatches})};
  };
})();`, context);

assert.equal(query.length, 42);
const result = await context.window.testSearch(query, storeId, {name: shop});
assert.deepEqual(calls, [query], 'long search must reach the API verbatim instead of a food family');
assert.equal(result.menuMatches[0]?.name, dish, 'a store-and-dish API match must preserve the dish');
assert.equal(result.visible, true, 'the verified store-and-dish match must appear in the overlay');

await context.window.testSearch('닭강정', storeId, {name: shop});
assert.equal(calls.at(-1), '치킨', 'a short family search must keep its synonym expansion');

const api = context.window.daedongDataApi;
const atLimit = '여'.repeat(160);
await api.menuSearch(atLimit);
assert.equal(calls.at(-1), atLimit);
const callCount = calls.length;
await api.menuSearch(atLimit + '수');
await api.menuSearch('%');
assert.equal(calls.length, callCount, 'invalid requests must stay in the browser');

const html = read('./index.html');
assert.match(html, /data-api\.js\?v=[^"]*long-menu-search-1/);
assert.match(html, /store-service-info\.js\?v=[^"]*long-menu-search-1/);
console.log('Long menu query survives client, API request and storefront result filtering: PASS');

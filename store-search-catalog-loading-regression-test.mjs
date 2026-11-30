import assert from 'node:assert/strict';
import fs from 'node:fs';

const source = fs.readFileSync('store-service-info.js', 'utf8');
const app = fs.readFileSync('app.js', 'utf8');
const start = source.indexOf('  function overviewResultLabel(');
const end = source.indexOf('  function overviewMarkup()', start);
let catalogLoadState = 'loading';
let overviewQuery = '삼마';
let menuSearchState = 'idle';
const render = new Function('state', `
  let {catalogLoadState, overviewQuery, menuSearchState} = state;
  const overviewVisibleCount = 36;
  const benefitDefinitionForQuery = () => null;
  const overviewCardMarkup = entry => entry.name;
  ${source.slice(start, end)}
  return [overviewResultLabel(state.entries), overviewListMarkup(state.entries)];
`);
const search = (entries = []) => render({catalogLoadState, overviewQuery, menuSearchState, entries});

assert.equal(search()[0], '검색 중');
assert.match(search()[1], /전체 가게 목록을 불러오고 있습니다/);
assert.equal(search([{name: '삼마 문수점'}])[0], '검색 중');
assert.doesNotMatch(search([{name: '삼마 문수점'}])[1], /삼마 문수점|가게가 아직 없습니다/);
catalogLoadState = 'ready';
assert.deepEqual(search([{name: '삼마 문수점'}]), ['‘삼마’ 검색 결과 1곳', '삼마 문수점']);
assert.equal(search()[0], '‘삼마’ 검색 결과 0곳');
catalogLoadState = 'error';
assert.equal(search()[0], '전체 가게 목록을 불러오지 못했습니다');
assert.match(search()[1], /다시 불러와/);

const readyStart = source.indexOf('  const fullCatalogReady =');
const readyEnd = source.indexOf('  settleWithin(window.daedongLocationRankingReady', readyStart);
const refreshCalls = [];
const handleCatalog = new Function('catalogBootPromise', 'notify', `
  const window = {daedongCatalogReady: Promise.resolve([])};
  const settleWithin = () => Promise.resolve({status: 'timeout'});
  const refreshOverviewQueryResults = () => notify(catalogLoadState, overviewQuery);
  const refreshServiceSurfaces = () => {};
  let catalogReadyPromise;
  let catalogLoadState = 'loading';
  let overviewQuery = '삼마';
  ${source.slice(readyStart, readyEnd)}
  return refreshAfterCatalog;
`);
const refresh = (state, query) => refreshCalls.push([state, query]);
await handleCatalog(Promise.resolve(true), refresh);
await handleCatalog(Promise.resolve(false), refresh);
await handleCatalog(Promise.reject(new Error('Catalog failed')), refresh);
assert.deepEqual(refreshCalls, [['ready', '삼마'], ['error', '삼마'], ['error', '삼마']]);
assert.match(app, /return Array\.isArray\(rawStores\) && rawStores !== safeBootstrapStores/);

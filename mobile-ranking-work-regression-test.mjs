import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

function functionSource(file, name) {
  const source = fs.readFileSync(new URL(file, import.meta.url), 'utf8');
  const start = source.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, name);
  return source.slice(start, source.indexOf('\n}', start) + 2);
}

const evaluations = [];
const candidates = [
  {id: 'closed', name: '가게', rank: 3, distance: 0.1},
  {id: 'open-far', name: '나가게', rank: 0, distance: 3},
  {id: 'closing', name: '사가게', rank: 1, distance: 1},
  {id: 'open-close', name: '다가게', rank: 0, distance: 1},
];
const scope = vm.createContext({
  stores: candidates,
  storeBusinessStatusPriority(store) { evaluations.push(store.id); return store.rank; },
  fxVisible: () => true,
  fxHasCustomerAction: () => true,
  fxThemeMatch: () => true,
  fxDistance: store => store.distance,
  fxKoreanNameOrder: new Intl.Collator('ko'),
  storeHasChannel: () => false,
  rc6NearStores: () => [candidates[3], candidates[1]],
  rc6DiscoveryTier: () => 0,
  rc6PartnerTier: () => 0,
  rc6OwnershipTier: () => 0,
});
for (const [file, name] of [
  ['./app.js', 'sortStoresByBusinessStatus'],
  ['./final-experience.js', 'fxRankStores'],
  ['./rc6-fixes.js', 'rc6RankCandidatesByCustomerLocation'],
]) {
  vm.runInContext(functionSource(file, name), scope);
}

function verify(ranked, order) {
  assert.deepEqual(Array.from(ranked, item => item.id || item.store.id), order);
  assert.deepEqual(evaluations.splice(0), candidates.map(store => store.id),
    'each candidate must have its current business status computed only once per sort');
}

verify(scope.sortStoresByBusinessStatus(candidates.map(store => ({store}))),
  ['open-far', 'open-close', 'closing', 'closed']);
verify(scope.fxRankStores({kind: 'near'}), ['open-close', 'open-far', 'closing', 'closed']);
verify(scope.rc6RankCandidatesByCustomerLocation(candidates), ['open-close', 'open-far', 'closing', 'closed']);
candidates[0].rank = 0;
verify(scope.fxRankStores({kind: 'near'}), ['closed', 'open-close', 'open-far', 'closing']);

const app = fs.readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const resolverCode = app.slice(app.indexOf('class PhotoResolver {'), app.indexOf('function placeholderMarkup('));
let pathChecks = 0;
const resolverScope = vm.createContext({
  normalize: value => String(value).toLowerCase().replace(/[\s·&()\-_/.,]/g, ''),
  isKnownBlankDetailPhotoPath: () => { pathChecks++; return false; },
  isOfficialStorePlaceholderImage: () => false,
  isQuarantinedCollectedPhoto: () => false,
});
const resolver = vm.runInContext(resolverCode + '\nnew PhotoResolver(null, {blockedPathKeywords: ["영수증"]});', resolverScope);
const photo = 'assets/storefood.webp';
assert.equal(resolver.validPath(photo, {name: '음식점'}), true);
assert.equal(resolver.validPath(photo, {name: '음식점'}), true);
assert.equal(pathChecks, 1, 'the same static path and names should only need validation once');
assert.equal(resolver.validPath(photo, {name: '음식점', realBusinessName: '영수증'}), false);
assert.equal(resolver.validPath(photo, {name: '음식점'}), true);
assert.equal(pathChecks, 2, 'name-based filtering must be recomputed when the name changes');
console.log('PASS recommendation ordering, current status and safe photo path reuse');

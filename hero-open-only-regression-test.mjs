import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const app = fs.readFileSync('app.js', 'utf8');
const rc6 = fs.readFileSync('rc6-fixes.js', 'utf8');
const css = fs.readFileSync('rc6-fixes.css', 'utf8');
const finalExperience = fs.readFileSync('final-experience.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
const regionBoot = fs.readFileSync('region-boot.js', 'utf8');

const baseHero = app.slice(app.indexOf('function renderHero()'), app.indexOf('function renderPromos()'));
assert.match(baseHero, /data-hero-placeholder/);
assert.match(baseHero, /hero\.hidden = false/);
assert.match(baseHero, /hero\.setAttribute\('aria-busy', 'true'\)/);
assert.doesNotMatch(baseHero, /HERO_BANNERS\.map/);

assert.doesNotMatch(rc6, /rc6HeroStoreIsOpen/);
assert.match(rc6, /const RC6_HERO_LOW_FEE_CHANNEL_KEYS=\['direct','ondongne','mukkebi','ddangyo','phone'\];/);
assert.match(rc6, /function rc6HeroRequiredChannelKeys\(\)/);
assert.match(rc6, /return !serviceButton\?\.disabled/);
assert.match(rc6, /function rc6HeroHasRequiredChannels\(store, required=rc6HeroRequiredChannelKeys\(\)\)\{\s*return required\.every\(key=>storeHasChannel\(store,key\)\);/);
assert.match(rc6, /const required=rc6HeroRequiredChannelKeys\(\);\s*const candidates=stores\.filter\(store=>fxVisible\(store\).*rc6HeroHasRequiredChannels\(store,required\)/);
assert.match(rc6, /function rc6HeroOrderFooter\(store\)/);
assert.match(rc6, /fxBrandByStore\.get\(String\(store\.id\)\)/);
assert.match(rc6, /class="rc6-hero-order-footer"/);
assert.match(rc6, /function rc6HeroSpecialFooter\(\)/);
assert.match(rc6, /여수 지역 소식 · 자세히 보기/);
assert.match(rc6, /class="rc6-hero-order-method"/);
const allMethods = ['direct', 'ondongne', 'mukkebi', 'ddangyo', 'phone'];
const externalMethods = ['yogiyo', 'coupang', 'baemin'];
const disabledMethods = new Set();
let controlQueries = 0;
const heroContext = vm.createContext({
  document: {querySelector: selector => { controlQueries++; return {disabled: disabledMethods.has(selector.split('"')[1])}; }},
  storeHasChannel: (store, key) => store.channels.includes(key),
  APP_META: Object.fromEntries([...allMethods, ...externalMethods].map(key => [key, {label: key}])),
  EXTERNAL_APP_KEYS: externalMethods,
  fxBrandByStore: new Map(),
  appIcon: () => '',
  escapeHtml: value => value
});
const channelRules = rc6.match(/^const RC6_HERO_(?:LOW_FEE|REQUIRED)_CHANNEL_KEYS=.*$/gm);
assert.equal(channelRules?.length, 2);
const eligibility = rc6.slice(rc6.indexOf('function rc6HeroEnabledChannelKeys()'), rc6.indexOf('function rc6HeroSpecialFooter()'));
vm.runInContext(channelRules.join('\n') + '\n' + eligibility, heroContext);
const localStore = {id: 'local', channels: ['mukkebi', 'ddangyo', 'phone']};
assert.equal(heroContext.rc6HeroHasRequiredChannels(localStore), true);
assert.doesNotMatch(heroContext.rc6HeroOrderFooter(localStore), /direct|ondongne/);
assert.doesNotMatch(heroContext.rc6HeroOrderFooter(localStore), /order-app-icons/);
const withExternal = heroContext.rc6HeroOrderFooter({
  id: 'external',
  channels: ['mukkebi', 'ddangyo', 'phone', 'baemin', 'yogiyo']
});
assert.match(withExternal, /<b>mukkebi<\/b>.*<b>ddangyo<\/b>.*<b>phone<\/b>.*yogiyo\.png.*<b>yogiyo<\/b>.*baemin\.png.*<b>baemin<\/b>/);
assert.doesNotMatch(withExternal, /coupang/);
assert.match(withExternal, /--rc6-mobile-order-count:3/);
const registeredStore = {id: 'registered', channels: allMethods};
assert.match(heroContext.rc6HeroOrderFooter(registeredStore), /<b>direct<\/b>.*<b>ondongne<\/b>/);
assert.equal(heroContext.rc6HeroHasRequiredChannels({channels: []}), false);
assert.equal(heroContext.rc6HeroHasRequiredChannels({channels: ['mukkebi', 'phone']}), false);
disabledMethods.add('ddangyo');
assert.equal(heroContext.rc6HeroHasRequiredChannels({channels: ['mukkebi', 'phone']}), true);
assert.doesNotMatch(heroContext.rc6HeroOrderFooter(registeredStore), /<b>ddangyo<\/b>/);
Object.assign(heroContext, {
  stores: Array.from({length: 100}, (_, i) => ({...localStore, id: String(i)})),
  rc6StaticHeroBannersByStore: () => new Map(), fxVisible: () => true,
  rc6RainMode: 'normal', rc6OwnershipTier: () => 0,
  rc6ApplyRainExposure: (list, limit) => list.slice(0, limit),
  rc6RankCandidatesByCustomerLocation: list => list, RC6_DAILY_STORE_HERO_LIMIT: 12,
  fxPhoto: () => 'example.webp'
});
const managedHero = rc6.slice(rc6.indexOf('function rc6ManagedStoreHeroEntries()'), rc6.indexOf('function rc6CampaignStoreById('));
vm.runInContext(managedHero, heroContext);
controlQueries = 0;
assert.equal(heroContext.rc6ManagedStoreHeroEntries().length, 12);
assert.equal(controlQueries, allMethods.length, 'Read the order controls once for a banner candidate batch.');
assert.match(rc6, /<b>\$\{escapeHtml\(item\.label\)\}<\/b>/);
assert.match(css, /\.rc6-hero-order-footer/);
assert.match(css, /\.rc6-hero-info-footer/);
assert.match(css, /\.rc6-hero-order-method/);
assert.doesNotMatch(css, /\.rc6-hero-creative-icons/);
assert.match(rc6, /function rc6HeroEntries\(\)[\s\S]*return rc6InterleaveHeroEntries\(rc6DailyHeroOrder\(rc6ManagedStoreHeroEntries\(\)\),rc6SpecialHeroEntries\(\)\);/);
assert.match(rc6, /hero\.hidden=false/);
assert.match(rc6, /fetchpriority="high"/);
assert.match(rc6, /firstImage\.addEventListener\('load',finishLoading/);
assert.match(rc6, /if\(!entries\.length\)[\s\S]*data-hero-placeholder/);
assert.match(rc6, /if\(!entries\.length\)[\s\S]*rc6HeroRenderKey=''/);
assert.doesNotMatch(rc6, /rankedStore\?\.proximityLabel/);
assert.doesNotMatch(rc6, /<small>\$\{escapeHtml\(proximity\)\}<\/small>/);
assert.match(css, /\.hero \.carousel-arrow\{display:none!important\}/);

assert.match(html, /app\.js\?v=[^"\n]*hero-open-only-1/);
assert.match(html, /<section class="hero"[^>]*aria-busy="true"/);
assert.match(html, /data-hero-placeholder/);
assert.match(regionBoot, /link\.fetchPriority = priority/);
assert.match(html, /final-experience\.js\?v=[^"\n]*hero-open-only-clean-controls-1/);
assert.match(html, /rc6-fixes\.css\?v=[^"\n]*hero-clean-controls-1/);
assert.match(finalExperience, /rc6-fixes\.js\?v=[^'\n]*hero-open-only-1[^'\n]*hero-area-label-removed-1/);
assert.match(finalExperience, /rc6-fixes\.js\?v=[^'\n]*hero-stable-height-1/);
assert.match(finalExperience, /rc6-fixes\.js\?v=[^'\n]*keep-placeholder-1/);
assert.match(html, /final-experience\.js\?v=[^"\n]*keep-placeholder-1/);
assert.match(html, /final-experience\.js\?v=[^"\n]*manual-carousels-1/);
assert.match(finalExperience, /rc6-fixes\.css\?v=[^'\n]*hero-clean-controls-1/);

console.log('hero-open-only-regression-test: pass');

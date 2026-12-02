import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const app = fs.readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const rc2 = fs.readFileSync(new URL('./rc2-fixes.js', import.meta.url), 'utf8');
const intents = app.slice(
  app.indexOf('const ANDROID_ROUTE_PACKAGES'),
  app.indexOf('async function launchMobileRoute')
);
const compare = rc2.slice(
  rc2.indexOf('async function rc2LaunchComparedExternal'),
  rc2.indexOf('function rc2SnapshotKeepsInlineOrderMethodsOpen')
);
const assigned = [];
const opened = [];
const navigator = {userAgent: 'Mozilla/5.0 (Linux; Android 14)'};
const location = {href: 'https://daedongmap.com/?store=d9df32eb55eb1b89', assign: url => assigned.push(url)};
const context = vm.createContext({
  URL,
  navigator,
  location,
  isAndroidBrowser: () => navigator.userAgent.includes('Android'),
  isKakaoInAppBrowser: () => false,
  window: {location, open: (...args) => opened.push(args)},
});
vm.runInContext(intents + '\n' + compare, context);
const order = {dataset: {rc3ExternalRoute: 'baemin'}};
const short = 'https://s.baemin.com/y3000MZCYXj75';
await context.rc2LaunchComparedExternal(order, short);
assert.equal(
  assigned[0],
  'intent://www.baemin.com/shopDetail?shopDetail_shopNo=14508282#Intent;scheme=https;' +
    'action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;' +
    'package=com.sampleapp;S.browser_fallback_url=' + encodeURIComponent(short) + ';end;'
);
assert.equal(opened.length, 0);

const direct = 'https://www.baemin.com/shopDetail?shopDetail_shopNo=14751869';
assert.match(context.androidPackageIntent('baemin', direct), /^intent:\/\/www\.baemin\.com\/shopDetail\?shopDetail_shopNo=14751869#/);
assert.equal(context.androidPackageIntent('baemin', direct + '&shopDetail_shopNo=14508282'), '');
assert.equal(context.androidPackageIntent('baemin', 'https://www.baemin.com.evil.test/shopDetail?shopDetail_shopNo=14508282'), '');
const unknown = 'https://s.baemin.com/unverified';
await context.rc2LaunchComparedExternal(order, unknown);
assert.deepEqual(opened[0], [unknown, '_blank', 'noopener']);
assert.equal(assigned.length, 1);

navigator.userAgent = 'Mozilla/5.0 (Windows NT 10.0)';
await context.rc2LaunchComparedExternal(order, short);
assert.deepEqual(opened[1], [short, '_blank', 'noopener']);
assert.equal(assigned.length, 1);
console.log('PASS: Android Baemin launches the verified consumer storefront and retains the web route as fallback');

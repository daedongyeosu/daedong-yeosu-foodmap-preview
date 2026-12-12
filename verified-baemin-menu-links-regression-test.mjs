import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const app = fs.readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const source = fs.readFileSync(new URL('./baemin-menu-order-links.js', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const intents = app.slice(app.indexOf('const ANDROID_ROUTE_PACKAGES'), app.indexOf('async function launchMobileRoute'));
const context = vm.createContext({
  window: {}, URL, URLSearchParams, location: {href: 'https://daedongmap.com/'},
  isAndroidBrowser: () => true
});
vm.runInContext(source + '\n' + intents, context);
const href = context.window.daedongBaeminSelectedMenus.href;
const registered = JSON.parse(source.slice(source.indexOf('const stores = ') + 'const stores = '.length, source.indexOf(';\n\n  function menuName')));
assert.equal(Object.values(registered).reduce((total, store) => total + Object.keys(store.menus).length, 0), 4098);
for (const [storeId, record] of Object.entries(registered)) {
  const storefront = record.baeminStoreUrl;
  for (const [id, {name, links}] of Object.entries(record.menus)) {
    assert.equal(href(storeId, {id, name}, storefront), links.baemin);
    assert.equal(href(storeId, {id: 'projected-id', name, __sourceIds: [id]}, storefront), links.baemin);
    assert.equal(href(storeId, {id, name: '다른 메뉴'}, storefront), '');
    assert.equal(href(storeId, {id, name}, 'https://s.baemin.com/different'), '');
    assert.equal(href('0000000000000000', {id, name}, storefront), '');
    assert.equal(href(storeId, null, storefront), '');

    const link = new URL(links.baemin);
    const intent = context.androidPackageIntent('baemin', links.baemin);
    assert.match(intent, /^intent:\/\/home\/menuDetail\?/);
    const target = new URL(intent.split('#')[0].replace('intent:', 'https:'));
    for (const key of ['shopDetail_shopNo','menuDetail_shopNo','menuDetail_menuNo']) {
      assert.equal(target.searchParams.get(key), link.searchParams.get(key));
    }
    assert.ok(intent.includes('package=com.sampleapp;'));
    assert.ok(intent.includes('S.browser_fallback_url=' + encodeURIComponent(links.baemin)));
  }
}
const sample = registered.e5e7f54b55792418.menus['reviewed-store-77908f53a7c5502e'].links.baemin;
assert.equal(context.androidPackageIntent('baemin', sample + '&menuDetail_menuNo=1'), '');
assert.equal(context.androidPackageIntent('baemin', sample.replace('www.baemin.com','www.baemin.com.invalid')), '');
assert.equal(context.androidPackageIntent('baemin', sample.replace(/menuDetail_shopNo=\d+/,'menuDetail_shopNo=1')), '');
console.log('PASS: 4098 verified Baemin menu links, exact store and menu matching, Android app and browser fallback');

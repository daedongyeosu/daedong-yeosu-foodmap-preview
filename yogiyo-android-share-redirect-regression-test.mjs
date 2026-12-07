import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync('app.js', 'utf8');
const intentCode = source.match(/function androidPackageIntent\(key, href\) \{[\s\S]*?\n\}/)?.[0];
const launchCode = source.match(/async function launchMobileRoute\(key, href\) \{[\s\S]*?\n\}/)?.[0];
assert.ok(intentCode && launchCode);
const navigations = [];
const context = {
  URL,
  isAndroidBrowser: () => true,
  kakaoPreviewFallbackUrl: () => '',
  ANDROID_ROUTE_PACKAGES: {yogiyo: 'com.fineapp.yogiyo'},
  window: {location: {assign: url => navigations.push(url)}},
  location: {href: 'https://preview.daedongmap.com/'}
};
vm.createContext(context);
vm.runInContext(intentCode + '\n' + launchCode, context);
const officialShare = 'https://ws.yogiyo.co.kr/exampleShare9';
const directDestination = 'https://yogiyo.airbridge.io/push.page/vendor_detail?shop_id=12&https_deeplink=true';
await context.launchMobileRoute('yogiyo', officialShare);
await context.launchMobileRoute('yogiyo', directDestination);
assert.equal(navigations[0], officialShare);
assert.match(navigations[1], /^intent:\/\/yogiyo\.airbridge\.io\/push\.page\/vendor_detail\?/);
assert.match(navigations[1], /package=com\.fineapp\.yogiyo/);
assert.match(fs.readFileSync('index.html','utf8'), /app\.js\?v=[^"]*-yogiyo-share-redirect-1(?:-[^"]*)?"/);
console.log('Yogiyo Android share redirects: PASS');

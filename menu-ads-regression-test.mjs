import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {menuFooterAd} from './scripts/menu-ad.mjs';
import {renderMenu} from './scripts/build-search-menus.mjs';
import {comparisons} from './scripts/compare-search.mjs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const publisher = 'pub-7063102557424388';
assert.equal(read('ads.txt').trim(), 'google.com, '+publisher+', DIRECT, f08c47fec0942fa0');
const base = 'https://daedongmap.com';
const paths = ['/menus/0123456789abcdef/', '/compare/dish-0123456789ab/', '/compare/local-abcdef012345/'];
for (const path of paths) {
  const page = {url:base+path, preview:false, count:3};
  assert.equal(menuFooterAd(page), '');
  assert.equal(menuFooterAd({...page, preview:true}, true), '');
  assert.equal(menuFooterAd({...page, preview:undefined}, true), '');
  assert.equal(menuFooterAd({...page, count:path.startsWith('/menus/') ? 2 : 1}, true), '');
  // Inspect strings only, never load a live ad during tests.
  const ad = menuFooterAd(page, true);
  for (const part of ['aria-label="광고"', 'class="adsbygoogle"', 'data-ad-client="ca-'+publisher+'"',
    'data-ad-slot="4130539319"', 'data-full-width-responsive="true"', 'data-ad-format="auto"',
    'adsbygoogle.js?client=ca-'+publisher, '.push({})']) assert.equal(ad.split(part).length, 2, part);
}
for (const url of ['https://preview.daedongmap.com'+paths[0], ...['/', '/menus/', '/compare/', '/compare/order/',
  '/compare/travel/', '/s/', '/privacy/', paths[0]+'order/', paths[1]+'?order=1'].map(path=>base+path)]) {
  assert.equal(menuFooterAd({url, preview:false, count:100}, true), '', url);
}

const shops = [1,2,3].map(i=>({
  store:{id:String(i).padStart(16,'0'), district:'학동', name:'분식'+i, category:'한식'},
  items:['김치찌개','된장찌개','순두부찌개'].map((name,j)=>({name,anchor:String(j).padStart(14,'0'),
    offers:[{label:'배민',amount:'10,000원',checked:'2026. 12. 1.'}]}))
}));
const policy = read('privacy/index.html');
assert(policy.includes('Google AdSense 광고를 게재하지 않습니다') && policy.includes('지도와 주문 화면'));
const dormant = html => assert.doesNotMatch(html,/adsbygoogle|pagead2\.googlesyndication|data-ad-slot|aria-label="광고"/);
for (const preview of [true,false]) {
  const {store,items} = shops[0];
  for (const legacy of [false,true]) dormant(renderMenu(store,items,'2026-12-26',preview,legacy));
  const pages = comparisons(shops,preview);
  assert([...pages.keys()].some(slug=>slug.startsWith('dish-')));
  for (const html of pages.values()) dormant(html);
}
for (const html of [policy,read('index.html')]) assert.doesNotMatch(html,/adsbygoogle|pagead2\.googlesyndication|data-ad-slot/);
console.log('PASS menu ad seller, placement and pending review protections');

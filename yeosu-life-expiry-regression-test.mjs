import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const data = src.slice(src.indexOf('const YEOSU_LIFE_CATEGORIES'), src.indexOf('const CHAK_ANDROID_URL'));
const {items, active, categories} = vm.runInNewContext(data + '\n({items: YEOSU_LIFE_NEWS, active: activeYeosuLifeNews, categories: YEOSU_LIFE_CATEGORIES})');
assert.equal(items.length, new Set(items.map(item => item.id)).size);
assert(items.length > 0);
for (const item of items) {
  assert(categories.includes(item.category));
  assert.match(item.url, /^https:\/\//);
  if (!item.expiresAt) continue;
  assert.match(item.expiresAt, /\+09:00$/);
  const end = Date.parse(item.expiresAt);
  assert(active(end - 1).includes(item));
  assert(!active(end).includes(item));
}
assert.doesNotMatch(src, /mukkebi-island-coupon|chak-special-202609/);
console.log('yeosu-life-expiry: PASS');

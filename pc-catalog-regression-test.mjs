import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
const src = read('store-menu-preview.js');
const slice = (a, b) => src.slice(src.indexOf('function ' + a + '('), src.indexOf('function ' + b + '('));
const ctx = vm.createContext({
  channelUrl: ch => ch?.url, menuPriceChannels: store => store.channels,
  menuPriceFormatter: new Intl.NumberFormat('ko-KR'), menuPriceDateFormatter: new Intl.DateTimeFormat('ko-KR')
});
vm.runInContext(slice('appendReviewedMenuAdditions', 'menuOrderLinkName') + slice('formattedMenuAppPrice', 'knownProductionMenuLinks'), ctx);
const index = JSON.parse(read('data/menu-order-links/index.json'));
assert.ok(index.storesWithReviewedMenus.length);
let count = 0;
for (const id of index.storesWithReviewedMenus) {
  assert.ok(index.storesWithPrices.includes(id));
  const prices = JSON.parse(read('data/menu-order-prices/' + id + '.json'));
  assert.equal(prices.storeId, id);
  const channels = {};
  const entries = new Map();
  for (const [app, key] of prices.verifiedMenuAdditions) {
    const source = [prices.catalogPrices, prices.listingStart]
      .map(group => group?.[app]).find(group => group?.items?.[key]);
    assert.ok(source?.storeUrl);
    channels[app] = {url: source.storeUrl};
    entries.set(key, app);
  }
  const store = {id, channels}, original = {items: []};
  const append = ctx.appendReviewedMenuAdditions;
  assert.equal(append(original, {...store, id: 'wrong'}, prices), original);
  assert.equal(append(original, {id, channels: {}}, prices), original);
  const result = append(original, store, prices);
  assert.equal(result.items.length, prices.verifiedMenuAdditions.length);
  assert.equal(append(result, store, prices), result);
  for (const item of result.items) {
    const app = entries.get(item.id);
    const quote = ctx.menuAppPrice(prices, app, '', item, channels[app], true);
    assert.ok(quote.checked && quote.amount);
    assert.equal(quote.amount.endsWith('부터'), app === 'yogiyo');
    assert.equal(ctx.menuAppPrice(prices, app, '', item, {url: 'wrong'}, true).amount, undefined);
    assert.equal(ctx.menuAppPrice(prices, app, '', {...item, name: 'changed'}, channels[app], true).amount, undefined);
    if (app === 'yogiyo') assert.equal(ctx.menuAppPrice(prices, app, '', item, channels[app]).amount, undefined);
    count++;
  }
}
console.log('Verified menu additions', count);

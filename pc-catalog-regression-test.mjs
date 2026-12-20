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
let count = 0, crossAppOffers = 0;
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
  for (const [app, group] of Object.entries(prices.catalogPrices ?? {})) {
    channels[app] = {url: group.storeUrl};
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
    if (!count) {
      const extra = {name: item.name, id: 'coupang-verified-123-456'};
      const merged = append({items: [extra]}, store, prices);
      const card = merged.items[0];
      assert.equal(card.id, extra.id);
      assert.deepEqual([...card.__sourceIds], [extra.id, item.id]);
      assert.equal(ctx.menuAppPrice(prices, app, '', card, channels[app], true).amount, quote.amount);
      assert.equal(append(merged, store, prices), merged);
      const family = {...extra, id: 'group', __variants: [{id: 'large', name: item.name + ' L'}]};
      const separate = append({items: [family]}, store, prices);
      assert.ok(separate.items.some(row => row.id === item.id));
    }
    // A newly discovered dish may carry independently verified prices from other apps.
    for (const [other, data] of Object.entries(prices.catalogPrices ?? {})) {
      if (app === other || !data.items[item.id]) continue;
      const offer = ctx.menuAppPrice(prices, other, '', item, channels[other], true);
      assert.ok(offer.checked);
      assert.equal(offer.amount, ctx.formatMenuAppAmount(data.items[item.id].amount));
      assert.equal(ctx.menuAppPrice(prices, other, '', item, channels[app], true).amount, undefined);
      crossAppOffers++;
    }
    count++;
  }
}
assert.ok(crossAppOffers > 0);
console.log('Verified menu additions', count, 'secondary offers', crossAppOffers);

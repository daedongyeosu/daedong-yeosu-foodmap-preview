import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const app = await readFile('app.js', 'utf8');
const runtime = await readFile('data-api-runtime.js', 'utf8');
const render = vm.runInNewContext(
  app.slice(app.indexOf('function nativeStoreInformation('), app.indexOf('function storeRouteIsBlocked(')) + '\nnativeStoreInformation',
  {
    escapeHtml: value => String(value).replaceAll('&', '&amp;'),
    routeFor: (store, key) => store.routes?.find(route => route.key === key),
  },
);

test('business inquiry opens a dedicated telephone link without an ordering control', () => {
  const html = render({inquiryPhone: '050712341234'});
  assert.match(html, /data-store-inquiry-phone href="tel:050712341234"/);
  assert.match(html, /매장 문의/);
  assert.doesNotMatch(html, /전화주문|data-route-key/);
  assert.equal(render({inquiryPhone: '0611234567', phone: '061-123-4567'}), '');
  assert.equal(render({inquiryPhone: '0611234567', routes: [{key: 'phone', url: 'tel:0611234567'}]}), '');
  assert.equal(render({inquiryPhone: 'javascript:alert(1)'}), '');
  assert.match(render({nativeDescription: 'coffee & cake', inquiryPhone: '0611234567'}), /coffee &amp; cake/);
});

test('detail enrichment uses only the primary storefront inquiry contact', async () => {
  const primaryId = 'a'.repeat(16);
  const aliasId = 'b'.repeat(16);
  const primaryRoute = {key: 'baemin', url: 'https://www.baemin.com/shopDetail'};
  let inquiryPhone = '0611234567';
  const window = {
    daedongDataApi: {
      detail(id) {
        return Promise.resolve(id === primaryId
          ? {id, name: '가게', inquiryPhone, routes: [primaryRoute]}
          : {id, name: '가게', inquiryPhone: '0619876543', routes: []});
      },
    },
  };
  vm.runInNewContext(runtime, {window, URL});
  const freshStore = () => ({id: primaryId, name: '가게', mergedStoreIds: [aliasId], channelKeys: ['baemin']});
  const first = await window.daedongSecureStoreDetail.enrich(freshStore(), raw => raw);
  assert.equal(first.inquiryPhone, inquiryPhone);
  assert.equal(first.routes.length, 1);
  assert.equal(first.routes[0], primaryRoute);
  inquiryPhone = '';
  const second = await window.daedongSecureStoreDetail.enrich(freshStore(), raw => raw);
  assert.equal(second.inquiryPhone, '');
});

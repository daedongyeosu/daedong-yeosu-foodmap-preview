import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const deps = process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const {chromium} = await import(deps
  ? pathToFileURL(path.join(deps, 'playwright/index.mjs')).href
  : 'playwright');
const base = process.env.BASE_URL || 'https://preview.daedongmap.com/';
const storeId = 'b285c40f90621c5c';
const hours = '오늘 12:00–23:30';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.BROWSER_EXECUTABLE || undefined
});

try {
  const context = await browser.newContext({
    viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true,
    locale: 'ko-KR', serviceWorkers: 'block'
  });
  await context.addInitScript(() => {
    sessionStorage.setItem('daedongCommunityIntroPlayedV4', '1');
    sessionStorage.setItem('daedongMukkebiIslandExpoEventSeenSessionV1', '1');
  });
  if (process.env.LOCAL_OVERRIDE === '1') {
    await context.route(new URL('/**', base).href, route => {
      const name = decodeURIComponent(new URL(route.request().url()).pathname).slice(1) || 'index.html';
      const file = path.resolve(root, name);
      if (path.relative(root, file).startsWith('..') || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        return route.continue();
      }
      return route.fulfill({path: file});
    });
  }
  await context.route('**/api/events', route => route.fulfill({status: 204, body: ''}));
  await context.route('**/*posthog.com/**', route => route.abort());
  let releaseAggregate;
  const aggregateGate = new Promise(resolve => { releaseAggregate = resolve; });
  await context.route('**/api/services', async route => {
    await aggregateGate;
    await route.continue();
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(new URL(`?hero=${storeId}&qa=detail-order-summary`, base).href,
    {waitUntil: 'domcontentloaded'});
  const detail = page.locator(`#modalContent .store-detail[data-store-id="${storeId}"]:not(.store-detail-loading)`);
  await detail.waitFor({timeout: 35000});
  const summary = detail.locator('[data-store-service-top-status]');
  await summary.waitFor();
  console.log('QR before bulk services:', (await summary.innerText()).replace(/\n/g, ' / '));
  assert.match(await summary.innerText(), new RegExp(hours), 'Direct detail must use its confirmed hours before bulk services load');
  assert.match(await summary.innerText(), /포장\s*확인 필요/);
  assert.match(await summary.innerText(), /배달\s*확인 필요/);
  const orderHeading = detail.getByRole('heading', {name: '주문 방법', exact: true});
  const localRoutes = detail.locator('.local-detail-routes');
  await orderHeading.waitFor();
  assert.match(await localRoutes.innerText(), /먹깨비/);
  assert.match(await localRoutes.innerText(), /땡겨요/);
  assert.match(await localRoutes.innerText(), /전화주문/);
  const firstOrderRoute = localRoutes.locator('.detail-route').first();
  const positions = await Promise.all([summary.boundingBox(), orderHeading.boundingBox(), firstOrderRoute.boundingBox()]);
  assert.ok(positions[0].y < positions[1].y && positions[1].y < positions[2].y);
  const phone = await localRoutes.getByText('전화주문', {exact: true}).boundingBox();
  assert.ok(phone && phone.y + phone.height < 844, 'Phone ordering is visible in the initial viewport');
  if (process.env.REPORT_DIR) {
    fs.mkdirSync(process.env.REPORT_DIR, {recursive: true});
    await page.screenshot({path: path.join(process.env.REPORT_DIR, 'bhc-detail-mobile.png')});
  }
  releaseAggregate();
  const searchPage = await context.newPage();
  searchPage.on('pageerror', error => errors.push(error.message));
  await searchPage.goto(new URL('?qa=detail-order-summary-finder', base).href, {waitUntil: 'domcontentloaded'});
  await searchPage.locator('#heroTrack [data-hero-index]').first().waitFor({timeout: 20000});
  await searchPage.waitForFunction(() => window.daedongStoreServiceInfo);
  await searchPage.evaluate(async () => {
    await window.daedongStoreServiceInfo.ready;
    await catalogBootPromise;
    window.daedongStoreServiceInfo.showOverview(null, {query: '뿌링클'});
  });
  const result = searchPage.locator(`[data-store-service-store-id="${storeId}"]`).first();
  await result.waitFor({timeout: 18000}).catch(async error => {
    const report = await searchPage.locator('.store-service-overview-result').textContent({timeout: 500}).catch(() => '');
    console.error('Finder state:', report || 'finder closed');
    throw error;
  });
  const searchHours = await result.locator('.store-service-overview-card-main small').innerText();
  assert.equal(searchHours.split(' · ').at(-1), hours);
  await result.tap();
  const searchDetail = searchPage.locator(`#modalContent .store-detail[data-store-id="${storeId}"]:not(.store-detail-loading)`);
  const searchSummary = searchDetail.locator('[data-store-service-top-status]');
  await searchSummary.waitFor();
  assert.match(await searchSummary.innerText(), new RegExp(hours));
  assert.equal(await searchDetail.locator('.store-service-status').count(), 1, 'Duplicate hours status');
  await searchPage.goBack();
  await result.waitFor({timeout: 5000});
  assert.equal(await searchPage.locator('[data-store-service-query]').inputValue(), '뿌링클');
  assert.deepEqual(errors, []);
  console.log('BHC search and detail agree at 390×844:', hours);
} finally {
  await browser.close();
}

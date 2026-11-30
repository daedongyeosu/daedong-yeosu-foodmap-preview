import assert from 'node:assert/strict';
import fs from 'node:fs';

const manifest = JSON.parse(fs.readFileSync(new URL('./data/photo-manifest.json', import.meta.url), 'utf8'));
const entries = manifest.entries.filter(entry => entry.storeId === 'da8665eac406cc04');
const imageRoot = 'https://dwdwaxgahvp6i.cloudfront.net/shbimg/biz/img/2022/11/';
const expectedGallery = [
  '54d94a91-bd47-4dd3-888d-af56681e5420.jpg',
  '5a9994c3-3bde-4d59-be18-b6fcd79c9189.jpg',
  '0e4ffd58-f02e-4179-86bb-5a20a89f6050.jpg'
].map(name => imageRoot + name);

assert.equal(entries.length, 1, 'the public photo manifest must have one Alice Story Coffee entry');
const [entry] = entries;
assert.equal(entry.src, expectedGallery[0], 'the current Ddangyo cover must be the first store photo');
assert.deepEqual(entry.additionalSrcs, [], 'older photos must not precede the current store gallery');
assert.deepEqual(entry.gallery, expectedGallery);
assert.equal(entry.source, 'ddangyo-store-gallery-1364511');
assert.equal(entry.blocked, false);

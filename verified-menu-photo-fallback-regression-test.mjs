import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs';

const app = fs.readFileSync('app.js', 'utf8');
const manifest = JSON.parse(fs.readFileSync('data/photo-manifest.json', 'utf8'));
const resolverSource = app.slice(app.indexOf('class PhotoResolver {'), app.indexOf('function placeholderMarkup('));
const PhotoResolver = new Function('normalize', `${resolverSource}; return PhotoResolver;`)(value =>
  String(value || '').toLowerCase()
);
PhotoResolver.prototype.usablePaths = paths => [...new Set(paths.filter(Boolean))];

const restoredStoreId = 'cac90e58ea4054ee';
const withoutPhoto = {id: restoredStoreId, name: 'Hi-프릇'};
const resolver = new PhotoResolver(manifest, {allowedClassifications: ['food']});
const restored = manifest.verifiedMenuFallbacks[restoredStoreId];
const mobilePhotoSource = app.slice(app.indexOf('function mobilePhotoPath('), app.indexOf('let deferredPhotoObserver'));
const mobilePhotoPath = new Function('MOBILE_PHOTO_SUFFIX', `${mobilePhotoSource}; return mobilePhotoPath;`)('.mobile.webp');

assert.ok(restored.length, '검수한 Hi-프릇 메뉴 사진이 있어야 합니다.');
assert.equal(mobilePhotoPath(restored[0]), restored[0]);
assert.equal(mobilePhotoPath('assets/store-photos/existing.jpg'), 'assets/store-photos/existing.mobile.webp');
assert.equal(resolver.resolve(withoutPhoto).src, restored[0]);
assert.equal(resolver.resolve({id: 'other-store', name: withoutPhoto.name}), null);
assert.equal(resolver.resolve({...withoutPhoto, legacyImages: ['existing-cover.jpg']}).src, 'existing-cover.jpg');
assert.equal(resolver.resolve({...withoutPhoto, __menuPhotoFallbacks: ['current-menu.jpg']}).src, 'current-menu.jpg');
assert.equal(new PhotoResolver({
  ...manifest,
  entries: [{storeId: restoredStoreId, source: 'notion', src: 'existing-approved.jpg'}]
}, {}).resolve(withoutPhoto).src, 'existing-approved.jpg');

const usedImages = new Set();
for (const [id, paths] of Object.entries(manifest.verifiedMenuFallbacks)) {
  assert.match(id, /^[a-f0-9]{16}$/);
  assert.ok(paths.length >= 1 && paths.length <= 3);
  assert.equal(paths.length, new Set(paths).size);
  for (const path of paths) {
    assert.match(path, new RegExp(`^assets/reviewed-menu-photos/${id}/[a-f0-9]{24}\\.(?:jpg|webp|png)$`));
    const digest = createHash('sha256').update(fs.readFileSync(path)).digest('hex');
    assert.ok(!usedImages.has(digest), `Repeated image content: ${path}`);
    usedImages.add(digest);
  }
}

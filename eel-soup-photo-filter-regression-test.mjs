import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const app = readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const policy = JSON.parse(readFileSync(new URL('./data/photo-policy.json', import.meta.url), 'utf8'));
const normalize = app.match(/^function normalize\(value\) \{[^\n]+/m)?.[0];
const resolver = app.slice(app.indexOf('class PhotoResolver {'), app.indexOf('function placeholderMarkup'));
assert.ok(normalize && resolver.includes('suspiciousPath(path, store)'));
const PhotoResolver = vm.runInNewContext(normalize + '\n' + resolver + '\nPhotoResolver');
const photos = new PhotoResolver({entries: []}, policy);
const restaurant = {
  name: '통장어탕&남원추어탕&광주식오리탕',
  realBusinessName: '통장어탕 죽림점'
};
const food = 'https://daedong-yeosu-data-api-preview.sisakim.workers.dev/api/media/reviewed-coupang/v1/5e476faaa3571693fef3bc53b264651ea6f8d9d4ab67955d6cffa718b89c5fa9.jpg';

assert.equal(photos.suspiciousPath(food, restaurant), false, 'the eel soup restaurant can display its reviewed food photo');
assert.equal(photos.suspiciousPath('assets/통장어탕/통장사본.jpg', restaurant), true, 'the image path still blocks bankbook scans');
assert.equal(photos.suspiciousPath('assets/통장어탕.jpg', restaurant), true, 'a bankbook keyword in the filename is still blocked');
assert.equal(photos.suspiciousPath(food, {name: '통장어탕 통장 사본'}), true, 'a separate bankbook marker stays blocked');
assert.equal(photos.suspiciousPath(food, {...restaurant, realBusinessName: '통장 사본'}), true, 'a sensitive label in the business name stays blocked');
assert.equal(photos.suspiciousPath(food, {...restaurant, realBusinessName: '통장어탕 영수증'}), true, 'other restricted labels stay blocked');
assert.equal(photos.suspiciousPath('assets/receipt.jpg', restaurant), true, 'receipt filenames stay blocked');

console.log(JSON.stringify({ok: true, eelSoupPhotoAllowed: true, restrictedPhotosBlocked: 6}));

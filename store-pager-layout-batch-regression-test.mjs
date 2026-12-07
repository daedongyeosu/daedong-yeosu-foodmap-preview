import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const pager = fs.readFileSync(new URL('./store-list-horizontal-pager.js', import.meta.url), 'utf8');
const hydrate = pager.match(/function hydrateStoreListPagerPhotos\(grid\)\{[\s\S]*?\n\}/)?.[0];
assert.ok(hydrate);
const loaded = [];
const sandbox = vm.createContext({loadDeferredPhoto(image) { loaded.push(image.id); }});
vm.runInContext(hydrate, sandbox);

function cardImage(id, start) {
  return {
    id,
    closest() {
      return {
        get offsetLeft() {
          assert.equal(loaded.length, 0, 'All geometry must be read before changing image sources.');
          return start;
        },
        offsetWidth: 180,
      };
    },
  };
}

sandbox.hydrateStoreListPagerPhotos({
  clientWidth: 390,
  scrollLeft: 390,
  querySelectorAll: () => [cardImage('visible', 380), cardImage('next', 780), cardImage('far', 1400)],
});
assert.deepEqual(loaded, ['visible', 'next']);
sandbox.hydrateStoreListPagerPhotos({
  querySelectorAll: () => [],
  get clientWidth() {
    assert.fail('A grid with no deferred photos must leave layout alone.');
  },
});
console.log('PASS store pager batches geometry reads and skips them when images are already loaded');

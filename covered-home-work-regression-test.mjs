import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const experience = fs.readFileSync(new URL('./final-experience.js', import.meta.url), 'utf8');
const start = experience.indexOf('function fxDeferCoveredHomeWork(');
const end = experience.indexOf('// Capture immediately', start);
assert(start >= 0 && end > start);

let covered = false;
let completed = 0;
let nextId = 0;
let listener;
const frames = new Map();
const timers = new Map();
const body = {
  matches(selector) {
    assert.equal(selector, '.modal-open,.store-menu-open,.store-service-overview-open');
    return covered;
  }
};
const window = {
  requestAnimationFrame(callback) { frames.set(++nextId, callback); return nextId; },
  cancelAnimationFrame(id) { frames.delete(id); },
  setTimeout(callback) { timers.set(++nextId, callback); return nextId; },
  clearTimeout(id) { timers.delete(id); }
};
class Observer {
  constructor(callback) { this.callback = callback; }
  observe(target, options) {
    assert.equal(target, body);
    assert.equal(options.attributes, true);
    assert.equal(options.attributeFilter.join(','), 'class');
    listener = this.callback;
  }
  disconnect() { listener = undefined; }
}

const defer = vm.runInNewContext(
  `${experience.slice(start, end)}\nfxDeferCoveredHomeWork`,
  {document: {body}, window, MutationObserver: Observer}
);
const refresh = () => { completed++; };
function flush(queue) {
  const callbacks = [...queue.values()];
  queue.clear();
  for (const callback of callbacks) callback();
}

assert.equal(defer(refresh), null);
covered = true;
defer(refresh);
listener();
assert.equal(frames.size, 0);
covered = false;
listener();
listener();
assert.equal(frames.size, 1);
flush(frames);
assert.equal(completed, 0);

covered = true;
flush(timers);
assert.equal(completed, 0);
covered = false;
listener();
flush(frames);
flush(timers);
assert.equal(completed, 1);
assert.equal(listener, undefined);

covered = true;
const cancel = defer(refresh);
covered = false;
listener();
flush(frames);
cancel();
flush(timers);
assert.equal(completed, 1);
assert.equal(listener, undefined);
console.log('Covered home refresh waits for the overlay to close and can be superseded.');

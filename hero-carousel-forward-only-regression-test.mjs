import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';

const source = await readFile(new URL('./app.js', import.meta.url), 'utf8');
const indexSource = await readFile(new URL('./index.html', import.meta.url), 'utf8');
const cssSource = await readFile(new URL('./app.css', import.meta.url), 'utf8');
const rc6Source = await readFile(new URL('./rc6-fixes.js', import.meta.url), 'utf8');
const finalSource = await readFile(new URL('./final-experience.js', import.meta.url), 'utf8');
const classStart = source.indexOf('class InfiniteCarousel');
const classEnd = source.indexOf('\nfunction renderHero()', classStart);

assert(classStart >= 0 && classEnd > classStart, 'InfiniteCarousel source was not found');
assert.match(source, /constructor\(root, \{interval = 0, onChange = null\} = \{\}\)/, 'carousels must be still by default');
assert.match(source, /Math\.abs\(deltaX\) > Math\.abs\(deltaY\) \* 1\.15/, 'vertical scrolling must not become a slide swipe');
assert.match(source, /removeEventListener\(type, handler, options\)/, 'destroy must detach all carousel listeners');
assert.match(indexSource, /app\.js\?v=[^"]*hero-forward-only-1/, 'app.js cache version must expose the fix');
assert.match(indexSource, /final-experience\.js\?v=[^"]*main-hero-touch-autoplay-20261204-1/, 'the page must load the updated script loader');
assert.match(finalSource, /rc6-fixes\.js\?v=[^']*main-hero-touch-autoplay-20261204-1/, 'the loader must fetch the updated autoplay script');
assert.match(indexSource, /app\.js\?v=[^"]*manual-carousels-1/, 'customers must receive the manual-only carousel build');
assert.match(indexSource, /app\.css\?v=[^"]*stable-scroll-position-1/, 'customers must receive the stable scroll build');
assert.match(cssSource, /html,body\{[^}]*overflow-anchor:none/, 'browser scroll anchoring must not move the customer viewport');
assert.doesNotMatch(finalSource, /scrollWindowInstant\(window\.scrollY\+delta\)/, 'late recommendation rendering must not force the customer viewport');
assert.match(rc6Source, /const RC6_HERO_AUTOPLAY_MS=5500/, 'the main slider must rotate every 5.5 seconds');
assert.match(rc6Source, /new InfiniteCarousel\(document\.querySelector\('#heroCarousel'\),\{interval:0\}\)/,
  'the main slider must use the shared autoplay clock');
assert.match(rc6Source, /const previousHeroIndex=Number\(heroCarousel\?\.logicalIndex\?\.\(\)\|\|0\)[\s\S]*?previousHeroIndex\+1/,
  'a refresh must preserve the visible main slide');
assert.doesNotMatch(source, /new InfiniteCarousel\([^\n]+interval:\s*3500/, 'app carousel autoplay remained');
assert.match(rc6Source, /neighborhoodFor\(state\.location\)\|\|neighborhoodFor\(state\.addressLabel\)/, 'customer neighborhood priority must remain connected');
assert.match(rc6Source, /RC6_DAILY_STORE_HERO_LIMIT=12/, 'the 12 location-ranked store banners must remain unchanged');

class FakeClassList {
  constructor() { this.values = new Set(); }
  add(...values) { values.forEach(value => this.values.add(value)); }
  remove(...values) { values.forEach(value => this.values.delete(value)); }
  toggle(value, force) {
    if (force === undefined) force = !this.values.has(value);
    if (force) this.values.add(value);
    else this.values.delete(value);
    return force;
  }
  contains(value) { return this.values.has(value); }
}

class FakeTarget {
  constructor(name) {
    this.name = name;
    this.listeners = new Map();
  }
  addEventListener(type, handler) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(handler);
  }
  removeEventListener(type, handler) {
    this.listeners.get(type)?.delete(handler);
  }
  emit(type, event = {}) {
    const payload = {
      target: this,
      preventDefault() {},
      stopPropagation() {},
      ...event
    };
    [...(this.listeners.get(type) || [])].forEach(handler => handler(payload));
  }
  listenerCount() {
    return [...this.listeners.values()].reduce((sum, handlers) => sum + handlers.size, 0);
  }
}

class FakeElement extends FakeTarget {
  constructor(name) {
    super(name);
    this.children = [];
    this.classList = new FakeClassList();
    this.style = {};
    this.dataset = {};
    this.mapping = {};
    this._innerHTML = '';
  }
  querySelector(selector) { return this.mapping[selector] || null; }
  cloneNode() { return new FakeElement(`${this.name}-clone`); }
  prepend(child) { this.children.unshift(child); }
  append(child) { this.children.push(child); }
  setPointerCapture() {}
  closest(selector) {
    return selector === '[data-slide]' && this.dataset.slide !== undefined ? this : null;
  }
  set innerHTML(value) {
    this._innerHTML = value;
    if (this.name !== 'dots') return;
    const indexes = [...value.matchAll(/data-slide="(\d+)"/g)].map(match => match[1]);
    this.children = indexes.map(index => {
      const button = new FakeElement(`dot-${index}`);
      button.dataset.slide = index;
      return button;
    });
  }
  get innerHTML() { return this._innerHTML; }
}

function makeRoot(slideCount = 4) {
  const root = new FakeElement('root');
  const shell = new FakeElement('shell');
  const track = new FakeElement('track');
  const dots = new FakeElement('dots');
  const prev = new FakeElement('prev');
  const next = new FakeElement('next');
  track.children = Array.from({length: slideCount}, (_, index) => new FakeElement(`slide-${index}`));
  root.mapping = {
    '.carousel-shell': shell,
    '.carousel-track': track,
    '.carousel-dots': dots,
    '[data-carousel-prev]': prev,
    '[data-carousel-next]': next
  };
  return {root, shell, track, dots, prev, next};
}

const fakeWindow = new FakeTarget('window');
fakeWindow.PointerEvent = class {};
let timerId = 0;
const intervals = new Map();
const timeouts = new Map();
const context = vm.createContext({
  window: fakeWindow,
  Number,
  Math,
  setInterval(callback, delay) {
    const id = ++timerId;
    intervals.set(id, {callback, delay});
    return id;
  },
  clearInterval(id) { intervals.delete(id); },
  setTimeout(callback, delay) {
    const id = ++timerId;
    timeouts.set(id, {callback, delay});
    return id;
  },
  clearTimeout(id) { timeouts.delete(id); }
});
vm.runInContext(`${source.slice(classStart, classEnd)}\nglobalThis.InfiniteCarousel = InfiniteCarousel;`, context);
const InfiniteCarousel = context.InfiniteCarousel;

const still = makeRoot();
const stillCarousel = new InfiniteCarousel(still.root);
const stillIndex = stillCarousel.logicalIndex();
assert.equal(intervals.size, 0, 'a carousel started moving without customer input');
assert.equal(stillCarousel.logicalIndex(), stillIndex, 'a still carousel changed slides');
stillCarousel.destroy();
assert.equal(still.shell.listenerCount(), 0, 'destroy left shell listeners behind');
assert.equal(still.track.listenerCount(), 0, 'destroy left track listeners behind');
assert.equal(still.root.listenerCount(), 0, 'destroy left root listeners behind');

const gestures = makeRoot();
const gestureCarousel = new InfiniteCarousel(gestures.root, {interval: 0});
gestures.shell.emit('pointerdown', {clientX: 200, clientY: 100, pointerId: 1});
gestures.shell.emit('pointerup', {clientX: 145, clientY: 250, pointerId: 1});
assert.equal(gestureCarousel.logicalIndex(), 0, 'vertical scrolling moved the slide');
gestures.shell.emit('pointerdown', {clientX: 200, clientY: 100, pointerId: 2});
gestures.shell.emit('pointerup', {clientX: 130, clientY: 105, pointerId: 2});
assert.equal(gestureCarousel.logicalIndex(), 1, 'horizontal swipe did not move exactly one slide forward');
gestureCarousel.destroy();
const stoppedIndex = gestureCarousel.logicalIndex();
gestures.shell.emit('pointerdown', {clientX: 200, clientY: 100, pointerId: 3});
gestures.shell.emit('pointerup', {clientX: 130, clientY: 105, pointerId: 3});
assert.equal(gestureCarousel.logicalIndex(), stoppedIndex, 'destroyed carousel still reacted to gestures');

const timerStart = rc6Source.indexOf('function rc6EnsureHeroAutoplay()');
const timerEnd = rc6Source.indexOf('\nfunction rc6ReadNotionHeroReturn()', timerStart);
assert.ok(timerStart >= 0 && timerEnd > timerStart, 'The main slider autoplay function was not found');
const focusInside = {
  keyboard: false,
  matches(selector) {
    assert.equal(selector, ':focus-visible');
    return this.keyboard;
  },
};
const root = { contains: element => element === focusInside };
const document = { hidden: false, activeElement: focusInside, querySelector: () => root };
const advances = [];
const carousel = {
  count: 15,
  dragStart: null,
  destroyed: false,
  move: direction => advances.push(direction),
};
const timers = [];
const heroContext = vm.createContext({
  document,
  heroCarousel: carousel,
  rc6HeroAutoplayTimer: null,
  RC6_HERO_AUTOPLAY_MS: 5500,
  setInterval(callback, delay) {
    assert.equal(delay, 5500);
    return timers.push(callback);
  },
});
vm.runInContext(rc6Source.slice(timerStart, timerEnd) + '\nrc6EnsureHeroAutoplay(); rc6EnsureHeroAutoplay();', heroContext);
assert.equal(timers.length, 1, 'Refreshing the main carousel must keep a single timer');
const tick = timers[0];
tick();
assert.deepEqual(advances, [1], 'A touched slide control must not block automatic rotation');
focusInside.keyboard = true;
tick();
assert.deepEqual(advances, [1], 'Keyboard focus within the carousel must pause rotation');
document.activeElement = null;
carousel.dragStart = { x: 20, y: 40 };
tick();
carousel.dragStart = null;
document.hidden = true;
tick();
assert.deepEqual(advances, [1], 'Dragging and hidden pages must pause rotation');
document.hidden = false;
tick();
assert.deepEqual(advances, [1, 1], 'Returning to the active carousel must resume forward rotation');

console.log(JSON.stringify({
  staysStillWithoutInput: true,
  heroAutoplayAfterTouch: true,
  heroIntervalMs: 5500,
  verticalScrollIgnored: true,
  oldListenersRemoved: true,
  neighborhoodRankingUntouched: true,
  status: 'PASS'
}, null, 2));

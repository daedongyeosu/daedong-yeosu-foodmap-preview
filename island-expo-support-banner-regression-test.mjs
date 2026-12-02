import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const [html, css, finalCss] = await Promise.all(
  ['index.html', 'app.css', 'final-experience.css'].map(file =>
    readFile(new URL(file, import.meta.url), 'utf8'))
);

assert.doesNotMatch(html, /class="island-expo-support-banner"|href="https:\/\/yeosu2026\.or\.kr\/|섬박람회의 성공을 함께 응원합니다/);
assert.doesNotMatch(css + finalCss, /\.island-expo-support-/);
assert.match(html, /<header class="topbar">/);
assert.match(html, /aria-label="여수맛지도 홈"/);
assert.match(html, /<button id="searchBtn"[^>]*>검색<\/button>/);
for (const file of ['app', 'final-experience']) {
  const stylesheet = html.match(new RegExp('href="' + file + '\\.css\\?v=([^"]+)"'));
  assert.ok(stylesheet?.[1].endsWith('island-expo-ended-20261202-1'));
}

console.log('Island Expo banner retired. Home navigation and search remain available.');

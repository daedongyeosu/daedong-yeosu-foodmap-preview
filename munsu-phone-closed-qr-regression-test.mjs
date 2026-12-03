import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const phones = JSON.parse(readFileSync(new URL('./data/phone-order-runtime.json', import.meta.url), 'utf8'));
const phoneRows = Object.values(phones).filter(Array.isArray).flat();
const soup = phoneRows.filter(row => row.store_id === 'ac2e0e2021267315' && row.phone);
assert.deepEqual(soup.map(row => row.phone), ['0616511238'], 'The QR detail must use the confirmed Munsu shop number');
assert.ok(phoneRows.some(row => row.store_id === 'ac2e0e2021267315' && row.clickableTel === true));

const readSite = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const script = readSite('./final-experience.js');
const closureNames = script.match(/const FX_REVIEWED_CLOSED_QR_NAMES = new Map\(\[([\s\S]*?)\]\);/)?.[1] || '';
assert.match(closureNames, /\['40673a86169d791f', '노랑통닭 여수밤바다점'\]/,
  'A QR for the already hidden shop must identify the confirmed closure');
assert.match(readSite('./data-api.js'), /'40673a86169d791f'/, 'The closed shop must remain hidden in the catalog');
assert.match(script, /phone-order-runtime\.json\?v=[^']*verified-munsu-phone-1/);
assert.match(readSite('./index.html'), /final-experience\.js\?v=[^"]*verified-munsu-phone-1/);
console.log('Verified Munsu contact and closed entrance QR regression checks passed.');

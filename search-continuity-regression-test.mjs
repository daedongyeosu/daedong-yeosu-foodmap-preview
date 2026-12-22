import fs from 'node:fs';
import assert from 'node:assert/strict';
import {priceFeed} from './scripts/price-feed.mjs';

const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8').replaceAll('\r\n','\n');
const flow=read('.github/workflows/check-menu-sources.yml');
const refresh=read('scripts/refresh-menu-site.mjs');
const gate=flow.split('name: Check current main and Pages source')[1]?.split('name: Publish checked')[0];
assert(gate && gate.includes('--jq .build_type'));
assert.match(gate,/workflow\) test .*commits\/main.*GITHUB_SHA.*exit 0/);
assert(gate.indexOf('workflow)')<gate.indexOf('check-runs?'));
assert(gate.includes('legacy)')&&gate.includes('Unknown Pages source'));
assert(flow.includes('report.commit===process.env.GITHUB_SHA')&&flow.includes("get('/'+local)")&&flow.includes("get('/prices.xml')"));
assert.match(refresh,/r.status===404 && process.env.GITHUB_REF!=='refs\/heads\/main'/);
assert.match(refresh,/if\(prior\?\.comparison\)assert\(comparisonCount>=/);
assert.match(refresh,/mode==='live'\?writeFeed/);

const entry=(route,day='2026-12-20',name='게장 &amp; 밥')=>({route,modified:'2026-12-21',
  html:'<head><title>'+name+'</title><meta name="robots" content="index,follow"><link rel="canonical" href="https://daedongmap.com'+route+'">'+
    '<meta name="description" content="'+name+' 10,000원 ('+day+' 확인)"></head><body>ignored</body>'});
const a=entry('/compare/chicken/'),b=entry('/menus/1234567890abcdef/','2026-12-21','&lt;새 메뉴&gt;');
const preview={...a,html:a.html.replace('index,follow','noindex,follow')};
const feed=priceFeed([a,b,a,entry('/compare/old/','2026-11-01'),entry('/compare/future/','2026-12-23'),entry('/compare/bad/?x=5')],'2026-12-22');
assert.equal(feed,priceFeed([b,a],'2026-12-22'));
assert.equal(feed.match(/<item>/g).length,2);
assert(feed.includes('게장 &amp; 밥')&&feed.includes('&amp;lt;새 메뉴&amp;gt;')&&!feed.includes('ignored'));
assert.throws(()=>priceFeed([preview],'2026-12-22'),/No dated prices/);
console.log('PASS complete Pages publication, prior revision and public price feed');

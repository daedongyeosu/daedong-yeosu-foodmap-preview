import fs from 'node:fs';
import assert from 'node:assert/strict';
import {renderMenu} from './scripts/build-search-menus.mjs';

const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const home=read('index.html');
const graph=JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
for(const path of ['/menus/','/compare/']){
  assert(home.match(/<noscript>[\s\S]*?<\/noscript>/)[0].includes('href="'+path+'"'));
  assert(graph.find(x=>x['@type']==='WebSite').hasPart.some(x=>x.url==='https://daedongmap.com'+path));
}
const item={name:'황금올리브치킨™',anchor:'ab'.repeat(7),offers:[{label:'먹깨비',amount:'25,000원'},{label:'땡겨요',amount:'23,000원'}]};
const store={id:'ae'.repeat(8),name:'시험<가게>',district:'학동',category:'치킨'};
const render=(rows,legacy=false)=>renderMenu(store,rows,'2026-12-19',false,legacy);
const page=render([item]);
assert(page.includes('황금올리브치킨™</b> <span>먹깨비 25,000원 · 땡겨요 23,000원'));
assert(page.includes('시험&lt;가게&gt; 황금올리브치킨™')&&!page.includes('<가게>'));
assert(page.indexOf('id="menu"')<page.indexOf('application/ld+json'));
assert(page.includes('href="/compare/"'));
assert(!render([item],true).includes('href="/compare/"'));
assert(!render([{...item,offers:[]}]).includes('25,000원'));
assert(!render([]).includes('0원'));
if(process.argv.includes('--published')){
  const index=read('menus/index.html');
  assert(index.includes('href="/compare/"'));
  const urls=[...index.matchAll(/href="\/menus\/([a-f0-9]{16})\/"/g)];
  assert(urls.length>2000);
  for(const [,id] of urls){
    const doc=read('menus/'+id+'/index.html');
    assert(doc.includes('href="/compare/"')&&!doc.includes('</b><span>'));
    assert(doc.indexOf('id="menu"')<doc.indexOf('application/ld+json'));
  }
}
console.log('PASS search navigation, plain text and metadata');

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {demandIndex} from './food-demand.mjs';
import {sha} from './menu-revision.mjs';

const site='https://daedongmap.com';
const decode=value=>value.replace(/&(amp|quot|lt|gt);/g,(_,key)=>({amp:'&',quot:'"',lt:'<',gt:'>'})[key]);
const xml=value=>value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

// Use only the public summary on each page. Never infer an offer date from a build time.
export function priceFeed(entries,today){
  const sets={topic:[],local:[],menu:[]};
  const demand=demandIndex(undefined,Date.parse(today+'T00:00:00+09:00'));
  for(const {route,html,modified} of entries){
    if(!/^\/(?:compare\/[a-z0-9-]+|menus\/[a-f0-9]{16})\/$/.test(route))continue;
    const url=site+route,head=html.slice(0,4096).split('</head>')[0];
    if(!head.includes('<link rel="canonical" href="'+url+'">')||!head.includes('<meta name="robots" content="index,follow'))continue;
    const title=decode(head.match(/<title>([^<]+)<\/title>/)?.[1]||'');
    const description=decode(head.match(/<meta name="description" content="([^"]+)"/)?.[1]||'');
    const day=description.match(/\((\d{4}-\d\d-\d\d) 확인\)/)?.[1];
    if(!title||!day||!/\d원/.test(description)||day>today||!Number.isFinite(Date.parse(day))||
       new Date(day).toISOString().slice(0,10)!==day||Date.parse(today)-Date.parse(day)>30*86400000)continue;
    const type=route.startsWith('/menus/')?'menu':route.startsWith('/compare/local-')?'local':'topic';
    const label=title.match(/^여수 (.+?) 가격 비교 \| 여수맛지도$/)?.[1]||'';
    const [district,...rest]=label.split(' ');
    const kind=type==='topic'?label:rest.join(' ');
    const requested=kind&&demand.picks(type==='topic'?'':district,[{kind}]).length?1:0;
    const shops=Number(description.match(/ · (\d+)곳 중 한 예\./)?.[1]||0);
    sets[type].push({url,title,description,day,modified,requested,shops});
  }
  const order=(a,b)=>b.modified.localeCompare(a.modified)||b.requested-a.requested||b.day.localeCompare(a.day)||b.shops-a.shops||a.url.localeCompare(b.url);
  const seen=new Set(),list=[];
  for(const rows of Object.values(sets)){
    let n=0;
    for(const row of rows.sort(order)){
      if(seen.has(row.url)||seen.has(row.description))continue;
      seen.add(row.url);seen.add(row.description);list.push(row);
      if(++n===12)break;
    }
  }
  assert(list.length>0,'No dated prices for public feed');
  const items=list.sort(order).map(({url,title,description})=>
    '<item><title>'+xml(title)+'</title><link>'+url+'</link><guid isPermaLink="true">'+url+
    '</guid><description>'+xml(xml(description))+'</description></item>').join('\n');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>'+
    '<title>여수맛지도 메뉴와 가격 비교</title><link>'+site+'/</link><language>ko-KR</language>'+
    '<description>여수 가게와 동네별 주문앱 메뉴 가격 예시입니다. 확인일은 각 항목에 표시합니다.</description>\n'+items+'\n</channel></rss>\n';
}

export function writeFeed(root,report,comparison,today){
  function* entries(){
    for(const [slug,html] of comparison){
      if(!slug||/^(area-|dish-|travel|order$|under-)/.test(slug))continue;
      const key='compare/'+slug+'/';
      yield {route:'/'+key,html,modified:report.comparison[key].date};
    }
    for(const [id,row] of Object.entries(report.pages)){
      if(id==='index')continue;
      assert(/^[a-f0-9]{16}$/.test(id));
      yield {route:'/menus/'+id+'/',html:fs.readFileSync(path.join(root,'menus',id,'index.html'),'utf8'),modified:row.date};
    }
  }
  const feed=priceFeed(entries(),today);
  const home=path.join(root,'index.html');
  const html=fs.readFileSync(home,'utf8');
  const tag='<link rel="alternate" type="application/rss+xml" title="여수맛지도 메뉴와 가격 비교" href="/prices.xml">';
  assert(html.includes('</head>')&&!html.includes(tag));
  fs.writeFileSync(home,html.replace('</head>',tag+'\n</head>'));
  fs.writeFileSync(path.join(root,'prices.xml'),feed);
  return sha(feed);
}

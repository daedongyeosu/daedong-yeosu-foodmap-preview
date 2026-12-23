import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const source = read('store-menu-preview.js');
const slice = (a,b) => source.slice(source.indexOf('function '+a+'('),source.indexOf('function '+b+'('));
const ctx = vm.createContext({
  URL, window:{navigator:{userAgent:'Android'}}, orderChannels:store => store,
  menuPriceChannels:store => store.primaryOrder, MENU_ORDER_LINK_HOSTS:{mukkebi:['app.mukkebi.com']},
  MENU_PRICE_APP_LABELS:{mukkebi:'먹깨비'}, menuPriceFormatter:new Intl.NumberFormat('ko-KR'),
  menuPriceDateFormatter:new Intl.DateTimeFormat('ko-KR'), referenceSoupPrice:()=>null, channelIcon:()=>'', escapeMenuHtml:String
});
vm.runInContext(slice('menuOrderLinkName','phoneHref') + slice('formattedMenuAppPrice','knownProductionMenuLinks') +
  slice('menuPriceComparisonMarkup','otherOrderMarkup'),ctx);
function check(storeId,id,mid,price,mode) {
  const links=JSON.parse(read('data/menu-order-links/'+storeId+'.json'));
  const prices=JSON.parse(read('data/menu-order-prices/'+storeId+'.json'));
  const item={id,name:links.menus[id].name};
  const store={id:storeId,primaryOrder:{mukkebi:{url:links.mukkebiStoreUrl}}};
  if (mode==='catalog') delete links.menus[id].links.mukkebi;
  else assert.ok(links.menus[id].links.mukkebi?.endsWith('/menu/'+mid),mid);
  const urls=ctx.menuLinksForStore(store,item,links);
  if(mode==='catalog') assert.equal(urls.mukkebi,undefined);
  else assert.ok(urls.mukkebi?.endsWith('/menu/'+mid),mid);
  const markup=ctx.menuPriceComparisonMarkup(store,urls,prices,false,urls,item,[]);
  assert.ok(markup.includes('href="'+(urls.mukkebi || links.mukkebiStoreUrl)+'"'),mid);
  assert.ok(markup.includes('<strong>'+price.toLocaleString('ko-KR')+'원</strong>'),mid);
  const note={sale:'할인 전',catalog:'할인 전',small:'소 사이즈 기준',initial:'기본가 25,000원 · 딥블랙갈릭 2종 +6,000원'}[mode];
  if(note) assert.ok(markup.includes(note),mid);
  if(mode==='sale') {
    const info=prices.mukkebiPriceNotes[urls.mukkebi];
    assert.ok(markup.includes('할인 전 '+info.listed.toLocaleString('ko-KR')+'원'),mid);
    assert.ok(info.listed>price);
  }
  assert.equal(ctx.menuLinksForStore({primaryOrder:{}},item,links).mukkebi,undefined);
}
check(...["6df173b638236d49", "yogiyo-6df173b638236d49-65", "320437984", 1500, "detail"]);
check(...["ad59f644c5a1b1d0", "baemin-14742461-1036823681", "303614303", 3800, "sale"]);
check(...["23f9cb364b06cd44", "baemin-10801971-31147964", "304425171", 31000, "initial"]);
check(...["ad59f644c5a1b1d0", "baemin-14742461-1036823557", "303614264", 4900, "sale"]);
check(...["3e2677e6a2c79991", "baemin-14928154-1047203504", "300393521", 40000, "small"]);
check(...["ad59f644c5a1b1d0", "baemin-14742461-1036823681", "303614303", 3800, "catalog"]);

import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createHash} from 'node:crypto';
const read = path => readFileSync(new URL(path,import.meta.url),'utf8');
const source = read('rc6-fixes.js');
const helpers = source.slice(source.indexOf('function rc6CampaignMenuImage('),source.indexOf('async function rc6LoadRequestedCampaignMenuSlides('));
const {rc6BuildCampaignMenuSlides:build,rc6ExcludeHeroItem:exclude} = runInNewContext(helpers+'({rc6BuildCampaignMenuSlides,rc6ExcludeHeroItem})');
const omit=['제로펩시콜라','칠성사이다','초록매실','솔의눈','진로(병)(360ml)','카스(병)(500ml)','테라','화요25도','기네스 병맥주','소주','맥주','수저세트','포장비'];
for(const name of omit) assert.ok(exclude(name),name);
assert.ok(exclude('레드','주류'));
for(const name of ['카스테라','육회','콜라겐아구찜','치킨+피자+콜라1.25L','떡튀순 음료 SET','소주찜','파인애플샤베트'])assert.ok(!exclude(name),name);
const items=[...omit,...Array.from({length:16},(_,i)=>'요리'+i)].map((name,i)=>({image:'img'+i,name}));
const slides=build({items},{storeId:'f7385d8006310630'},{name:'국민학교'});
assert.equal(slides.length,14);
assert.equal(slides[0].meta,'요리0');
assert.ok(slides.every(s=>s.storeId==='f7385d8006310630' && s.meta.startsWith('요리')));
assert.match(source,/rc6ExcludeHeroItem\(entry.campaignMeta\)/);
let count=0;
for(const b of '0123456789abcdef'){
 const data=JSON.parse(read('data/fee-history-1219/'+b+'.json'));
 const stores=JSON.parse(read('data/delivery-store-order-conditions/'+b+'.json')).stores;
 for(const [id,apps] of Object.entries(data)){
  assert.equal(id[0],b);
  for(const [app,[tag,lines]] of Object.entries(apps)){
   const url=stores[id][app].storeUrl;
   const fingerprint = value => createHash('sha256').update(value).digest('hex').slice(0,24);
   // The immutable October receipt belongs to a retired shop, never the replacement.
   if (id==='eb1005c7067bc9d4' && app==='mukkebi') {
     assert.equal(tag,fingerprint('https://live-api.mukkebi.com/web/deep-link/shops/open?shopId=69068'));
     assert.equal(url,'https://live-api.mukkebi.com/web/deep-link/shops/open?shopId=233405');
     assert.notEqual(fingerprint(url),tag);
     assert.match(read('store-menu-preview.js'),/if \(tag !== record\[0\]\) continue;/);
   } else assert.equal(fingerprint(url),tag);
   assert.ok(lines.length && lines.every(line=>/^2026-\d\d-\d\d · /.test(line)));
   if(app==='coupang')assert.ok(lines.every(line=>line.includes('일반가 미확인')&&!line.includes('원')));
   count++;
  }
 }
}
assert.equal(count,3386);

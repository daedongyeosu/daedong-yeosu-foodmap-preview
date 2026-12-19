import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const js=fs.readFileSync('app.js','utf8');
const code=js.slice(js.indexOf('function analyticsEntryContext()'),js.indexOf('function analyticsRegionPart'));
function check(path,ref,expected,id=''){
 const location=new URL(path,'https://daedongmap.com');
 const sandbox=vm.createContext({location,URL,URLSearchParams,document:{referrer:ref}});
 vm.runInContext('let analyticsInitialEntry=null;\n'+code,sandbox);
 const get=()=>JSON.parse(vm.runInContext('JSON.stringify(analyticsEntryContext())',sandbox));
 assert.deepEqual(get(),{entrySource:expected,storeId:id},path+' '+ref);
 location.search='?m'; assert.equal(get().entrySource,expected);
}
for(const id of ['eb1005c7067bc9d4','a4aaeb8049d4e9f9']){
 check('/?hero='+id,'','store_link',id);
 check('/?hero='+id,'https://www.google.com/','store_link',id);
 check('/?m&hero='+id,'','map_sms',id);
 check('/?q&hero='+id,'','map_qr',id);
 check('/?store='+id,'https://chatgpt.com/c/private','ai_chatgpt',id);
 check('/?store='+id,'https://daedongmap.com/menus/'+id+'/','site_info',id);
}
for(const [path,ref,source] of [
 ['/?utm_source=delivery_sms&utm_medium=mms&utm_campaign=driver_completion','','map_sms'],
 ['/s?m','','partner_sms'],['/s','','partner_link'],['/','','direct'],['/?m&q','','direct'],
 ['/?utm_source=chatgpt.com','','ai_chatgpt'],['/','https://gemini.google.com/app','ai_gemini'],
 ['/','https://search.naver.com/search.naver?query=example','search_naver'],
 ['/','https://www.google.co.kr/search','search_google'],['/','https://m.search.daum.net/','search_daum'],
 ['/','https://www.perplexity.ai/','ai_perplexity'],['/','https://chatgpt.com.invalid/','external_web'],
 ['/','android-app://com.samsung.android.messaging/','map_sms'],['/','https://notgoogle.com/','external_web'],
 ['/','https://blog.naver.com/seller/','external_web'],['/','https://mail.google.com/','external_web'],
 ['/','https://daedongmap.com/','direct'],['/?q','https://www.google.com','map_qr']
])check(path,ref,source);
assert.equal(vm.runInNewContext(js.slice(js.indexOf('function analyticsOwnerExcluded()'),js.indexOf('function applyAnalyticsOwnerMode()'))+'analyticsOwnerExcluded()', {navigator:{webdriver:true}}),true);
console.log('Traffic sources, attribution lifetime, owner/automation exclusions PASS');

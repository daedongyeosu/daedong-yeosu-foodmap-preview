import assert from 'node:assert/strict';
import fs from 'node:fs';
const expected={
 '43384f472418faec':'1042642943',
 '23e36eb3741524aa':'4277888320',
 'c76dbc66a4867b84':'2005576147',
 '3cd502d3432e2118':'1526738731',
 '24f321d28eec1c6a':'2005576147'
};
const data=JSON.parse(fs.readFileSync('data/naver-map-runtime.json','utf8'));
const audits=new Map(data.stores.map(r=>[r.store_id,r]));
assert.equal(audits.size,data.stores.length,'Each store has only one audit entry');
for(const [id,place] of Object.entries(expected)){
 assert.equal(audits.get(id)?.status,'verified','Reviewed place without phone must not remain hidden: '+id);
 assert.equal(audits.get(id)?.place_id,place,'Review must be pinned to the actual saved place ID');
}
const rc2=fs.readFileSync('rc2-fixes.js','utf8'),rc3=fs.readFileSync('rc3-fixes.js','utf8');
function source(text,name){const start=text.indexOf('function '+name+'(');assert(start>=0,name);const end=text.indexOf('\n}',start);return text.slice(start,end+2);}
const {rc2MapIdentityFingerprint,rc2NaverAuditMatches,rc3VerifiedPhysicalMap}=Function('rc2NaverByStore','safeHref',source(rc2,'rc2MapIdentityFingerprint')+'\n'+source(rc2,'rc2NaverAuditMatches')+'\n'+source(rc3,'rc3VerifiedPhysicalMap')+'\nreturn {rc2MapIdentityFingerprint,rc2NaverAuditMatches,rc3VerifiedPhysicalMap};')(audits,value=>/^https:\/\//.test(value)?value:'#');
for(const [id,place] of Object.entries(expected)){
 const url='https://map.naver.com/p/entry/place/'+place;
 assert.equal(rc3VerifiedPhysicalMap({id,naverMap:url,phone:''})?.url,url);
 for(const wrong of ['https://map.naver.com/p/entry/place/999','https://naver.me/unresolved','https://example.com/p/entry/place/'+place]){
  assert.equal(rc2NaverAuditMatches({id,naverMap:wrong}),false);
  assert.equal(rc3VerifiedPhysicalMap({id,naverMap:wrong,__verifiedPhysicalMapSource:id}),null);
 }
}
assert.equal(rc3VerifiedPhysicalMap({id:'unreviewed',naverMap:'https://naver.me/unresolved'}),null);
const alternateId='a8218795099e637e';
const alternateSource='https://bit.ly/네이버지도-오늘은오므라이스여수점';
assert.equal(audits.get(alternateId)?.place_id,'2033356705');
assert.equal(audits.get(alternateId)?.source_url,alternateSource);
assert.equal(rc3VerifiedPhysicalMap({id:alternateId,naverMap:alternateSource,phone:''})?.url,'https://map.naver.com/p/entry/place/2033356705');
assert.equal(rc3VerifiedPhysicalMap({id:alternateId,naverMap:new URL(alternateSource).href})?.url,'https://map.naver.com/p/entry/place/2033356705');
assert.equal(rc3VerifiedPhysicalMap({id:alternateId,naverMap:'https://bit.ly/changed',__verifiedPhysicalMapSource:alternateId}),null);
const rinChina = {
 id: 'b89fe40efdb1a364',
 name: '린차이나',
 address: '여수시 여서로 129 (문수동)',
 naverMap: 'https://map.naver.com/p/entry/place/1531309409'
};
assert.equal(rc3VerifiedPhysicalMap(rinChina)?.url,rinChina.naverMap);
assert.equal(rc3VerifiedPhysicalMap({...rinChina,naverMap:''}),null);
assert.equal(rc3VerifiedPhysicalMap({...rinChina,naverMap:'https://map.naver.com/p/entry/place/999'}),null);
assert.equal(rc3VerifiedPhysicalMap({...rinChina,address:'여수시 여서로 128 (문수동)'}),null);
const tudari = {
 id: '99465fbf6ad47954',
 name: '투다리 부영6차풍성점',
 address: '전라남도 여수시 여서1로 32 4동 1층 8호(여서동)',
 naverMap: 'https://map.naver.com/p/entry/place/33920107'
};
assert.equal(rc3VerifiedPhysicalMap(tudari)?.url,tudari.naverMap);
assert.equal(rc3VerifiedPhysicalMap({...tudari,address:'여수시 여문문화길 39'}),null);
assert.equal(audits.get('fd8d24a45e887938')?.status,'name-mismatch','Unrelated disputed map stays held');
assert.match(rc2,/RC2_NAVER_AUDIT_URL = 'data\/naver-map-runtime\.json\?v=reviewed-identity-[a-z0-9-]+'/);
assert.match(rc2,/rc2NaverByStore\.size && !rc2NaverAuditMatches\(store\)/);
const ginn = {id:'ec2cdfacfd81dccf',name:'긴자료코 여수웅천점',address:'전라남도 여수시 웅천남5로 37 101호',naverMap:'https://map.naver.com/p/entry/place/1456650931'};
assert.equal(rc2NaverAuditMatches(ginn),true);
assert.equal(rc3VerifiedPhysicalMap(ginn)?.url,ginn.naverMap);
assert.equal(rc3VerifiedPhysicalMap({...ginn,naverMap:''})?.url,ginn.naverMap);
assert.equal(rc3VerifiedPhysicalMap({...ginn,naverMap:'https://map.naver.com/p/entry/place/999'}),null);
assert.equal(rc3VerifiedPhysicalMap({...ginn,address:'전라남도 여수시 웅천남5로 39'}),null);
const fixture={id:'identity-fixture',name:'검증된 가게',address:'전남 여수시 도원로 1 1층',naverMap:''};
audits.set(fixture.id,{status:'verified',place_id:'123',source_url:'',identity_guard:rc2MapIdentityFingerprint(fixture)});
assert.equal(rc3VerifiedPhysicalMap(fixture)?.url,'https://map.naver.com/p/entry/place/123');
for(const changed of [{address:'전남 여수시 도원로 2 1층'},{name:'다른 가게'},{naverMap:'https://naver.me/changed'}])assert.equal(rc3VerifiedPhysicalMap({...fixture,...changed,__verifiedPhysicalMapSource:fixture.id}),null);
assert.equal(rc2MapIdentityFingerprint({...fixture,address:'전남광주 여수시 도원로 1 1층'}),rc2MapIdentityFingerprint(fixture));
const newlyRestoredMaps = [
 {id:'330be72902860f52',name:'아웃백 여수웅천점',address:'전라남도 여수시 웅천남7로 24 롯데캐슬 마리나 a동 203호',naverMap:'https://map.naver.com/p/entry/place/1771696781'},
 {id:'eab2d355d83a8a96',name:'죽이야기 여수학동점',address:'전라남도 여수시 학동1길 12 1층',naverMap:'https://map.naver.com/p/entry/place/1836302011'},
 {id:'d46246ef666e6f23',name:'호수장어마당',address:'전남광주통합특별시 여수시 성산로 55 1층 호수장어마당',naverMap:'https://map.naver.com/p/entry/place/16997657'},
 {id:'d1cf34e413ac68e4',name:'남해안참숯장어',address:'전남광주통합특별시 여수시 성산6길 53-1 1층',naverMap:'https://map.naver.com/p/entry/place/16996741'},
 {id:'96d8f6fecc1b2773',name:'서울깍두기 죽림점',address:'전라남도 여수시 소라면 죽림2길 33-3 1층',naverMap:'https://map.naver.com/p/entry/place/1237623202'},
 {"id":"86868c7901720230","name":"더벤티 웅천점","address":"전라남도 여수시 웅천5길 7 1층 더벤티","naverMap":"https://map.naver.com/p/entry/place/1118977776"},
 {"id":"ddbf898354277de3","name":"컴포즈커피 웅천지웰점","address":"전라남도 여수시 예울마루로 32 상가동 106호","naverMap":"https://map.naver.com/p/entry/place/1293496718"},
 {"id":"e8576b0943eb5bfc","name":"더벤티 여수미평주공점","address":"전라남도 여수시 미평로 82 108호(미평동,미평빌딩)","naverMap":"https://map.naver.com/p/entry/place/2045278133"},
 {"id":"c02b1968af01c5aa","name":"투썸플레이스 여수해양공원점","address":"전라남도 여수시 이순신광장로 175 (종화동)","naverMap":"https://map.naver.com/p/entry/place/37700231"},
 {"id":"b66f1418e2cedb3d","name":"투썸플레이스 여수웅천해변공원점","address":"전라남도 여수시 웅천남6로 21 101,201호","naverMap":"https://map.naver.com/p/entry/place/2079811287"},
 {"id":"1832432a24199039","name":"이디야커피 여수진남관점","address":"전라남도 여수시 진남상가길 2 1-2층","naverMap":"https://map.naver.com/p/entry/place/1240251752"},
 {"id":"4df80b50835653c7","name":"더벤티 웅천지웰점","address":"전라남도 여수시 예울마루로 43 101호(웅천동)","naverMap":"https://map.naver.com/p/entry/place/2094574158"},
 {"id":"dc848d9710d86aa0","name":"투썸플레이스 여수학동점","address":"전라남도 여수시 선소로 19","naverMap":"https://map.naver.com/p/entry/place/21570333"},
 {"id":"5ac6b8298db64acf","name":"투썸플레이스 여수시청로점","address":"전라남도 여수시 시청로 119 1,2층(선원동)","naverMap":"https://map.naver.com/p/entry/place/1497290371"},
 {"id":"21b3e441ef8fd6b1","name":"이디야커피 여수엑스포점","address":"전라남도 여수시 오동도로 61-18 1층","naverMap":"https://map.naver.com/p/entry/place/1355313978"},
 {"id":"7c6f027ad39d1628","name":"롯데리아 롯데마트여천점","address":"전남 여수시 무선로 187 롯데마트1층 롯데리아","naverMap":"https://map.naver.com/p/entry/place/35609477"},
 {"id":"df497a62c432ec46","name":"롯데리아 여수죽림점","address":"전남 여수시 소라면 죽림로 3 1층","naverMap":"https://map.naver.com/p/entry/place/1851029386"},
 {"id":"22a7c39f837fe1f9","name":"죽림장수 회포차","address":"전라남도 여수시 소라면 죽림중앙로 13-8 .","naverMap":"https://map.naver.com/p/entry/place/1401408776"},
 {"id":"b31f9b80f6b71b9f","name":"낭만한잔 79포차","address":"전남광주통합특별시 여수시 하멜로 64-1 1층","naverMap":"https://map.naver.com/p/entry/place/1042420890"},
 {"id":"eea9350ab2b6b14e","name":"꼬지사께 웅천점","address":"전라남도 여수시 웅천남4로 17 A동 1층 126호","naverMap":"https://map.naver.com/p/entry/place/1485779500"},
 {"id":"a15417221ce43036","name":"육해공주 학동점","address":"전라남도 여수시 시청동5길 15 학동","naverMap":"https://map.naver.com/p/entry/place/16957876"},
 {"id":"de8f50cdff330d6a","name":"갱순이포차","address":"전남광주통합특별시 여수시 봉산남7길 23 1층","naverMap":"https://map.naver.com/p/entry/place/1898854516"},
 {"id":"84daa57f650bbaf3","name":"고흥분식백반","address":"전남 여수시 봉산1로 43 , 1층(봉산동)","naverMap":"https://map.naver.com/p/entry/place/3854704605"}
];
for(const store of newlyRestoredMaps){
 assert.equal(rc2NaverAuditMatches(store),true);
 assert.equal(rc3VerifiedPhysicalMap(store)?.url,store.naverMap);
 assert.equal(rc3VerifiedPhysicalMap({...store,name:store.name+' 다른 지점'}),null);
 assert.equal(rc3VerifiedPhysicalMap({...store,naverMap:''}),null);
}
const restoredStoreMaps = [
  {
    "id": "9ba1147cfb5358cb",
    "name": "상무초밥(낭만포차거리점)",
    "address": "전라남도 여수시 이순신광장로 196 B동,1,2층(종화동)",
    "naverMap": "https://map.naver.com/p/entry/place/1271189319"
  },
  {
    "id": "0dd9204a137dd968",
    "name": "돈낙지",
    "address": "전남광주통합특별시 여수시 문수6길 33 1층",
    "naverMap": "https://map.naver.com/p/entry/place/35806975"
  },
  {
    "id": "dbe9ee1ec53d6b31",
    "name": "대성식당",
    "address": "전라남도 여수시 교동남1길 5-9 1층",
    "naverMap": "https://map.naver.com/p/entry/place/13569325"
  }
];
for (const store of restoredStoreMaps) {
 assert.equal(rc3VerifiedPhysicalMap(store)?.url, store.naverMap);
 assert.equal(rc3VerifiedPhysicalMap({...store, address: store.address + ' 2층'}), null);
}
assert.equal(data.stores.filter(r=>r.identity_guard).length,45);
assert.equal(audits.has('746e3a0c26e21661'),false,'No-order-route hidden record remains unchanged');
console.log('Reviewed Naver identity: exact destination, source URL and changed-identity guards: PASS');
assert.match(rc3,/await rc3InitializeBase\(\);\s*rc3RefreshActiveVerifiedMap\(\);/,'late audit refreshes the active map slot');
const mapRefresh=source(rc3,'rc3RefreshActiveVerifiedMap');
assert.doesNotMatch(mapRefresh,/rc3EnhanceStoreDetail|innerHTML\s*=/,'do not rebuild order controls on late data');
let inserted=0,href='';
const detail={dataset:{storeId:'active'},classList:{contains:()=>false},querySelector:selector=>selector==='.detail-meta'?{insertAdjacentHTML:()=>{inserted++;}}:inserted?{set href(value){href=value;}}:null};
const refresh=Function('$','fxStoreById','rc3VerifiedPhysicalMap','rc3PopupUtilityLinks',mapRefresh+';return rc3RefreshActiveVerifiedMap;')(()=>detail,id=>({id}),()=>({url:'https://map.naver.com/p/entry/place/123'}),()=>'<map>');
refresh();refresh();assert.equal(inserted,1);assert.equal(href,'https://map.naver.com/p/entry/place/123');
detail.classList.contains=()=>true;refresh();assert.equal(inserted,1,'loading detail is left to openStore');

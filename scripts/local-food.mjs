// Local guides use the actual catalog. These families are synonyms and broad searches,
// not an allowlist: the complete cleaned dish is also a candidate in its own right.
const families=new Set(('족발 보쌈 탕수육 짜장면 짬뽕 볶음밥 김치볶음밥 중국집 마라탕 마라샹궈 양꼬치 깐풍기 가지튀김 유산슬 '+
 '김밥 꼬마김밥 떡볶이 라볶이 순대 튀김 김말이 오뎅 어묵 핫도그 라면 쫄면 만두 돈까스 우동 초밥 사시미 연어회 광어회 물회 모둠회 회덮밥 덮밥 소바 라멘 카레 '+
 '치킨 피자 햄버거 파스타 스파게티 리조또 스테이크 샌드위치 토스트 브런치 샐러드 포케 쌀국수 타코 케밥 '+
 '국밥 순대국밥 돼지국밥 해장국 설렁탕 갈비탕 육개장 곰탕 곰국 삼계탕 추어탕 감자탕 뼈해장국 매운탕 알탕 꽃게탕 해물탕 부대찌개 김치찌개 순두부찌개 된장찌개 찌개 김치찜 갈비찜 아구찜 해물찜 찜닭 닭볶음탕 닭갈비 닭발 삼겹살 돼지갈비 소갈비 제육볶음 불고기 닭강정 막창 곱창 곱창전골 막국수 냉면 밀면 칼국수 수제비 비빔밥 도시락 죽 국수 비빔국수 육회 갈치조림 생선구이 장어구이 게장 간장게장 양념게장 서대회무침 돌산갓김치 굴구이 삼합 낙지볶음 주꾸미볶음 새우튀김 파전 김치전 '+
 '아메리카노 카페라떼 라떼 에이드 스무디 주스 밀크티 커피 빙수 케이크 와플 크로플 도넛 베이글 소금빵 마카롱 쿠키 아이스크림 요거트').split(/\s+/u));
for(const s of '떡갈비 수육 순대국 콩나물국밥 제육덮밥 마파두부 미역국 만둣국 떡국 순두부 전골 장어탕 추어탕 대구탕 생선구이 고등어구이 고등어조림 삼치회 갈비 곱창볶음 오리불고기 오리구이 닭구이 막국수 비빔면 나가사키짬뽕 짜장 간짜장 볶음면 라멘 마카롱 도넛 케이크 도너츠 타르트 샌드 쿠키 빵 토스트 베이글 카스테라 바게트 스콘 크루아상 소금빵 크로와상 마들렌 휘낭시에 샌드위치 잼 크레페 고로케 머핀 초콜릿 파이 케익 아이스티 마키아토 마끼아또 프라페 빙수 밀크셰이크 쉐이크 콜드브루 아인슈페너 아포가토 요거트 카페모카 차 주먹밥 초콜렛'.split(' '))families.add(s);
const endings=[...families].sort((a,b)=>b.length-a.length);
export const isFoodFamily=kind=>families.has(kind)||kind==='회';
const notDish=/외곽|외각|할증|아파트|빌라|지역|단지|배송|포장|요금|메뉴|옵션|이용|데코픽|초$|배달|참이슬|진로이즈백|^진로병?$|^테라$|^카스$|^한라산$|^새로$|^처음처럼$|막걸리|맥주|^생맥|^청하$|^한맥|^좋은데이|^잎새주|^필라이트|^켈리$|^하이트$|^담기$|^잔돈|^탐스|^웰치스|^제로$|세팅|세팅비|요청|안내|입니다$|하세요$|드립니다$|주세요$|합니다$|됩니다$|있습니다$|공지|불가|금액|거리|^배달팁|상품권|굿즈|텀블러|쇼핑백|보냉백|^초장$|^김치$|^피클$|^치킨무$|^쌈장$|^마늘$|드레싱$|^고추$|^쌈채소$/u;
const exclude=/추가|변경|선택|^사이드$|토핑|사리|소스|양념장|육수|맛보기|체험|^단품$|^세트$|쿠폰|적립|포장비|배달비|수저|일회용|젓가락|주문|리뷰|증정|서비스|공지|필수|원산지|할인|행사|이벤트|맛선택|^공기밥|^밥$|^계란|^물$|콜라|사이다|환타|음료|주류|맥주|소주|생수|^식혜$|^기타$|^일반$|^기본$|^추천$|^인기$|^대표$|^순살$|^뼈$|^매운맛$|^보통맛$|^순한맛$/u;
const chinese=/짜장면|짬뽕|잡채밥|탕수육|고추잡채|깐풍기|간짜장|볶음밥|유산슬|울면|팔보채|짜장밥|군만두/;
export function localFoods(item,store,legacy){
  if(legacy)return [legacy,...(store.category==='중식'&&chinese.test(legacy)?['중국집']:[])];
  let name=item.name.normalize('NFC').replace(/[（［]/g,'(').replace(/[）］]/g,')').replace(/[\s™®]/gu,'')
    .replace(/자장면/g,'짜장면').replace(/돈가스/g,'돈까스').replace(/아귀찜/g,'아구찜').replace(/모듬회/g,'모둠회');
  if(exclude.test(name)||/치킨무|치킨텐더|윙봉|닭껍질|족발양념|고명|김치만$|무말랭이|김치별도|단무지|곁들임|공기밥|잎새주|처음처럼|펩시|스프라이트|^진로|^카스(?:병|캔|라이트|프레시|후레쉬)|보해|^양념반|^순살양념$/.test(name))return [];
  const result=new Set();
  if(store.category==='중식'&&chinese.test(name))result.add('중국집');
  // A platter or a meal bundle is never offered as its standalone component.
  if(/[+＋&/]|세트|셋트|콤보|SET|반반/i.test(name))return [];
  name=name.replace(/\[([^\]]+)\]/gu,(_,v)=>families.has(v)?v:'')
    .replace(/\([^()]*\)/gu,'').replace(/^(?:인기|추천|대표|BEST|HOT|ICE|명품|국내산|국산|원조|특선|혼밥|혼술|1인용?)+/giu,'')
    .replace(/\d+(?:[.,]\d+)?(?:~\d+)?(?:인분|인용|인|개입|개|조각|마리|kg|ml|g|그램|인치|oz|피스|장|병|줄|알|팩|호)/giu,'')
    .replace(/(?:특대|소자|중자|대자|단품|보통|곱빼기|곱배기|기본|사이즈|국내산|앞다리|뒷다리)+$/gu,'')
    .replace(/^[^가-힣a-z0-9]+|[^가-힣a-z0-9]+$/giu,'');
  if(!name||exclude.test(name)||notDish.test(name)||/주류|배달료|배달비|배달팁|추가옵션|추가요금|추가금/.test(item.category||''))return [];
  const raw=name.replace(/(?:크기|사이즈|보통|미니|한마리)$/u,'');
  for(const f of endings){
    if(name.endsWith(f)||name.endsWith(f+'소')||name.endsWith(f+'중')||name.endsWith(f+'대')){
      if(f==='죽'&&(!/죽$/.test(name)||/반죽$/.test(name)))continue;
      if(f==='차'&&!/차$/.test(name))continue;
      if(f==='국수'&&/쌀국수|칼국수|막국수/.test(name))continue;
      result.add(f);
    }
  }
  if(/^(?:한마리|두마리|옛날)?통닭$/.test(name))result.add('치킨');
  if(/(?:버거)$/.test(name))result.add('햄버거');
  if(/(?:회|회무침)$/.test(name)&&/회|해산물/.test(store.category))result.add('회');
  if((!result.size||result.size===1&&result.has('중국집'))&&/^[가-힣]{2,}$/u.test(raw)&&
      !/^(?:매운|순한|간장|양념|오리지널|후라이드|한마리|인분|소형|대형|중형|아이스|따뜻한|시그니처|국내산|국산)$/.test(raw))result.add(raw);
  return [...result];
}
export function eligibleLocal(type,price){
  if(type==='치킨')return price>=8000;
  if(type==='피자')return price>=5000;
  if(type==='족발'||type==='보쌈')return price>=5000;
  return price>=1000;
}

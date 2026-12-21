// Match the complete label. A missing portion, size or bundle never means "regular".
const clean=s=>String(s??'').normalize('NFC').replace(/[！-～]/gu,c=>String.fromCharCode(c.charCodeAt(0)-0xfee0))
  .replace(/[™®]/gu,'').trim().replace(/\s+/gu,' ');
const compact=s=>s.replace(/(?<!\d) | (?!\d)/gu,'');
const amount='\\d+(?:[.,]\\d+)?(?:\\s*[~～\\-]\\s*\\d+(?:[.,]\\d+)?)?\\s*(?:인분|인용|인(?![가-힣])|마리|조각|개입|개|인치|피스|알|병|팩|매|줄|꼬치|kg|g|ml|l|oz|pcs?|그램|리터|밀리리터|온스)(?![a-z])';
const size='특대|대형|중형|소형|대|중|소|특|미니|보통|곱빼기|곱배기|라지|미디엄|스몰|레귤러|점보|소자|중자|대자|XL|XXL|XS|S|M|L|R|ICE|HOT|단품|세트|셋트|콤보';
const dimension='(?:'+amount+'|'+size+')';
const suffix=new RegExp('(?:\\s*[\\[(]\\s*('+dimension+')\\s*[\\])]|\\s+('+dimension+'))$','iu');
const extra=new RegExp(amount+'|(?:^|[\\s([,/·])('+size+')(?=$|[\\s)\\],/·])|단품|세트|셋트|콤보|곱빼기|곱배기|순살|뼈치킨|반마리|한마리|비조리','giu');
const unit=s=>compact(s).replace(/(\d)(kg|g|ml|l|oz|pcs?)\b/gi,(_,n,u)=>n+u.toLowerCase()).replace(/^셋트$/,'세트');
const generic=/^(?:[a-z\d.()~\-가나다라]*?(?:인분?|인용|가족|커플|혼밥|실속|추천|특선|모둠|모듬|스페셜)?(?:세트|셋트|콤보|set)(?:메뉴)?[a-z\d.]*|[a-z]|[\d.()~\-]+|\d+(?:인분?|인용|개|개입|g|kg|ml|l|조각)|단품메뉴|메뉴|단품|추가|기타|옵션|추천|선택|기본|변경|사이즈|대표메뉴|안내|주문|맛선택|특대|대|중|소|보통|미니|일반|특|무료|서비스|포장|배달|증정|매장|리뷰|이벤트|음료|주류|맛|곱빼기|반반|순살|간장|양념|후라이드|오리지널|매운맛|순한맛|보통맛|HOT|ICE|XL)$/iu;
export function identity(item){
  let name=clean(item.name);
  if(!name||/https?:|www\.|배달(?:료|비|팁)|할증|거리추가|^\W*\d+(?:\.\d+)?(?:km|킬로미터)(?:이내|이상|초과)?$|전화문의|리뷰|수저포크|공지|주문금지|주문불가|배달불가|포장전용|방문포장|주문하지|공지사항|추가금|최소주문|별점|영업시간|원산지/i.test(compact(name)))return null;
  const specs=[];
  for(let m;(m=name.match(suffix));){
    specs.unshift(unit(m[1]||m[2]));
    name=name.slice(0,m.index).trim();
  }
  const base=unit(name);
  if(!/[가-힣a-z0-9]/iu.test(base)||generic.test(base)||(/세트|셋트|콤보/i.test(specs.join(''))&&/^(?:[a-z\d.]+|커플|가족|혼밥|실속|모둠|모듬|스페셜|특선|추천|\d+인분?)$/i.test(base)))return null;
  const label=base+specs.map(s=>'('+s+')').join('');
  const hints=new Set();
  for(const field of [item.category,item.description]){
    for(const m of clean(field).matchAll(extra)){
      const v=unit(m[1]||m[0]);
      if(!specs.includes(v)&&!label.includes('('+v+')'))hints.add(v);
    }
  }
  const bundle=/세트|셋트|콤보|[+]|set\b/i.test(label)||hints.has('세트')||hints.has('콤보');
  const detail=clean(item.description);
  if(bundle&&/택\s*\d|선택\s*가능|중\s*선택/.test(detail))return null;
  // Match bundle composition without exposing the source description in a page or URL.
  const composition=bundle?compact(detail):'';
  const title=label+(hints.size?' · '+[...hints].sort().join(' · '):'');
  return {title,match:composition?JSON.stringify([title,composition]):title};
}

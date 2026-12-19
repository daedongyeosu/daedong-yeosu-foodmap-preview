(() => {
  const area = document.getElementById('menu-finder');
  if (!area) return;
  const input = area.querySelector('input'), status = area.querySelector('#matches');
  const shops = document.getElementById('shop-search'), dishes = document.getElementById('dish-search');
  const normalize = text => text.normalize('NFC').toLowerCase()
    .replace(/[（\[]/gu,'(').replace(/[）\]]/gu,')').replace(/\s+/gu,'');
  const size = /(?:^|\s|\()(특대|소|중|대|미니|보통|곱빼기|xs|s|m|l|xl|xxl|r|라지|미디엄|스몰)\)?$/iu;
  const cache = new Map();
  const cityGuides = [...area.parentElement.querySelectorAll('#topic + ul.directory li')].map(li=>{
    const link=li.querySelector('a');
    return [link.textContent,link.getAttribute('href'),Number.parseInt(li.querySelector('small').textContent,10)];
  });
  let serial = 0;
  function load(key) {
    if (!cache.has(key)) cache.set(key, fetch('/menus/compare-'+key+'.json').then(r => {
      if (!r.ok) throw Error();
      return r.json();
    }).catch(err => { cache.delete(key); throw err; }));
    return cache.get(key);
  }
  function show(box, rows) {
    const list = box.querySelector('ul'), more = box.querySelector('button');
    list.replaceChildren();
    box.hidden = !rows.length;
    let offset = 0;
    function append() {
      for (const [name, path, count] of rows.slice(offset,offset+10)) {
        const li = document.createElement('li'), a = document.createElement('a'), n = document.createElement('small');
        a.href = path;
        a.textContent = name;
        n.textContent = box===shops ? (count ? '비교 메뉴 '+count+'개' : '메뉴 보기') : count+'곳';
        li.append(a,n);
        list.append(li);
        offset++;
      }
      more.hidden = offset>=rows.length;
    }
    more.onclick = append;
    append();
  }
  function locations(label) {
    return label.endsWith('권') ? label.slice(0,-1).split('·').map(s=>s+'동') : [label];
  }
  async function search() {
    const raw = input.value.trim().replace(/（/gu,'(').replace(/）/gu,')');
    const id = ++serial;
    shops.hidden = dishes.hidden = true;
    status.textContent = '';
    if (!raw) return;
    status.textContent = '찾고 있습니다.';
    try {
      const stores = (await load('stores')).filter(r=>/^\/menus\/[a-f0-9]{16}\/$/.test(r[1]));
      if (id!==serial) return;
      const terms = raw.replace(/^여수맛지도\s*(?=\S)/u,'').replace(/^여수시?\s+/u,'').split(/\s+/u);
      const places = new Set(stores.flatMap(r=>locations(r[3])).filter(Boolean));
      const place = terms.find(t=>places.has(t));
      const text = terms.filter(t=>t!==place).join(' ');
      const typed = text.replace(/(?:\s+(?:배달|주문앱별|배달앱별|가격|맛집|가격비교|비교|배달가격|메뉴|최저가|최소비용|비교해줘|얼마야|배민|쿠팡이츠|먹깨비|땡겨요|요기요))+[?？]?$/u,'').replace(/(?<=[가-힣])가격(?:비교)?$/u,'');
      const query = normalize(typed.replace(size,'($1)'));
      const plain = query.replace(/[()]/gu,'');
      function matches(label) {
        const name = normalize(label);
        if (size.test(typed)) return name.startsWith(query) || (query.startsWith('(') && name.includes(query));
        const s = name.replace(/[()]/gu,''), at = s.indexOf(plain);
        return at>=0 && !(/^\d/u.test(plain) && at && /\d/u.test(s[at-1]));
      }
      const local = place ? stores.filter(r=>locations(r[3]).includes(place)) : stores;
      const names = new Map();
      if (place && query) {
        const keys = new Set(local.map(r=>r[4]).filter(k=>/^[a-f0-9]{14}$/.test(k)));
        await Promise.all([...keys].map(async k=>names.set(k,await load('area-'+k))));
      }
      if (id!==serial) return;
      const hits = [];
      for (const [name,url,count,district,k] of local) {
        const items = names.get(k)?.[url.split('/')[2]] || [];
        const exact = items.find(r=>normalize(r[0])===query);
        const item = exact || items.find(r=>matches(r[0]));
        if (!item && !matches(name)) continue;
        const link = item && /^[a-f0-9]{14}$/.test(item[1]) ? url+'#m-'+item[1] : url;
        const score = (district===place?4:0)+(normalize(name)===query?3:exact?2:item?1:0);
        hits.push([district ? name+' · '+district : name,link,count,score]);
      }
      hits.sort((a,b)=>b[3]-a[3]);
      const results = place ? (await load('local')).filter(([name,url])=>
        /^\/compare\/local-[a-f0-9]{12}\/$/.test(url)&&locations(name.split(' ')[0]).includes(place)&&matches(name.slice(name.indexOf(' ')+1)))
        .sort((a,b)=>Number(b[0]===place+' '+query)-Number(a[0]===place+' '+query)||b[2]-a[2]) : (await load('list')).filter(([name,url])=>
        /^\/compare\/dish-[a-f0-9]{12}\/$/.test(url) && matches(name))
        .sort((a,b)=>Number(normalize(b[0])===query)-Number(normalize(a[0])===query)||b[2]-a[2]);
      if (id!==serial) return;
      const guide=!place&&cityGuides.find(([label])=>normalize(label)===normalize('여수 '+query+' 가격 비교'));
      if(guide)results.unshift(guide);
      area.insertBefore(results.length && !hits.some(r=>r[3]===3) ? dishes : shops,area.querySelector('div'));
      dishes.querySelector('h3').textContent=place?'동네별 음식 가격 보기':guide?'여수 전체와 세부 메뉴 가격 보기':'여러 가게의 같은 메뉴 비교';
      show(shops,hits);
      show(dishes,results);
      status.textContent = place ? place+' 및 해당 권역 · 음식별 페이지 '+results.length+'개 · 관련 가게 '+hits.length+'곳'
        : hits.length || results.length ? '가게 '+hits.length+'곳 · 비교 메뉴 '+results.length+'개' : '결과가 없습니다. 음식이나 가게 이름을 짧게 입력해 보세요.';
    } catch {
      if (id===serial) status.textContent = '아래 가게 메뉴판 또는 가나다순 목록에서 찾아주세요.';
    }
  }
  area.hidden = false;
  input.addEventListener('input',search);
  search();
})();

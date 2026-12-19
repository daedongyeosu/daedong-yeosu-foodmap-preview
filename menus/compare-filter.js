(() => {
  function setup(area, shop) {
    if (!area) return;
    const input = area.querySelector('input'), status = area.querySelector('p');
    const list = area.querySelector('ul'), more = area.querySelector('button');
    const normalize = text => text.normalize('NFC').toLowerCase()
      .replace(/[（\[]/gu,'(').replace(/[）\]]/gu,')').replace(/\s+/gu,'');
    const size = /(?:^|\s|\()(특대|소|중|대|미니|보통|곱빼기|xs|s|m|l|xl|xxl|r|라지|미디엄|스몰)\)?$/iu;
    let source, matches = [], offset = 0, serial = 0;
    function showMore() {
      for (const [name, path, stores] of matches.slice(offset, offset + 30)) {
        const li = document.createElement('li'), a = document.createElement('a'), n = document.createElement('small');
        a.href = path;
        a.textContent = name;
        n.textContent = shop ? (stores ? '앱 비교 '+stores+'개' : '메뉴 보기') : stores + '곳';
        li.append(a, n);
        list.append(li);
        offset++;
      }
      more.hidden = offset >= matches.length;
      list.hidden = offset === 0;
    }
    async function search() {
      const typed = input.value.trim().replace(/（/gu,'(').replace(/）/gu,')');
      const query = normalize(shop ? typed : typed.replace(size,'($1)')), id = ++serial;
      offset = 0;
      list.replaceChildren();
      list.hidden = more.hidden = true;
      status.textContent = '';
      if (!query) return;
      status.textContent = shop ? '가게를 찾고 있습니다.' : '메뉴를 찾고 있습니다.';
      try {
        source ??= fetch(shop ? '/menus/compare-stores.json' : '/menus/compare-list.json').then(async response => {
          if (!response.ok) throw Error();
          const rows = await response.json();
          const valid = shop ? /^\/menus\/[a-f0-9]{16}\/$/ : /^\/compare\/dish-[a-f0-9]{12}\/$/;
          return rows.filter(([,url]) => valid.test(url))
            .map(([name,url,count,district]) => [shop && district ? name+' · '+district : name,url,count,normalize(name)]);
        });
        const rows = await source;
        if (serial !== id) return;
        const plain = query.replace(/[()]/gu,'');
        const digits = /^\d/u.test(plain);
        matches = rows.filter(r => {
          if (!shop && size.test(typed)) return r[3].startsWith(query) || (query.startsWith('(') && r[3].includes(query));
          const name = r[3].replace(/[()]/gu,'');
          const at = name.indexOf(plain);
          return at >= 0 && !(digits && at && /\d/u.test(name[at-1]));
        }).sort((a,b) =>
          Number(b[3]===query)-Number(a[3]===query) || b[2]-a[2]);
        status.textContent = shop ? (matches.length ? '가게 '+matches.length+'곳 · 앱 비교는 가격이 두 개 이상인 메뉴 수입니다.' : '가게 이름을 짧게 입력해 보세요.')
          : matches.length ? '비교 메뉴 '+matches.length.toLocaleString('ko-KR')+'개' : '일치하는 메뉴가 없습니다. 메뉴명을 짧게 입력해 보세요.';
        showMore();
      } catch {
        source = null;
        if (serial === id) status.textContent = shop ? '전체 가게 메뉴판에서 찾아주세요.' : '아래 가나다순 전체 목록에서 찾아주세요.';
      }
    }
    area.hidden = false;
    input.addEventListener('input', search);
    more.addEventListener('click', showMore);
    search();
  }
  setup(document.getElementById('shop-search'), true);
  setup(document.getElementById('menu-finder'), false);
})();

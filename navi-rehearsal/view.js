export function readDestination(fragment) {
  const params = new URLSearchParams(fragment.slice(1));
  const type = params.get('point');
  const name = {pickup: '시연 픽업지', dropoff: '시연 배달지'}[type];
  const lat = Number(params.get('lat'));
  const lng = Number(params.get('lng'));
  if (!['pickup', 'dropoff'].includes(type) || !Number.isFinite(lat) || !Number.isFinite(lng) ||
      lat < 34.5 || lat > 35 || lng < 127.3 || lng > 128) return null;
  return {name, lat, lng};
}

function renderMap(destination, key, status) {
  const script = document.createElement('script');
  const url = new URL('https://dapi.kakao.com/v2/maps/sdk.js');
  url.search = new URLSearchParams({appkey: key, autoload: 'false'});
  script.src = url.href;
  script.onload = () => {
    if (!window.kakao?.maps?.load) {
      status.textContent = '지도는 카카오맵 크게 보기에서 열 수 있습니다.';
      return;
    }
    window.kakao.maps.load(() => {
      const mapRoot = document.querySelector('#rehearsal-map');
      mapRoot.hidden = false;
      const center = new window.kakao.maps.LatLng(destination.lat, destination.lng);
      const map = new window.kakao.maps.Map(mapRoot, {center, level: 4});
      new window.kakao.maps.Marker({map, position: center, title: destination.name});
    });
  };
  script.onerror = () => {status.textContent = '지도는 카카오맵 크게 보기에서 열 수 있습니다.';};
  document.head.append(script);
}

function mount() {
  if (location.hostname !== 'preview.daedongmap.com') return;
  const destination = readDestination(location.hash);
  if (!destination) return;
  document.querySelector('#destination-title').textContent = destination.name;
  const description = document.querySelector('#description');
  const status = document.querySelector('#navigation-status');
  const mapLink = document.querySelector('#open-kakao-map');
  const start = document.querySelector('#start-navigation');
  document.querySelector('#route-actions').hidden = false;
  mapLink.href = 'https://map.kakao.com/link/map/' +
    encodeURIComponent(destination.name) + ',' + destination.lat + ',' + destination.lng;
  const key = window.DAEDONG_KAKAO_JAVASCRIPT_KEY;
  if (key) renderMap(destination, key, status);
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (!mobile) {
    description.textContent = '휴대폰에서 이 화면을 열면 카카오내비를 시작할 수 있습니다. PC에서는 카카오맵을 열 수 있습니다.';
    return;
  }
  description.textContent = '버튼을 누르면 휴대폰의 카카오내비에서 이 목적지로 길안내를 시작합니다.';
  try {
    if (!key || !window.Kakao?.init) throw Error('Kakao SDK unavailable');
    if (!window.Kakao.isInitialized()) window.Kakao.init(key);
    if (!window.Kakao.Navi?.start) throw Error('Kakao Navi unavailable');
  } catch {
    status.textContent = '카카오내비를 불러오지 못했습니다. 카카오맵에서 확인해 주세요.';
    return;
  }
  start.disabled = false;
  start.addEventListener('click', () => {
    try {
      window.Kakao.Navi.start({name: destination.name, x: destination.lng, y: destination.lat,
        coordType: 'wgs84'});
    } catch {
      status.textContent = '카카오내비를 열지 못했습니다. 카카오맵에서 확인해 주세요.';
    }
  });
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'complete') mount();
  else window.addEventListener('load', mount, {once: true});
  window.addEventListener('hashchange', () => {
    document.querySelector('#start-navigation').disabled = true;
    location.reload();
  });
}

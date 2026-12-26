// Enable only after AdSense marks daedongmap.com ready, updating the notice,
// checking regional consent/CMP requirements and reviewing the release tests.
const siteReady = false;
const menu = /^https:\/\/daedongmap\.com\/menus\/[a-f0-9]{16}\/$/;
const comparison = /^https:\/\/daedongmap\.com\/compare\/(?:dish|local)-[a-f0-9]{12}\/$/;

// Build-time only. Never accept an activation signal from the browser.
export function menuFooterAd({url, preview, count}, ready = siteReady) {
  if (ready !== true || preview !== false || !Number.isInteger(count)) return '';
  if (!(menu.test(url) && count >= 3 || comparison.test(url) && count >= 2)) return '';
  return `<aside aria-label="광고" style="margin:48px auto 32px;padding:20px 0;border-top:1px solid #ddd;text-align:center">
<small>광고</small>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7063102557424388"
     crossorigin="anonymous"></script>
<!-- 여수맛지도 메뉴·가격 비교 하단 -->
<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="ca-pub-7063102557424388"
     data-ad-slot="4130539319"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>
</aside>`;
}

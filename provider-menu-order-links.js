(() => {
  'use strict';

  const stores = {
  "eb1005c7067bc9d4": {
    "coupang": {
      "storefront": "https://web.coupangeats.com/share?storeId=1099040&dishId&key=d420a416-ba51-4ba5-915b-a5681ef550e4",
      "items": {
        "coupang-653328-1": {
          "name": "왕족발 (국내산 앞다리)",
          "url": "https://web.coupangeats.com/share?storeId=1099040&dishId=130740217&key=721b4aa0-f7f8-49aa-ba4c-e4d1005bdcf3"
        },
        "coupang-653328-2": {
          "name": "왕족발+불족발 (국내산앞다리)",
          "url": "https://web.coupangeats.com/share?storeId=1099040&dishId=130740220&key=9ae83cf1-129a-4c90-8f75-a22ed2e0ff2e"
        },
        "coupang-653328-3": {
          "name": "보쌈",
          "url": "https://web.coupangeats.com/share?storeId=1099040&dishId=130740219&key=75127efc-9af1-44b0-86bf-e851f7b01951"
        },
        "coupang-653328-5": {
          "name": "왕족발+불족발",
          "url": "https://web.coupangeats.com/share?storeId=1099040&dishId=130740214&key=6635ddff-6715-4722-ac62-d9746d51e28d"
        },
        "coupang-653328-6": {
          "name": "보쌈+족발",
          "url": "https://web.coupangeats.com/share?storeId=1099040&dishId=130740215&key=870d9ab9-3434-4eae-b798-faa70cd63dab"
        },
        "coupang-653328-7": {
          "name": "보쌈+불족발",
          "url": "https://web.coupangeats.com/share?storeId=1099040&dishId=130740216&key=1bb55248-88ba-4bf3-b4c8-70b49ddba087"
        },
        "coupang-653328-9": {
          "name": "보쌈김치 추가 (무채+배추김치)",
          "url": "https://web.coupangeats.com/share?storeId=1099040&dishId=130740211&key=c225760d-85ed-4a1b-be33-1b48bcb44ff9"
        },
        "coupang-653328-10": {
          "name": "쟁반국수",
          "url": "https://web.coupangeats.com/share?storeId=1099040&dishId=130740212&key=0677568c-6b0f-4020-a69a-ea06ee27a3e4"
        }
      }
    }
  },
  "0ee3922e77afa736": {
    "coupang": {
      "storefront": "https://web.coupangeats.com/share?storeId=727310&dishId=&key=59be27aa-b3fd-4b0c-93a0-a84b028b3fec",
      "items": {
        "baemin-10550250-4455995": {
          "name": "왕족",
          "url": "https://web.coupangeats.com/share?storeId=727310&dishId=78038799&key=affed3b9-5c8e-4090-b0ea-8df9a56ca56e"
        },
        "baemin-10550250-4456009": {
          "name": "왕불족",
          "url": "https://web.coupangeats.com/share?storeId=727310&dishId=78038801&key=1224e019-07d5-4fec-852d-3915dacbfd34"
        },
        "baemin-10550250-4456001": {
          "name": "보쌈",
          "url": "https://web.coupangeats.com/share?storeId=727310&dishId=78038800&key=a2eeade3-4de6-4df7-82fe-e74d6ce45743"
        }
      }
    }
  }
};
  const normalized = value => String(value ?? '').normalize('NFKC').replace(/\s+/gu, '');

  function href(storeId, key, item, storefront) {
    if (!item || !Object.hasOwn(stores, storeId) || !Object.hasOwn(stores[storeId], key)) return '';
    const provider = stores[storeId][key];
    if (provider.storefront !== storefront) return '';
    const candidates = new Set();
    for (const id of new Set([item.id, ...(item.__sourceIds || [])])) {
      if (!Object.hasOwn(provider.items, id)) continue;
      const entry = provider.items[id];
      if (normalized(entry.name) === normalized(item.name)) candidates.add(entry.url);
    }
    return candidates.size === 1 ? [...candidates][0] : '';
  }

  window.daedongProviderMenuLinks = Object.freeze({href});
})();

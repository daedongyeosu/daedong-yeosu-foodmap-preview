(() => {
  'use strict';

  // Menu-level Baemin routes verified on the installed app for each shop.
  const stores = {
    "e5e7f54b55792418": {
      "storeId": "e5e7f54b55792418",
      "baeminStoreUrl": "https://s.baemin.com/ri000PPEQKDIl",
      "menus": {
        "reviewed-store-77908f53a7c5502e": {
          "name": "본가 김치찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865346&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-store-23d023452cb77751": {
          "name": "본가 김치찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865348&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-store-140b43a831d028b7": {
          "name": "한그릇 김치찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865345&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-store-66a03798215fe8af": {
          "name": "한그릇 김치찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865347&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-store-90d63d5fb2293b7d": {
          "name": "공기밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865349&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-store-be4a1613a917a06c": {
          "name": "스프라이트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865350&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-store-767411ba9f55117b": {
          "name": "코카콜라",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865351&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-store-1ffccc8544ffdb2b": {
          "name": "코카콜라 제로",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865352&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-store-6b58c90b0dcadbed": {
          "name": "암바사",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865353&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-store-f7b9607a622e5baf": {
          "name": "환타",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865354&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-store-7966ce33dff65aa3": {
          "name": "참이슬 후레쉬",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995950&menuDetail_shopNo=14995950&menuDetail_menuNo=1050865355&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "24fcbda4e865eaea": {
      "storeId": "24fcbda4e865eaea",
      "baeminStoreUrl": "https://s.baemin.com/OS000MG03NGef",
      "menus": {
        "reviewed-baemin-99914c69e882d622": {
          "name": "[국내산앞발]인생족발(꼭필요한것만 골라담아요)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=55594120&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-6451bd8ef1a03273": {
          "name": "[인생보쌈]삼겹수육(꼭필요한것만 골라담아요)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=1050846292&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-c0735fda0563e644": {
          "name": "[국내산뒷발]반반셋트(꼭필요한것만 골라담아요)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=55594053&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-47e6ede87d619e77": {
          "name": "[국내산앞발]인생불족발(꼭필요한것만 골라담아요)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=55594143&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-e5a6de12de657800": {
          "name": "[국내산앞발]반반셋트(꼭필요한것만 골라담아요)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=1050811809&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-3e1a6aa4206a91e4": {
          "name": "공기밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=55594192&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-2985d0a6b69ce0f8": {
          "name": "셀프김가루주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=55594196&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-582257deb3cba558": {
          "name": "상추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=55594208&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-c1ff301a62538f44": {
          "name": "고추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=55594217&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-5f73f50bd152e474": {
          "name": "콜라190ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=55594175&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-9e5d40b28f17b480": {
          "name": "사이다190ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=55594182&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-048b5b46c1840d9a": {
          "name": "[국내산뒷발]인생족발 (꼭필요한것만 골라담아요)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=55594150&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-a5a15a32f731a9c0": {
          "name": "[혼족] 1인족발 +오뎅탕(오픈써비스)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=1050812328&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "reviewed-baemin-5ae2ba91e29a2150": {
          "name": "[혼술]1인삼겹수육보쌈 +오뎅탕(오픈써비스)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=12029124&menuDetail_shopNo=12029124&menuDetail_menuNo=1041582483&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    }
  };

  function menuName(value) {
    return String(value ?? '').normalize('NFKC').replace(/\s+/gu, '');
  }

  function href(storeId, item, storefrontUrl) {
    if (!item || !Object.hasOwn(stores, storeId)) return '';
    const store = stores[storeId];
    if (storefrontUrl !== store.baeminStoreUrl) return '';

    const name = menuName(item.name);
    const links = new Set();
    for (const id of new Set([item.id, ...(item.__sourceIds || [])])) {
      if (!Object.hasOwn(store.menus, id)) continue;
      const entry = store.menus[id];
      if (menuName(entry.name) !== name) continue;
      links.add(entry.links.baemin);
    }
    return links.size === 1 ? [...links][0] : '';
  }

  window.daedongBaeminSelectedMenus = Object.freeze({href});
})();

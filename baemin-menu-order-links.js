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
    },
    "047380ef9cb762d6": {
      "storeId": "047380ef9cb762d6",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14446174",
      "menus": {
        "baemin-14446174-1016801895": {
          "name": "솔티드 커피 쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14446174&menuDetail_shopNo=14446174&menuDetail_menuNo=1016801895&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14446174-1016801970": {
          "name": "흑당 미숫가루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14446174&menuDetail_shopNo=14446174&menuDetail_menuNo=1016801970&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14446174-1016801937": {
          "name": "아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14446174&menuDetail_shopNo=14446174&menuDetail_menuNo=1016801937&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14446174-1016801969": {
          "name": "카모마일",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14446174&menuDetail_shopNo=14446174&menuDetail_menuNo=1016801969&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14446174-1016801958": {
          "name": "모과 허니 홍초에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14446174&menuDetail_shopNo=14446174&menuDetail_menuNo=1016801958&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14446174-1016801936": {
          "name": "보틀아메리카노 XL",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14446174&menuDetail_shopNo=14446174&menuDetail_menuNo=1016801936&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14446174-1016801928": {
          "name": "디카페인 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14446174&menuDetail_shopNo=14446174&menuDetail_menuNo=1016801928&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14446174-1016801927": {
          "name": "시나몬 커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14446174&menuDetail_shopNo=14446174&menuDetail_menuNo=1016801927&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "06fd6ab0d891d542": {
      "storeId": "06fd6ab0d891d542",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14905932",
      "menus": {
        "baemin-14905932-229060148": {
          "name": "매운닭발꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060148&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060167": {
          "name": "김치우동",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060167&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-239703078": {
          "name": "스테미너 매콤장어꼬치&일본식 계란말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=239703078&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-233113990": {
          "name": "쭈꾸미볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=233113990&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-233116037": {
          "name": "김치말이국수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=233116037&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-233120131": {
          "name": "맥앤치즈골든마운틴",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=233120131&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060177": {
          "name": "모둠오뎅",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060177&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060174": {
          "name": "알탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060174&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060170": {
          "name": "국물떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060170&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060144": {
          "name": "닭껍질꼬치(간장/매운)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060144&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060145": {
          "name": "버터향오징어입꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060145&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060147": {
          "name": "매운닭살꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060147&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060149": {
          "name": "모래집 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060149&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060150": {
          "name": "통날개 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060150&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060151": {
          "name": "아스파라거스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060151&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060152": {
          "name": "팽이버섯말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060152&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060196": {
          "name": "치즈사리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060196&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060216": {
          "name": "머스타드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060216&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060217": {
          "name": "와사비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060217&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060153": {
          "name": "민치꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060153&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060154": {
          "name": "깻잎말이꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060154&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060155": {
          "name": "매운날개꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060155&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060156": {
          "name": "시샤모구이&쥐포구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060156&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060165": {
          "name": "새우볼 튀김 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060165&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060168": {
          "name": "닭발볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060168&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060169": {
          "name": "치즈닭갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060169&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060171": {
          "name": "골뱅이무침&쫄면",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060171&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060172": {
          "name": "돈꼬츠어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060172&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060173": {
          "name": "매콤해물듬뿍어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060173&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060175": {
          "name": "부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060175&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060176": {
          "name": "교자전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060176&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060178": {
          "name": "대창전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060178&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060179": {
          "name": "어묵매운탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060179&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060180": {
          "name": "향라치킨윙튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060180&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060181": {
          "name": "벌집껍데기볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060181&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060182": {
          "name": "통마늘닭똥집(모래집)볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060182&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060184": {
          "name": "사천볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060184&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-230428385": {
          "name": "칼칼바지락 유부많이탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=230428385&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-230430432": {
          "name": "쭈꾸미 볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=230430432&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060199": {
          "name": "야끼교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060199&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060200": {
          "name": "수교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060200&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060201": {
          "name": "닭목살구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060201&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060203": {
          "name": "황도",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060203&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060157": {
          "name": "테바사키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060157&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060158": {
          "name": "치킨가라아게",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060158&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060159": {
          "name": "버팔로치킨 윙&봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060159&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060160": {
          "name": "크리스피치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060160&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060161": {
          "name": "진미채튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060161&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060162": {
          "name": "모래집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060162&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060163": {
          "name": "오지치즈 프라이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060163&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060164": {
          "name": "튀김꼬치 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060164&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060166": {
          "name": "대왕모둠오징어 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060166&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060186": {
          "name": "팝콘감자&우유튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060186&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060187": {
          "name": "닭발&닭똥집(모래집)튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060187&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060188": {
          "name": "미니피쉬앤칩스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060188&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060189": {
          "name": "튀김고명세트(김말이,야채튀김,오징어튀김,어묵)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060189&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060190": {
          "name": "치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060190&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060191": {
          "name": "푸실리샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060191&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060192": {
          "name": "마카로니샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060192&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060193": {
          "name": "맥앤치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060193&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060194": {
          "name": "콘치즈마요",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060194&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060195": {
          "name": "우동사리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060195&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060197": {
          "name": "셀프주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060197&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060198": {
          "name": "치즈계란찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060198&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060204": {
          "name": "노가리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060204&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060205": {
          "name": "한치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060205&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060206": {
          "name": "반건오징어",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060206&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060207": {
          "name": "먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060207&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060208": {
          "name": "육포품은먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060208&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060209": {
          "name": "초절임",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060209&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060210": {
          "name": "오복채",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060210&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060211": {
          "name": "어니언크림",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060211&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060212": {
          "name": "마라소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060212&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060213": {
          "name": "치폴레소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060213&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060214": {
          "name": "치킨소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060214&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060215": {
          "name": "케찹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060215&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905932-229060218": {
          "name": "마요네즈+시치미",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905932&menuDetail_shopNo=14905932&menuDetail_menuNo=229060218&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "ad048aa4b5d08676": {
      "storeId": "ad048aa4b5d08676",
      "baeminStoreUrl": "https://s.baemin.com/n3000kXlfcFmt",
      "menus": {
        "baemin-13732058-96869412": {
          "name": "간짜장",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869412&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869420": {
          "name": "해물짬뽕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869420&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869519": {
          "name": "해물쟁반짜장",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869519&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869531": {
          "name": "볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869531&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869687": {
          "name": "탕수육",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869687&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869415": {
          "name": "삼선짜장",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869415&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-101661638": {
          "name": "우동",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=101661638&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869439": {
          "name": "백짬뽕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869439&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869426": {
          "name": "삼선짬뽕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869426&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-1007695236": {
          "name": "갈비탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=1007695236&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869541": {
          "name": "해물볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869541&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869603": {
          "name": "잡채밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869603&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869548": {
          "name": "짬뽕밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869548&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869611": {
          "name": "버섯덮밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869611&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869614": {
          "name": "군만두",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869614&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-105491026": {
          "name": "공기밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=105491026&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-1007678756": {
          "name": "육개장",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=1007678756&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869701": {
          "name": "깐풍기",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869701&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869723": {
          "name": "팔보채",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869723&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869732": {
          "name": "유산슬",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869732&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869741": {
          "name": "고추잡채(꽃빵)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869741&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869764": {
          "name": "깐쇼새우",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869764&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869770": {
          "name": "크림새우",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869770&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869780": {
          "name": "양장피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869780&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869906": {
          "name": "콜라",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869906&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-96869911": {
          "name": "사이다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=96869911&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-100074624": {
          "name": "참이슬 후레쉬",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=100074624&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-100074632": {
          "name": "진로",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=100074632&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-100074635": {
          "name": "카스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=100074635&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13732058-100074638": {
          "name": "테라",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13732058&menuDetail_shopNo=13732058&menuDetail_menuNo=100074638&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "5233682f15837375": {
      "storeId": "5233682f15837375",
      "baeminStoreUrl": "https://s.baemin.com/5D000MCObcjSt",
      "menus": {
        "baemin-14794702-1040653699": {
          "name": "아귀찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14794702&menuDetail_shopNo=14794702&menuDetail_menuNo=1040653699&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14794702-1040653702": {
          "name": "아귀탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14794702&menuDetail_shopNo=14794702&menuDetail_menuNo=1040653702&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14794702-1040653703": {
          "name": "서대회",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14794702&menuDetail_shopNo=14794702&menuDetail_menuNo=1040653703&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14794702-1040744873": {
          "name": "코카콜라",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14794702&menuDetail_shopNo=14794702&menuDetail_menuNo=1040744873&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14794702-1040744874": {
          "name": "스프라이트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14794702&menuDetail_shopNo=14794702&menuDetail_menuNo=1040744874&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "5b37fa6bbddee3f6": {
      "storeId": "5b37fa6bbddee3f6",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=13286424",
      "menus": {
        "baemin-13286424-59378366": {
          "name": "김치찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13286424&menuDetail_shopNo=13286424&menuDetail_menuNo=59378366&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13286424-59378401": {
          "name": "쭈꾸미볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13286424&menuDetail_shopNo=13286424&menuDetail_menuNo=59378401&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13286424-59378409": {
          "name": "소불고기",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13286424&menuDetail_shopNo=13286424&menuDetail_menuNo=59378409&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13286424-59378417": {
          "name": "바베큐삼겹구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13286424&menuDetail_shopNo=13286424&menuDetail_menuNo=59378417&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13286424-59378427": {
          "name": "김치찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13286424&menuDetail_shopNo=13286424&menuDetail_menuNo=59378427&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "72f1cb69ae28fa4c": {
      "storeId": "72f1cb69ae28fa4c",
      "baeminStoreUrl": "https://s.baemin.com/mO000nyHtm9P1",
      "menus": {
        "baemin-13616957-86136685": {
          "name": "한방오리불고기(조리,비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13616957&menuDetail_shopNo=13616957&menuDetail_menuNo=86136685&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13616957-86136692": {
          "name": "생오리(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13616957&menuDetail_shopNo=13616957&menuDetail_menuNo=86136692&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13616957-86136704": {
          "name": "오리훈제",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13616957&menuDetail_shopNo=13616957&menuDetail_menuNo=86136704&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13616957-86603656": {
          "name": "참이슬후레쉬",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13616957&menuDetail_shopNo=13616957&menuDetail_menuNo=86603656&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13616957-86603662": {
          "name": "진로",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13616957&menuDetail_shopNo=13616957&menuDetail_menuNo=86603662&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "b2118ef921199334": {
      "storeId": "b2118ef921199334",
      "baeminStoreUrl": "https://s.baemin.com/Gz000lZ5BscWM",
      "menus": {
        "baemin-14741339-1036722974": {
          "name": "아구탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14741339&menuDetail_shopNo=14741339&menuDetail_menuNo=1036722974&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14741339-1036722975": {
          "name": "낙지볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14741339&menuDetail_shopNo=14741339&menuDetail_menuNo=1036722975&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14741339-1036722971": {
          "name": "야채불고기백반",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14741339&menuDetail_shopNo=14741339&menuDetail_menuNo=1036722971&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14741339-1036722977": {
          "name": "김치찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14741339&menuDetail_shopNo=14741339&menuDetail_menuNo=1036722977&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14741339-1036722978": {
          "name": "명태탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14741339&menuDetail_shopNo=14741339&menuDetail_menuNo=1036722978&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "c5044cbbdf7e6fb2": {
      "storeId": "c5044cbbdf7e6fb2",
      "baeminStoreUrl": "https://s.baemin.com/tz000oGRONapr",
      "menus": {
        "baemin-10799427-1050801333": {
          "name": "모듬세꼬시",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=10799427&menuDetail_shopNo=10799427&menuDetail_menuNo=1050801333&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "fbbd73a6bbd725e6": {
      "storeId": "fbbd73a6bbd725e6",
      "baeminStoreUrl": "https://s.baemin.com/nx000MIugKP0P",
      "menus": {
        "baemin-14326877-1008706486": {
          "name": "생굴회+보쌈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14326877&menuDetail_shopNo=14326877&menuDetail_menuNo=1008706486&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14326877-1009335515": {
          "name": "수육보쌈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14326877&menuDetail_shopNo=14326877&menuDetail_menuNo=1009335515&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14326877-1044705623": {
          "name": "광어회",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14326877&menuDetail_shopNo=14326877&menuDetail_menuNo=1044705623&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14326877-1044705737": {
          "name": "쥐치회",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14326877&menuDetail_shopNo=14326877&menuDetail_menuNo=1044705737&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14326877-1008706408": {
          "name": "사이다캔",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14326877&menuDetail_shopNo=14326877&menuDetail_menuNo=1008706408&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "1647958f0b30f3fe": {
      "storeId": "1647958f0b30f3fe",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14673536",
      "menus": {
        "baemin-14673536-196129624": {
          "name": "(아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129624&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129627": {
          "name": "(아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129627&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205665263": {
          "name": "디카페인 (아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205665263&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129753": {
          "name": "복숭아아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129753&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-242036832": {
          "name": "번트 흑임자 슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=242036832&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-242038880": {
          "name": "핫 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=242038880&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-242040928": {
          "name": "아이스 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=242040928&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-242042976": {
          "name": "핫 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=242042976&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-242045024": {
          "name": "아이스 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=242045024&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-240692409": {
          "name": "(핫)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=240692409&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-240694457": {
          "name": "(아이스)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=240694457&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-240696505": {
          "name": "(핫)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=240696505&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-240698553": {
          "name": "(아이스)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=240698553&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-240700601": {
          "name": "(핫)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=240700601&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-240702649": {
          "name": "(아이스)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=240702649&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-240704697": {
          "name": "(핫)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=240704697&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-240706745": {
          "name": "(아이스)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=240706745&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-240130632": {
          "name": "아그작딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=240130632&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-238107893": {
          "name": "알찬 포도 에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=238107893&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-238109940": {
          "name": "알찬 포도 요거트 스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=238109940&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-238116831": {
          "name": "알찬 옥수수 치즈팝콘 쉐이키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=238116831&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-238118878": {
          "name": "옥수수 모찌 크림샌드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=238118878&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-238120925": {
          "name": "화이트치즈팝콘",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=238120925&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-233153873": {
          "name": "로제떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=233153873&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-233156943": {
          "name": "마라떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=233156943&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-233160013": {
          "name": "매콤소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=233160013&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-233163083": {
          "name": "간장소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=233163083&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-234501101": {
          "name": "우베크림슈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=234501101&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-232201512": {
          "name": "체리레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=232201512&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-232204584": {
          "name": "청포도레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=232204584&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-232207655": {
          "name": "레인보우레드불스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=232207655&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-228952300": {
          "name": "스윗수박파인스무디미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=228952300&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-228955370": {
          "name": "스윗수박파인스무디라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=228955370&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-228958440": {
          "name": "스윗망고주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=228958440&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-228961510": {
          "name": "스윗망고요거라떼미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=228961510&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-228964580": {
          "name": "스윗망고요거라떼라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=228964580&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-228967650": {
          "name": "딸기머핀",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=228967650&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-228970720": {
          "name": "말차머핀",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=228970720&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129647": {
          "name": "(핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129647&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129648": {
          "name": "(핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129648&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231845607": {
          "name": "(아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231845607&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231848704": {
          "name": "(핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231848704&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129625": {
          "name": "(아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129625&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129649": {
          "name": "(핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129649&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129626": {
          "name": "(아이스)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129626&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129650": {
          "name": "(핫)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129650&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129652": {
          "name": "(핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129652&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129628": {
          "name": "(아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129628&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129653": {
          "name": "(핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129653&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129629": {
          "name": "(아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129629&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129651": {
          "name": "(핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129651&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129635": {
          "name": "(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129635&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129630": {
          "name": "(아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129630&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129654": {
          "name": "(핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129654&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129631": {
          "name": "(아이스)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129631&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129655": {
          "name": "(핫)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129655&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129632": {
          "name": "(아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129632&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129656": {
          "name": "(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129656&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-217590362": {
          "name": "(핫)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=217590362&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-217593594": {
          "name": "(아이스)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=217593594&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129640": {
          "name": "아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129640&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-230639227": {
          "name": "레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=230639227&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129642": {
          "name": "콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129642&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129643": {
          "name": "바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129643&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129644": {
          "name": "헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129644&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205667894": {
          "name": "디카페인 (핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205667894&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205670525": {
          "name": "디카페인 (아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205670525&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205673267": {
          "name": "디카페인 (핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205673267&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205683791": {
          "name": "디카페인 (핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205683791&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205686422": {
          "name": "디카페인 (아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205686422&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205689053": {
          "name": "디카페인 (핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205689053&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205691855": {
          "name": "디카페인 (아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205691855&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205694486": {
          "name": "디카페인 (핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205694486&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205697117": {
          "name": "디카페인 (아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205697117&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205699748": {
          "name": "디카페인 (핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205699748&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231854338": {
          "name": "디카페인 (아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231854338&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231859966": {
          "name": "디카페인 (핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231859966&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205702379": {
          "name": "디카페인 (아이스)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205702379&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205705010": {
          "name": "디카페인 (핫)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205705010&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205707646": {
          "name": "디카페인 (아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205707646&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205710277": {
          "name": "디카페인(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205710277&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205715539": {
          "name": "디카페인(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205715539&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205739873": {
          "name": "디카페인 아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205739873&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-230642674": {
          "name": "디카페인 레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=230642674&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205745135": {
          "name": "디카페인 콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205745135&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205747766": {
          "name": "디카페인 바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205747766&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-205750397": {
          "name": "디카페인 헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=205750397&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-208151851": {
          "name": "디카페인 에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=208151851&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129662": {
          "name": "(아이스)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129662&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129665": {
          "name": "(핫)저당 믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129665&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129666": {
          "name": "(아이스)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129666&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129667": {
          "name": "(핫)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129667&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231866110": {
          "name": "(핫)저당 미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231866110&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129677": {
          "name": "저당 코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129677&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129678": {
          "name": "저당 플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129678&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129679": {
          "name": "저당 딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129679&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129680": {
          "name": "저당 블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129680&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231869197": {
          "name": "저당 복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231869197&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129681": {
          "name": "저당 망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129681&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129727": {
          "name": "(아이스)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129727&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129726": {
          "name": "(핫)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129726&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129729": {
          "name": "(아이스)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129729&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129728": {
          "name": "(핫)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129728&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129607": {
          "name": "(아이스)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129607&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129608": {
          "name": "(핫)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129608&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129722": {
          "name": "딸기라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129722&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129595": {
          "name": "딸기 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129595&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231872279": {
          "name": "(아이스)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231872279&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231875363": {
          "name": "(핫)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231875363&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-222375466": {
          "name": "(아이스)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=222375466&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-222378552": {
          "name": "(핫)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=222378552&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129733": {
          "name": "타로버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129733&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129732": {
          "name": "흑설탕버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129732&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129777": {
          "name": "애플과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129777&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129778": {
          "name": "오렌지과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129778&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129785": {
          "name": "체리콕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129785&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129783": {
          "name": "크림소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129783&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129784": {
          "name": "메론소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129784&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231885018": {
          "name": "복숭아에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231885018&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231888088": {
          "name": "체리에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231888088&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231892182": {
          "name": "리치캐모마일스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231892182&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231895259": {
          "name": "제주청귤스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231895259&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231898337": {
          "name": "트로피칼스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231898337&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129779": {
          "name": "애플망고에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129779&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129780": {
          "name": "자몽에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129780&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129782": {
          "name": "레몬에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129782&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-215571195": {
          "name": "(아이스)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=215571195&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-215574272": {
          "name": "(핫)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=215574272&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-215577342": {
          "name": "(아이스)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=215577342&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-215580412": {
          "name": "(핫)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=215580412&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-208154921": {
          "name": "(아이스)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=208154921&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-208157991": {
          "name": "(핫)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=208157991&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-208161061": {
          "name": "율무프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=208161061&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129721": {
          "name": "(아이스)말차 아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129721&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129730": {
          "name": "(아이스)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129730&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129731": {
          "name": "(핫)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129731&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129750": {
          "name": "말차프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129750&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129739": {
          "name": "초코쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129739&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129738": {
          "name": "밀크쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129738&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129736": {
          "name": "에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129736&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231901563": {
          "name": "딸기쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231901563&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-224511520": {
          "name": "딸기초코쿠키스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=224511520&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231904633": {
          "name": "망고스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231904633&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129742": {
          "name": "블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129742&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129743": {
          "name": "망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129743&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129740": {
          "name": "플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129740&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129741": {
          "name": "딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129741&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231907803": {
          "name": "복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231907803&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129746": {
          "name": "자두피치스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129746&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129748": {
          "name": "쿠키앤크림프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129748&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129751": {
          "name": "자바칩프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129751&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-196129735": {
          "name": "코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=196129735&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-231910873": {
          "name": "솔티드카라멜프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=231910873&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-237095207": {
          "name": "제로 복숭아 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=237095207&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14673536-237098277": {
          "name": "제로 매실 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14673536&menuDetail_shopNo=14673536&menuDetail_menuNo=237098277&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "1832432a24199039": {
      "storeId": "1832432a24199039",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=13763476",
      "menus": {
        "baemin-13763476-230465994": {
          "name": "ICED 빅보틀 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=230465994&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204664465": {
          "name": "ICED 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204664465&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-230475202": {
          "name": "ICED 빅보틀 복숭아아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=230475202&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239771727": {
          "name": "ICED 가나 시그니처 초콜릿",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239771727&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239774285": {
          "name": "HOT 가나 시그니처 초콜릿",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239774285&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239776843": {
          "name": "ICED 가나 초코크림 오트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239776843&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239779401": {
          "name": "HOT 가나 초코크림 오트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239779401&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238475914": {
          "name": "씨앗호떡",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238475914&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238478504": {
          "name": "잡채호떡",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238478504&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-235964983": {
          "name": "아이스 바닐라 커피믹스(30T)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=235964983&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-235970099": {
          "name": "아이스 바닐라 커피믹스(100T)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=235970099&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238481094": {
          "name": "피자호떡",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238481094&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238483652": {
          "name": "팥붕어빵",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238483652&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238486210": {
          "name": "슈크림붕어빵",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238486210&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238488768": {
          "name": "반반붕어빵",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238488768&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238491358": {
          "name": "햄치즈 계란빵",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238491358&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238231983": {
          "name": "ICED 쿠로미 흑임자 크림 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238231983&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238234541": {
          "name": "HOT 쿠로미 흑임자 크림 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238234541&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238242215": {
          "name": "ICED 마이멜로디 히비스커스 청귤 티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238242215&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238244773": {
          "name": "HOT 마이멜로디 히비스커스 청귤 티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238244773&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-238247331": {
          "name": "시나모롤 딸기 쇼콜라 크런치(낱개)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=238247331&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-230470598": {
          "name": "ICED 디카페인 빅보틀 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=230470598&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-230479806": {
          "name": "ICED 빅보틀 레몬아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=230479806&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-230484410": {
          "name": "ICED 빅보틀 루이보스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=230484410&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-230489014": {
          "name": "ICED 빅보틀 얼그레이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=230489014&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-230493618": {
          "name": "ICED 빅보틀 캐모마일",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=230493618&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-230498222": {
          "name": "ICED 빅보틀 페퍼민트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=230498222&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-230502826": {
          "name": "ICED 빅보틀 히비스커스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=230502826&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204659670": {
          "name": "HOT 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204659670&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-215182315": {
          "name": "HOT 시그니처 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=215182315&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-215186919": {
          "name": "ICED 시그니처 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=215186919&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-215164107": {
          "name": "HOT 헤이즐넛 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=215164107&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-215170823": {
          "name": "ICED 헤이즐넛 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=215170823&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221665879": {
          "name": "ICED 꿀화이트 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221665879&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221671719": {
          "name": "HOT 달달커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221671719&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-209596388": {
          "name": "ICED 달달커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=209596388&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221676387": {
          "name": "HOT 제로슈가 달달커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221676387&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-209600736": {
          "name": "ICED 제로슈가 달달커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=209600736&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204728765": {
          "name": "ICED 넛츠 크림 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204728765&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204733695": {
          "name": "HOT 연유 카페 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204733695&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204748580": {
          "name": "ICED 연유 카페 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204748580&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204738771": {
          "name": "HOT 카페 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204738771&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204743650": {
          "name": "ICED 카페 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204743650&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204758934": {
          "name": "ICED 카페 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204758934&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204764274": {
          "name": "HOT 카라멜 마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204764274&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204769102": {
          "name": "ICED 카라멜 마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204769102&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204774134": {
          "name": "HOT 바닐라 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204774134&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204783871": {
          "name": "HOT 화이트 초콜릿 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204783871&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204788902": {
          "name": "ICED 화이트 초콜릿 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204788902&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204793781": {
          "name": "HOT 민트 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204793781&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204798711": {
          "name": "ICED 민트 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204798711&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239782023": {
          "name": "HOT 오트커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239782023&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239784613": {
          "name": "ICED 오트커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239784613&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205069758": {
          "name": "콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205069758&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205090478": {
          "name": "콜드브루 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205090478&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205031122": {
          "name": "연유 콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205031122&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205049965": {
          "name": "흑당 콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205049965&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239787203": {
          "name": "오트 콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239787203&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204804462": {
          "name": "디카페인 HOT 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204804462&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204809239": {
          "name": "디카페인 ICED 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204809239&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-215191867": {
          "name": "디카페인 HOT 헤이즐넛 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=215191867&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-215196643": {
          "name": "디카페인 ICED 헤이즐넛 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=215196643&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-215210583": {
          "name": "디카페인 ICED 시그니처 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=215210583&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204863159": {
          "name": "디카페인 아샷추 복숭아",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204863159&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-209605148": {
          "name": "디카페인 제로슈가 아샷추 복숭아",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=209605148&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204873062": {
          "name": "디카페인 ICED 넛츠 크림 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204873062&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204877838": {
          "name": "디카페인 HOT 연유 카페 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204877838&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204882614": {
          "name": "디카페인 ICED 연유 카페 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204882614&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204887390": {
          "name": "디카페인 HOT 카페 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204887390&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204892340": {
          "name": "디카페인 ICED 카페 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204892340&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204897112": {
          "name": "디카페인 HOT 카페 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204897112&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204901985": {
          "name": "디카페인 ICED 카페 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204901985&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204906757": {
          "name": "디카페인 HOT 카라멜 마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204906757&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204911529": {
          "name": "디카페인 ICED 카라멜 마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204911529&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204916301": {
          "name": "디카페인 HOT 바닐라 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204916301&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204922407": {
          "name": "디카페인 ICED 바닐라 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204922407&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204939837": {
          "name": "디카페인 ICED 화이트초콜릿모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204939837&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204948083": {
          "name": "디카페인 HOT 민트 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204948083&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204966644": {
          "name": "디카페인 ICED 민트 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204966644&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239789985": {
          "name": "디카페인 HOT 오트커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239789985&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239792543": {
          "name": "디카페인 ICED 오트커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239792543&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205098310": {
          "name": "디카페인 콜드브루 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205098310&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205040797": {
          "name": "디카페인 연유 콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205040797&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205059470": {
          "name": "디카페인 흑당 콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205059470&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239795101": {
          "name": "디카페인 오트 콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239795101&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204936287": {
          "name": "아샷추 복숭아",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204936287&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-209609560": {
          "name": "제로슈가 아샷추 복숭아",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=209609560&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204959878": {
          "name": "복숭아 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204959878&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-209613972": {
          "name": "제로슈가 아이스티 복숭아",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=209613972&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204974344": {
          "name": "레몬 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204974344&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-240932807": {
          "name": "브리오슈 소금빵",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=240932807&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-240930249": {
          "name": "스틱 츄러스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=240930249&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-240935365": {
          "name": "와그작 생초코파이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=240935365&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-241350675": {
          "name": "딸기 쏙쏙 모찌떡",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=241350675&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-240937923": {
          "name": "말차초코 크림파운드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=240937923&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-241984525": {
          "name": "단호박 카스테라 인절미",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=241984525&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-240940481": {
          "name": "촉촉한 치즈 수플레",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=240940481&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-241987083": {
          "name": "크림 와플(휘핑)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=241987083&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-233397441": {
          "name": "떠먹는 티라미수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=233397441&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-241992199": {
          "name": "저당 떠먹는 티라미수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=241992199&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-241994757": {
          "name": "KRAFT 수플레치즈 케이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=241994757&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-242002431": {
          "name": "바스크치즈 케이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=242002431&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-241356303": {
          "name": "콘치즈설기",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=241356303&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-240922575": {
          "name": "햄 치즈 스크램블 브리오슈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=240922575&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-240925133": {
          "name": "콘치즈 토스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=240925133&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-240927691": {
          "name": "저당 콤비네이션 포켓피자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=240927691&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-242012669": {
          "name": "저당 제육 브리또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=242012669&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204979280": {
          "name": "딸기 듬뿍 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204979280&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239205043": {
          "name": "ICED 달달퐁당 오트 피스타치오",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239205043&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239207601": {
          "name": "HOT 달달퐁당 오트 피스타치오",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239207601&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-239210159": {
          "name": "ICED 딸기퐁당 오트 피스타치오",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=239210159&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221685858": {
          "name": "ICED 딸기 초코 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221685858&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221690654": {
          "name": "HOT 말차 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221690654&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221695668": {
          "name": "ICED 말차 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221695668&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221700400": {
          "name": "ICED 말차 초코 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221700400&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204984196": {
          "name": "ICED 달고나 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204984196&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204988966": {
          "name": "ICED 흑당 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204988966&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205124470": {
          "name": "버블 흑당 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205124470&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204993737": {
          "name": "HOT 초콜릿",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204993737&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-204998508": {
          "name": "ICED 초콜릿",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=204998508&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205003278": {
          "name": "HOT 민트 초콜릿",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205003278&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205009707": {
          "name": "ICED 민트 초콜릿",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205009707&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221705307": {
          "name": "HOT 미숫가루 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221705307&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221710131": {
          "name": "ICED 미숫가루 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221710131&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205059221": {
          "name": "HOT 토피넛 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205059221&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205068652": {
          "name": "ICED 토피넛 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205068652&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221714901": {
          "name": "HOT 화이트초콜릿",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221714901&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221719513": {
          "name": "ICED 화이트초콜릿",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221719513&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205078728": {
          "name": "HOT 고구마 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205078728&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-205085708": {
          "name": "ICED 고구마 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=205085708&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-241358861": {
          "name": "청도 홍시 주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=241358861&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-214302015": {
          "name": "딸기 주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=214302015&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-214306619": {
          "name": "망고 주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=214306619&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-214311223": {
          "name": "블루베리 주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=214311223&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-214268187": {
          "name": "딸기바나나 주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=214268187&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-214273367": {
          "name": "망고바나나 주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=214273367&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-214278035": {
          "name": "블루베리바나나 주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=214278035&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-214283151": {
          "name": "사과당근 클렌즈 주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=214283151&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-214287755": {
          "name": "키위케일샐러리 클렌즈 주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=214287755&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-100092032": {
          "name": "망고 플랫치노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=100092032&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-100092036": {
          "name": "꿀복숭아 플랫치노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=100092036&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221724125": {
          "name": "유자몽 플랫치노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221724125&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-100092039": {
          "name": "초콜릿 칩 플랫치노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=100092039&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-100092040": {
          "name": "민트 초콜릿 칩 플랫치노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=100092040&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221728999": {
          "name": "토피넛 플랫치노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221728999&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-100092041": {
          "name": "플레인 요거트 플랫치노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=100092041&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-100092042": {
          "name": "블루베리 요거트 플랫치노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=100092042&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-100092043": {
          "name": "딸기 요거트 플랫치노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=100092043&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221733667": {
          "name": "꿀복숭아 요거트 플랫치노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221733667&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-100092086": {
          "name": "밀크 쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=100092086&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221738271": {
          "name": "에스프레소 쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221738271&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-221742947": {
          "name": "디카페인 에스프레소 쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=221742947&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-100092087": {
          "name": "초코 쿠키 쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=100092087&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13763476-100092088": {
          "name": "딸기 쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13763476&menuDetail_shopNo=13763476&menuDetail_menuNo=100092088&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "300834415eddec75": {
      "storeId": "300834415eddec75",
      "baeminStoreUrl": "https://s.baemin.com/9B000ifOZE0cs",
      "menus": {
        "baemin-14222517-158838536": {
          "name": "파인트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838536&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838538": {
          "name": "패밀리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838538&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838540": {
          "name": "4팩 버라이어티팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838540&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838542": {
          "name": "버라이어티팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838542&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838539": {
          "name": "하프갤론",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838539&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838541": {
          "name": "8팩 버라이어티팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838541&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838543": {
          "name": "핸드팩세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838543&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-181009141": {
          "name": "애플망고 젤라또 라운드팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=181009141&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838586": {
          "name": "소금우유 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838586&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838590": {
          "name": "엄마는 외계인 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838590&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-196382557": {
          "name": "아이스 쿠키 샌드 바닐라",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=196382557&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838592": {
          "name": "레인보우 샤베트 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838592&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838607": {
          "name": "오레오쿠키앤크림 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838607&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838605": {
          "name": "베리베리 스트로베리 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838605&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-221834196": {
          "name": "Lessly) 블록팩 (엄마는외계인)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=221834196&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-221836754": {
          "name": "Lessly) 블록팩 (아몬드봉봉)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=221836754&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-221841962": {
          "name": "Lessly) 블록팩 (민트초콜릿칩)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=221841962&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-213949155": {
          "name": "NEW 블록팩 (베리베리스트로베리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=213949155&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (베리베리스트로베리)"
        },
        "baemin-14222517-213951713": {
          "name": "NEW 블록팩 (레인보우샤베트)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=213951713&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (레인보우샤베트)"
        },
        "baemin-14222517-182974259": {
          "name": "NEW 블록팩 (초콜릿)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=182974259&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (초콜릿)"
        },
        "baemin-14222517-172741875": {
          "name": "NEW 블록팩 (이상한 나라의 솜사탕)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=172741875&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (이상한 나라의 솜사탕)"
        },
        "baemin-14222517-159530280": {
          "name": "NEW 블록팩 (엄마는 외계인)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=159530280&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (엄마는 외계인)"
        },
        "baemin-14222517-159533800": {
          "name": "NEW 블록팩 (민트초코봉봉)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=159533800&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (민트초코봉봉)"
        },
        "baemin-14222517-159537897": {
          "name": "NEW 블록팩 (슈팅스타)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=159537897&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (슈팅스타)"
        },
        "baemin-14222517-159542219": {
          "name": "NEW 블록팩 (뉴욕치즈케이크)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=159542219&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (뉴욕치즈케이크)"
        },
        "baemin-14222517-159543511": {
          "name": "NEW 블록팩 (쿠키앤크림)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=159543511&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (쿠키앤크림)"
        },
        "baemin-14222517-159548024": {
          "name": "NEW 블록팩 (아몬드봉봉)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=159548024&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (아몬드봉봉)"
        },
        "baemin-14222517-238892307": {
          "name": "에스프레소 쿠키 크런치 모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=238892307&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-227084660": {
          "name": "두쫀아 모찌 피스타치오",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=227084660&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-206234612": {
          "name": "아이스 마카롱 크림브륄레",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=206234612&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-187768170": {
          "name": "아이스 모찌 아몬드봉봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=187768170&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-176435383": {
          "name": "맥심 스틱바 슈프림골드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=176435383&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-170814865": {
          "name": "아이스 모나카 쫀떡 인절미",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=170814865&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838627": {
          "name": "미니 아이스 스틱바 바닐라 (3개입)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838627&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838646": {
          "name": "초콜릿 무스 아이스 마카롱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838646&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838648": {
          "name": "맥심모카골드마일드 스틱바",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838648&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838653": {
          "name": "소금우유 아이스 모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838653&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838657": {
          "name": "크림치즈 아이스 모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838657&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838661": {
          "name": "초코바닐라 아이스모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838661&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838663": {
          "name": "그린티 아이스모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838663&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838665": {
          "name": "쿠키앤크림 아이스마카롱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838665&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-239538340": {
          "name": "사과 듬뿍 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=239538340&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-236353566": {
          "name": "산딸기연유블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=236353566&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-230216090": {
          "name": "파이리의 수박 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=230216090&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838711": {
          "name": "엄마는 외계인 블라스트 (Regular)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838711&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838714": {
          "name": "아몬드 봉봉 블라스트 (Regular)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838714&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838717": {
          "name": "설향딸기 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838717&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-238901521": {
          "name": "아몬드봉봉크림라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=238901521&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-238904591": {
          "name": "디카페인 아몬드봉봉크림라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=238904591&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838670": {
          "name": "킹 아메리카노 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838670&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838671": {
          "name": "디카페인 킹 아메리카노 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838671&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838672": {
          "name": "(ICED)카페모카엄마는외계인",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838672&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838673": {
          "name": "(HOT)카페모카엄마는외계인",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838673&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838674": {
          "name": "(HOT)디카페인 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838674&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838675": {
          "name": "(HOT)디카페인 카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838675&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838676": {
          "name": "(HOT)디카페인 마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838676&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838677": {
          "name": "(HOT)디카페인 바닐라빈라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838677&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838678": {
          "name": "(HOT)디카페인 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838678&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838679": {
          "name": "(ICED)디카페인 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838679&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838680": {
          "name": "(ICED)디카페인 카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838680&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838681": {
          "name": "(ICED)디카페인 마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838681&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838682": {
          "name": "(ICED)디카페인 바닐라빈라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838682&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838683": {
          "name": "(ICED)디카페인 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838683&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838687": {
          "name": "아메리카노 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838687&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838688": {
          "name": "카페라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838688&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838689": {
          "name": "카라멜 마끼아또 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838689&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838690": {
          "name": "바닐라빈 라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838690&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838691": {
          "name": "아메리카노 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838691&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838692": {
          "name": "카페라떼 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838692&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838693": {
          "name": "카라멜 마끼아또 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838693&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838694": {
          "name": "바닐라빈라떼 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838694&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838695": {
          "name": "연유라떼 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838695&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838696": {
          "name": "연유라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838696&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-238907882": {
          "name": "엄마는외계인크림라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=238907882&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-223110624": {
          "name": "H)레드향캐모마일티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=223110624&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-221859839": {
          "name": "I)레드향캐모마일티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=221859839&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-181012055": {
          "name": "킹 납작복숭아 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=181012055&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14222517-158838718": {
          "name": "납작복숭아 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14222517&menuDetail_shopNo=14222517&menuDetail_menuNo=158838718&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "39e994175d78262a": {
      "storeId": "39e994175d78262a",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14906287",
      "menus": {
        "baemin-14906287-229062715": {
          "name": "닭산적꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062715&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062719": {
          "name": "은행꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062719&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062740": {
          "name": "김치우동",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062740&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-233114004": {
          "name": "쭈꾸미볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=233114004&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-233116051": {
          "name": "김치말이국수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=233116051&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-233120145": {
          "name": "맥앤치즈골든마운틴",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=233120145&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062750": {
          "name": "모둠오뎅",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062750&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062747": {
          "name": "알탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062747&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062743": {
          "name": "국물떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062743&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062716": {
          "name": "염통꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062716&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062769": {
          "name": "치즈사리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062769&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062789": {
          "name": "머스타드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062789&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062790": {
          "name": "와사비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062790&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062717": {
          "name": "닭껍질꼬치(간장/매운)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062717&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062718": {
          "name": "버터향오징어입꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062718&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062720": {
          "name": "매운닭살꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062720&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062721": {
          "name": "매운닭발꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062721&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062722": {
          "name": "모래집 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062722&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062723": {
          "name": "통날개 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062723&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062724": {
          "name": "아스파라거스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062724&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062725": {
          "name": "팽이버섯말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062725&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062726": {
          "name": "민치꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062726&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062727": {
          "name": "깻잎말이꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062727&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062728": {
          "name": "매운날개꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062728&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062729": {
          "name": "시샤모구이&쥐포구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062729&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062738": {
          "name": "새우볼 튀김 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062738&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062741": {
          "name": "닭발볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062741&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062742": {
          "name": "치즈닭갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062742&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062744": {
          "name": "골뱅이무침&쫄면",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062744&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062745": {
          "name": "돈꼬츠어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062745&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062746": {
          "name": "매콤해물듬뿍어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062746&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062748": {
          "name": "부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062748&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062749": {
          "name": "교자전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062749&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062751": {
          "name": "대창전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062751&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062752": {
          "name": "어묵매운탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062752&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062753": {
          "name": "향라치킨윙튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062753&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062754": {
          "name": "벌집껍데기볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062754&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062755": {
          "name": "통마늘닭똥집(모래집)볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062755&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062757": {
          "name": "사천볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062757&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062758": {
          "name": "야채볶음밥&통소세지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062758&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-230428399": {
          "name": "칼칼바지락 유부많이탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=230428399&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-230430446": {
          "name": "쭈꾸미 볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=230430446&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062772": {
          "name": "야끼교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062772&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062773": {
          "name": "수교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062773&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062774": {
          "name": "닭목살구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062774&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062776": {
          "name": "황도",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062776&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062730": {
          "name": "테바사키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062730&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062731": {
          "name": "치킨가라아게",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062731&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062732": {
          "name": "버팔로치킨 윙&봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062732&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062733": {
          "name": "크리스피치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062733&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062734": {
          "name": "진미채튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062734&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062735": {
          "name": "모래집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062735&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062736": {
          "name": "오지치즈 프라이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062736&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062737": {
          "name": "튀김꼬치 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062737&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062739": {
          "name": "대왕모둠오징어 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062739&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062759": {
          "name": "팝콘감자&우유튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062759&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062760": {
          "name": "닭발&닭똥집(모래집)튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062760&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062761": {
          "name": "미니피쉬앤칩스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062761&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062762": {
          "name": "튀김고명세트(김말이,야채튀김,오징어튀김,어묵)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062762&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062763": {
          "name": "치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062763&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062764": {
          "name": "푸실리샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062764&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062765": {
          "name": "마카로니샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062765&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062766": {
          "name": "맥앤치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062766&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062767": {
          "name": "콘치즈마요",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062767&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062768": {
          "name": "우동사리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062768&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062770": {
          "name": "셀프주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062770&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062771": {
          "name": "치즈계란찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062771&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062777": {
          "name": "노가리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062777&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062778": {
          "name": "한치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062778&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062779": {
          "name": "반건오징어",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062779&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062780": {
          "name": "먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062780&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062781": {
          "name": "육포품은먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062781&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062782": {
          "name": "초절임",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062782&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062783": {
          "name": "오복채",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062783&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062784": {
          "name": "어니언크림",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062784&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062785": {
          "name": "마라소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062785&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062786": {
          "name": "치폴레소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062786&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062787": {
          "name": "치킨소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062787&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062788": {
          "name": "케찹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062788&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906287-229062791": {
          "name": "마요네즈+시치미",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906287&menuDetail_shopNo=14906287&menuDetail_menuNo=229062791&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "3e5e99832481a32b": {
      "storeId": "3e5e99832481a32b",
      "baeminStoreUrl": "https://s.baemin.com/Kh000f8hE8UZT",
      "menus": {
        "baemin-13444809-203884671": {
          "name": "(아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=203884671&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205662413": {
          "name": "디카페인 (아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205662413&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117640307": {
          "name": "(아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117640307&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117654144": {
          "name": "(아이스)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117654144&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-242037717": {
          "name": "핫 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=242037717&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-242039765": {
          "name": "아이스 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=242039765&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-242041813": {
          "name": "핫 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=242041813&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-242043861": {
          "name": "아이스 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=242043861&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-240691227": {
          "name": "(핫)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=240691227&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-240693275": {
          "name": "(아이스)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=240693275&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-240695323": {
          "name": "(핫)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=240695323&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-240697371": {
          "name": "(아이스)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=240697371&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-240699419": {
          "name": "(핫)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=240699419&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-240701467": {
          "name": "(아이스)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=240701467&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-240703515": {
          "name": "(핫)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=240703515&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-240705563": {
          "name": "(아이스)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=240705563&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-240129427": {
          "name": "아그작딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=240129427&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-238106671": {
          "name": "알찬 포도 에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=238106671&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-238108718": {
          "name": "알찬 포도 요거트 스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=238108718&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-238110765": {
          "name": "(핫)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=238110765&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-238113562": {
          "name": "(아이스)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=238113562&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-238115609": {
          "name": "알찬 옥수수 치즈팝콘 쉐이키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=238115609&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-238117656": {
          "name": "옥수수 모찌 크림샌드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=238117656&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-238119703": {
          "name": "화이트치즈팝콘",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=238119703&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-233151869": {
          "name": "로제떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=233151869&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-233154939": {
          "name": "마라떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=233154939&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-233158009": {
          "name": "매콤소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=233158009&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-232202580": {
          "name": "청포도레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=232202580&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-232205651": {
          "name": "레인보우레드불스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=232205651&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-228950289": {
          "name": "스윗수박파인스무디미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=228950289&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-228953359": {
          "name": "스윗수박파인스무디라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=228953359&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-228956429": {
          "name": "스윗망고주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=228956429&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-228959499": {
          "name": "스윗망고요거라떼미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=228959499&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-228962569": {
          "name": "스윗망고요거라떼라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=228962569&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117636299": {
          "name": "(핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117636299&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117638951": {
          "name": "(핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117638951&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231843602": {
          "name": "(아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231843602&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231846699": {
          "name": "(핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231846699&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-127998583": {
          "name": "(아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=127998583&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-128006534": {
          "name": "(핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=128006534&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117642987": {
          "name": "(아이스)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117642987&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117641668": {
          "name": "(핫)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117641668&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117644309": {
          "name": "(핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117644309&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117648376": {
          "name": "(아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117648376&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117647007": {
          "name": "(핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117647007&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-180292538": {
          "name": "(아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=180292538&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-180300214": {
          "name": "(핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=180300214&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117669356": {
          "name": "(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117669356&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117651374": {
          "name": "(아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117651374&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117649702": {
          "name": "(핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117649702&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117652810": {
          "name": "(핫)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117652810&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117656988": {
          "name": "(아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117656988&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117655634": {
          "name": "(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117655634&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-217588341": {
          "name": "(핫)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=217588341&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-217591573": {
          "name": "(아이스)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=217591573&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-182554218": {
          "name": "아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=182554218&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-230637220": {
          "name": "레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=230637220&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117672128": {
          "name": "콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117672128&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117673615": {
          "name": "바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117673615&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117674924": {
          "name": "헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117674924&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205665761": {
          "name": "디카페인 (핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205665761&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205668392": {
          "name": "디카페인 (아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205668392&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205671023": {
          "name": "디카페인 (핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205671023&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205673765": {
          "name": "디카페인 (아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205673765&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205676396": {
          "name": "디카페인 (핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205676396&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205679027": {
          "name": "디카페인 (아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205679027&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205681658": {
          "name": "디카페인 (핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205681658&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205684289": {
          "name": "디카페인 (아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205684289&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205686920": {
          "name": "디카페인 (핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205686920&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205689551": {
          "name": "디카페인 (아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205689551&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205692353": {
          "name": "디카페인 (핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205692353&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205694984": {
          "name": "디카페인 (아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205694984&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205697615": {
          "name": "디카페인 (핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205697615&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231852333": {
          "name": "디카페인 (아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231852333&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231857961": {
          "name": "디카페인 (핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231857961&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205700246": {
          "name": "디카페인 (아이스)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205700246&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205702877": {
          "name": "디카페인 (핫)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205702877&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205705513": {
          "name": "디카페인 (아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205705513&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205708144": {
          "name": "디카페인(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205708144&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-205713406": {
          "name": "디카페인(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=205713406&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231864105": {
          "name": "(핫)저당 미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231864105&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-182636005": {
          "name": "저당 코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=182636005&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-182639697": {
          "name": "저당 플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=182639697&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-182643463": {
          "name": "저당 딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=182643463&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-182647192": {
          "name": "저당 블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=182647192&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231867192": {
          "name": "저당 복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231867192&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-182649765": {
          "name": "저당 망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=182649765&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117685722": {
          "name": "(아이스)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117685722&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117684411": {
          "name": "(핫)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117684411&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117688887": {
          "name": "(아이스)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117688887&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117687538": {
          "name": "(핫)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117687538&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117679136": {
          "name": "딸기라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117679136&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-196105117": {
          "name": "딸기 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=196105117&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231870274": {
          "name": "(아이스)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231870274&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231873358": {
          "name": "(핫)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231873358&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117732447": {
          "name": "타로버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117732447&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117730864": {
          "name": "흑설탕버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117730864&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117717051": {
          "name": "애플과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117717051&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117718368": {
          "name": "오렌지과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117718368&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117729214": {
          "name": "체리콕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117729214&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117726505": {
          "name": "크림소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117726505&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117727851": {
          "name": "메론소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117727851&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231883013": {
          "name": "복숭아에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231883013&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231886083": {
          "name": "체리에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231886083&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231890177": {
          "name": "리치캐모마일스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231890177&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231893254": {
          "name": "제주청귤스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231893254&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231896332": {
          "name": "트로피칼스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231896332&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117721119": {
          "name": "애플망고에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117721119&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117722481": {
          "name": "자몽에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117722481&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-180342884": {
          "name": "레몬에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=180342884&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-215569172": {
          "name": "(아이스)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=215569172&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-215572249": {
          "name": "(핫)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=215572249&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-215575319": {
          "name": "(아이스)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=215575319&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-215578389": {
          "name": "(핫)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=215578389&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-208152816": {
          "name": "(아이스)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=208152816&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-208155886": {
          "name": "(핫)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=208155886&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-208158956": {
          "name": "율무프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=208158956&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-176597401": {
          "name": "(아이스)말차 아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=176597401&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-180315774": {
          "name": "(아이스)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=180315774&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-180318290": {
          "name": "(핫)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=180318290&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-180337852": {
          "name": "말차프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=180337852&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117700309": {
          "name": "초코쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117700309&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117698932": {
          "name": "밀크쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117698932&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117696043": {
          "name": "에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117696043&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231899558": {
          "name": "딸기쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231899558&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-224509505": {
          "name": "딸기초코쿠키스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=224509505&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231902628": {
          "name": "망고스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231902628&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117704418": {
          "name": "블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117704418&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-180323793": {
          "name": "망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=180323793&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117701670": {
          "name": "플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117701670&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117703026": {
          "name": "딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117703026&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231905798": {
          "name": "복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231905798&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-180331947": {
          "name": "자두피치스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=180331947&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117705815": {
          "name": "쿠키앤크림프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117705815&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117710107": {
          "name": "자바칩프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117710107&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-180321044": {
          "name": "코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=180321044&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-231908868": {
          "name": "솔티드카라멜프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=231908868&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-237093206": {
          "name": "제로 복숭아 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=237093206&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-237096276": {
          "name": "제로 매실 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=237096276&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-237099403": {
          "name": "제로 오렌지 멜론 머틀티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=237099403&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13444809-117739645": {
          "name": "복숭아아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13444809&menuDetail_shopNo=13444809&menuDetail_menuNo=117739645&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "40f44af112394b8c": {
      "storeId": "40f44af112394b8c",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=13158810",
      "menus": {
        "baemin-13158810-50532716": {
          "name": "쿼터",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532716&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532717": {
          "name": "패밀리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532717&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532719": {
          "name": "버라이어티팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532719&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532718": {
          "name": "하프갤론",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532718&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-235246143": {
          "name": "[배민단독] 사각사각팩+먹을 복 담을 통",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=235246143&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-235248478": {
          "name": "[배민단독] 쿼터+먹을 복 담을 통",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=235248478&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-235250716": {
          "name": "[배민단독] 패밀리+먹을 복 담을 통",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=235250716&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-235252890": {
          "name": "[배민단독] 하프갤론+먹을 복 담을 통",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=235252890&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-233539872": {
          "name": "[배민단독] 사각사각팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=233539872&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-120347365": {
          "name": "8팩 버라이어티팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=120347365&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-213958414": {
          "name": "블루 바나나 스틱바",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=213958414&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-196380231": {
          "name": "아이스 쿠키 샌드 바닐라",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=196380231&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532720": {
          "name": "핸드팩세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532720&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-181007334": {
          "name": "애플망고 젤라또 라운드팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=181007334&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-148529190": {
          "name": "소금우유 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=148529190&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-134459731": {
          "name": "엄마는 외계인 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=134459731&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-121648586": {
          "name": "레인보우 샤베트 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=121648586&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-121654225": {
          "name": "31요거트 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=121654225&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532739": {
          "name": "오레오쿠키앤크림 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532739&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-61507944": {
          "name": "베리베리 스트로베리 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=61507944&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-61511030": {
          "name": "민트 초콜릿 칩 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=61511030&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-61517978": {
          "name": "체리 쥬빌레 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=61517978&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-64766426": {
          "name": "아몬드봉봉 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=64766426&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-221833060": {
          "name": "Lessly) 블록팩 (엄마는외계인)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=221833060&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-221835618": {
          "name": "Lessly) 블록팩 (아몬드봉봉)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=221835618&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-221840826": {
          "name": "Lessly) 블록팩 (민트초콜릿칩)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=221840826&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-213948020": {
          "name": "NEW 블록팩 (베리베리스트로베리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=213948020&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (베리베리스트로베리)"
        },
        "baemin-13158810-172741661": {
          "name": "NEW 블록팩 (바람과 함께 사라지다)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=172741661&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (바람과 함께 사라지다)"
        },
        "baemin-13158810-159520912": {
          "name": "NEW 블록팩 (엄마는 외계인)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=159520912&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (엄마는 외계인)"
        },
        "baemin-13158810-159523866": {
          "name": "NEW 블록팩 (민트초코봉봉)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=159523866&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (민트초코봉봉)"
        },
        "baemin-13158810-159527500": {
          "name": "NEW 블록팩 (슈팅스타)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=159527500&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (슈팅스타)"
        },
        "baemin-13158810-159531505": {
          "name": "NEW 블록팩 (뉴욕치즈케이크)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=159531505&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (뉴욕치즈케이크)"
        },
        "baemin-13158810-159534399": {
          "name": "NEW 블록팩 (쿠키앤크림)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=159534399&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (쿠키앤크림)"
        },
        "baemin-13158810-159538028": {
          "name": "NEW 블록팩 (체리쥬빌레)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=159538028&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (체리쥬빌레)"
        },
        "baemin-13158810-159542390": {
          "name": "NEW 블록팩 (아몬드봉봉)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=159542390&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (아몬드봉봉)"
        },
        "baemin-13158810-238890191": {
          "name": "아이스 브라운 쿠키 밀크 샌드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=238890191&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-238891814": {
          "name": "에스프레소 쿠키 크런치 모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=238891814&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-238052077": {
          "name": "도쿄바나나 브륄레 랑그드샤 쿠키 샌드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=238052077&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-227083474": {
          "name": "두쫀아 모찌 피스타치오",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=227083474&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-206233104": {
          "name": "아이스 마카롱 크림브륄레",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=206233104&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-187766171": {
          "name": "아이스 모찌 아몬드봉봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=187766171&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-176433104": {
          "name": "맥심 스틱바 슈프림골드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=176433104&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-170813139": {
          "name": "아이스 모나카 쫀떡 인절미",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=170813139&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-152295267": {
          "name": "미니 아이스 스틱바 바닐라 (3개입)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=152295267&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-127191151": {
          "name": "아이스 모나카 우유",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=127191151&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-127194321": {
          "name": "초콜릿 무스 아이스 마카롱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=127194321&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-116766314": {
          "name": "맥심모카골드마일드 스틱바",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=116766314&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-108499326": {
          "name": "소금우유 아이스 모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=108499326&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-67233281": {
          "name": "크림치즈 아이스 모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=67233281&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532757": {
          "name": "초코바닐라 아이스모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532757&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532758": {
          "name": "스트로베리 아이스모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532758&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532759": {
          "name": "그린티 아이스모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532759&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532763": {
          "name": "쿠키앤크림 아이스마카롱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532763&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-239537848": {
          "name": "사과 듬뿍 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=239537848&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-207733680": {
          "name": "수박 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=207733680&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-182987767": {
          "name": "우주 라이크 봉봉 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=182987767&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-69759619": {
          "name": "엄마는 외계인 블라스트 (Regular)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=69759619&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-69761276": {
          "name": "아몬드 봉봉 블라스트 (Regular)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=69761276&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-69762891": {
          "name": "[R]카푸치노블라스트 오리지널",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=69762891&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-69764445": {
          "name": "[R]카푸치노블라스트 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=69764445&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-69769140": {
          "name": "설향딸기 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=69769140&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-157697274": {
          "name": "킹 아메리카노 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=157697274&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-157700230": {
          "name": "디카페인 킹 아메리카노 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=157700230&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-115587563": {
          "name": "(HOT)디카페인 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=115587563&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-115590300": {
          "name": "(HOT)디카페인 카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=115590300&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-115597344": {
          "name": "(HOT)디카페인 바닐라빈라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=115597344&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-115604582": {
          "name": "(ICED)디카페인 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=115604582&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-115607667": {
          "name": "(ICED)디카페인 카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=115607667&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-115613658": {
          "name": "(ICED)디카페인 바닐라빈라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=115613658&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532773": {
          "name": "아메리카노 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532773&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532774": {
          "name": "카페라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532774&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-50532777": {
          "name": "바닐라빈 라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=50532777&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-69742962": {
          "name": "아메리카노 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=69742962&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-69744596": {
          "name": "카페라떼 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=69744596&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-69749568": {
          "name": "바닐라빈라떼 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=69749568&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-223112302": {
          "name": "H)자몽히비스커스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=223112302&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-221393071": {
          "name": "I)자몽히비스커스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=221393071&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13158810-69775433": {
          "name": "납작복숭아 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13158810&menuDetail_shopNo=13158810&menuDetail_menuNo=69775433&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "419e61c2016fd3ca": {
      "storeId": "419e61c2016fd3ca",
      "baeminStoreUrl": "https://s.baemin.com/ty000HLe8T74l",
      "menus": {
        "baemin-14873710-227315124": {
          "name": "닭산적꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315124&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315128": {
          "name": "은행꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315128&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-239702709": {
          "name": "스테미너 매콤장어꼬치&일본식 계란말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=239702709&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-233113411": {
          "name": "쭈꾸미볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=233113411&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-233115458": {
          "name": "김치말이국수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=233115458&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-233119552": {
          "name": "맥앤치즈골든마운틴",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=233119552&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227586366": {
          "name": "모둠오뎅",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227586366&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227583294": {
          "name": "알탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227583294&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315141": {
          "name": "국물떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315141&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315125": {
          "name": "염통꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315125&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315126": {
          "name": "닭껍질꼬치(간장/매운)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315126&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315127": {
          "name": "버터향오징어입꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315127&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315129": {
          "name": "매운닭살꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315129&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315130": {
          "name": "매운닭발꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315130&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227567518": {
          "name": "모래집 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227567518&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227568542": {
          "name": "통날개 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227568542&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227569566": {
          "name": "아스파라거스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227569566&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227570590": {
          "name": "팽이버섯말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227570590&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227571614": {
          "name": "민치꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227571614&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227572638": {
          "name": "깻잎말이꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227572638&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227573662": {
          "name": "매운날개꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227573662&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227574686": {
          "name": "시샤모구이&쥐포구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227574686&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227579806": {
          "name": "새우볼 튀김 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227579806&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315138": {
          "name": "닭발볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315138&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315139": {
          "name": "치즈닭갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315139&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315140": {
          "name": "골뱅이무침&쫄면",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315140&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315136": {
          "name": "돈꼬츠어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315136&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315137": {
          "name": "매콤해물듬뿍어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315137&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227584318": {
          "name": "부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227584318&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227585342": {
          "name": "교자전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227585342&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227587390": {
          "name": "대창전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227587390&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227588414": {
          "name": "어묵매운탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227588414&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227589438": {
          "name": "향라치킨윙튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227589438&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227590462": {
          "name": "벌집껍데기볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227590462&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227591486": {
          "name": "통마늘닭똥집(모래집)볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227591486&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227593534": {
          "name": "사천볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227593534&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227594558": {
          "name": "야채볶음밥&통소세지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227594558&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-230427806": {
          "name": "칼칼바지락 유부많이탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=230427806&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-230429853": {
          "name": "쭈꾸미 볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=230429853&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227596606": {
          "name": "야끼교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227596606&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227597630": {
          "name": "수교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227597630&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227598855": {
          "name": "닭목살구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227598855&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227600903": {
          "name": "황도",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227600903&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315131": {
          "name": "테바사키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315131&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315132": {
          "name": "치킨가라아게",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315132&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315133": {
          "name": "버팔로치킨 윙&봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315133&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315134": {
          "name": "크리스피치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315134&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227575710": {
          "name": "진미채튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227575710&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227576734": {
          "name": "모래집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227576734&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227577758": {
          "name": "오지치즈 프라이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227577758&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227578782": {
          "name": "튀김꼬치 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227578782&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227580830": {
          "name": "대왕모둠오징어 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227580830&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315142": {
          "name": "팝콘감자&우유튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315142&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315143": {
          "name": "닭발&닭똥집(모래집)튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315143&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315144": {
          "name": "미니피쉬앤칩스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315144&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315145": {
          "name": "튀김고명세트(김말이,야채튀김,오징어튀김,어묵)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315145&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315146": {
          "name": "치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315146&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315147": {
          "name": "푸실리샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315147&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315148": {
          "name": "마카로니샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315148&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315149": {
          "name": "맥앤치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315149&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315150": {
          "name": "콘치즈마요",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315150&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315151": {
          "name": "우동사리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315151&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315152": {
          "name": "셀프주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315152&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227315153": {
          "name": "치즈계란찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227315153&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227601927": {
          "name": "노가리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227601927&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227602951": {
          "name": "한치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227602951&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227603975": {
          "name": "반건오징어",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227603975&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227604999": {
          "name": "먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227604999&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-227606023": {
          "name": "육포품은먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=227606023&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-228416937": {
          "name": "초절임",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=228416937&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-228418088": {
          "name": "오복채",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=228418088&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-228423843": {
          "name": "어니언크림",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=228423843&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-228419239": {
          "name": "마라소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=228419239&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-228420390": {
          "name": "치폴레소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=228420390&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-228421541": {
          "name": "치킨소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=228421541&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-228422692": {
          "name": "케찹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=228422692&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14873710-228427515": {
          "name": "마요네즈+시치미",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14873710&menuDetail_shopNo=14873710&menuDetail_menuNo=228427515&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "423f347c086fa673": {
      "storeId": "423f347c086fa673",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14968438",
      "menus": {
        "baemin-14968438-1049404383": {
          "name": "후라이드치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049404383&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049618430": {
          "name": "후라이드반/간장반치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049618430&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049618509": {
          "name": "양념반/간장반치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049618509&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049618371": {
          "name": "후라이드반/매운양념반",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049618371&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049404384": {
          "name": "양념치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049404384&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049404385": {
          "name": "매운양념치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049404385&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049404386": {
          "name": "간장치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049404386&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049404387": {
          "name": "매운간장치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049404387&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049404388": {
          "name": "순살치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049404388&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049404389": {
          "name": "양념순살치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049404389&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049404391": {
          "name": "간장순살치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049404391&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049404392": {
          "name": "매운간장순살치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049404392&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049618492": {
          "name": "후라이드반/매운간장반치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049618492&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049618527": {
          "name": "매운양념반/매운간장반치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049618527&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14968438-1049404394": {
          "name": "감자튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14968438&menuDetail_shopNo=14968438&menuDetail_menuNo=1049404394&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "49d6a634bc2421d7": {
      "storeId": "49d6a634bc2421d7",
      "baeminStoreUrl": "https://s.baemin.com/DT000MW20uZ1U",
      "menus": {
        "baemin-14972521-1049664381": {
          "name": "[매움주의] 신당동 즉석 불떡볶이 (2~3인 비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664381&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664371": {
          "name": "볶음밥재료 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664371&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664383": {
          "name": "쫄면사리 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664383&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664382": {
          "name": "밀떡사리 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664382&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664370": {
          "name": "체다치즈 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664370&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664372": {
          "name": "생라면사리 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664372&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664374": {
          "name": "오뎅사리 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664374&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664373": {
          "name": "야끼만두 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664373&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664376": {
          "name": "계란 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664376&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664386": {
          "name": "단무지 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664386&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664385": {
          "name": "공기밥 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664385&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664388": {
          "name": "신당동 황금고추장소스 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664388&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664390": {
          "name": "신당동 불소스 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664390&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664389": {
          "name": "코카콜라 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664389&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972521-1049664391": {
          "name": "사이다 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972521&menuDetail_shopNo=14972521&menuDetail_menuNo=1049664391&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "4f58c8464b49c24f": {
      "storeId": "4f58c8464b49c24f",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14979678",
      "menus": {
        "baemin-14979678-240283075": {
          "name": "(아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283075&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283085": {
          "name": "(아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283085&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283079": {
          "name": "(아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283079&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-242037262": {
          "name": "번트 흑임자 슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=242037262&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-242039310": {
          "name": "핫 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=242039310&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-242041358": {
          "name": "아이스 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=242041358&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-242043406": {
          "name": "핫 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=242043406&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-242045454": {
          "name": "아이스 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=242045454&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240692840": {
          "name": "(핫)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240692840&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240694888": {
          "name": "(아이스)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240694888&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240696936": {
          "name": "(핫)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240696936&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240698984": {
          "name": "(아이스)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240698984&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240701032": {
          "name": "(핫)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240701032&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240703080": {
          "name": "(아이스)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240703080&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240705128": {
          "name": "(핫)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240705128&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240707176": {
          "name": "(아이스)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240707176&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283041": {
          "name": "알찬 포도 에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283041&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283042": {
          "name": "알찬 포도 요거트 스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283042&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283043": {
          "name": "(핫)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283043&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283044": {
          "name": "(아이스)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283044&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283045": {
          "name": "알찬 옥수수 치즈팝콘 쉐이키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283045&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283046": {
          "name": "옥수수 모찌 크림샌드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283046&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283047": {
          "name": "화이트치즈팝콘",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283047&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283051": {
          "name": "매콤소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283051&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283052": {
          "name": "간장소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283052&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283056": {
          "name": "우베크림슈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283056&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283057": {
          "name": "체리레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283057&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283059": {
          "name": "레인보우레드불스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283059&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283070": {
          "name": "스윗망고주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283070&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283071": {
          "name": "스윗망고요거라떼미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283071&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283072": {
          "name": "스윗망고요거라떼라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283072&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283076": {
          "name": "(핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283076&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283077": {
          "name": "(아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283077&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283078": {
          "name": "(핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283078&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283080": {
          "name": "(핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283080&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283083": {
          "name": "(아이스)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283083&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283084": {
          "name": "(핫)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283084&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283086": {
          "name": "(핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283086&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283087": {
          "name": "(아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283087&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283088": {
          "name": "(핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283088&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283089": {
          "name": "(아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283089&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283093": {
          "name": "(핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283093&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283094": {
          "name": "(아이스)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283094&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283095": {
          "name": "(핫)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283095&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283096": {
          "name": "(아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283096&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283097": {
          "name": "(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283097&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283098": {
          "name": "(핫)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283098&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283099": {
          "name": "(아이스)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283099&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283102": {
          "name": "아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283102&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283103": {
          "name": "레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283103&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283105": {
          "name": "콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283105&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283106": {
          "name": "바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283106&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283107": {
          "name": "헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283107&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283108": {
          "name": "디카페인 (아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283108&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283109": {
          "name": "디카페인 (핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283109&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283110": {
          "name": "디카페인 (아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283110&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283111": {
          "name": "디카페인 (핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283111&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283112": {
          "name": "디카페인 (아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283112&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283113": {
          "name": "디카페인 (핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283113&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283114": {
          "name": "디카페인 (아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283114&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283115": {
          "name": "디카페인 (핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283115&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283116": {
          "name": "디카페인 (아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283116&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283117": {
          "name": "디카페인 (핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283117&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283118": {
          "name": "디카페인 (아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283118&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283119": {
          "name": "디카페인 (핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283119&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283121": {
          "name": "디카페인 (핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283121&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283122": {
          "name": "디카페인 (아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283122&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283123": {
          "name": "디카페인 (핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283123&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283124": {
          "name": "디카페인 (아이스)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283124&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283125": {
          "name": "디카페인 (핫)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283125&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283126": {
          "name": "디카페인 (아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283126&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283127": {
          "name": "디카페인(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283127&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283128": {
          "name": "디카페인(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283128&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283129": {
          "name": "디카페인 아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283129&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283130": {
          "name": "디카페인 레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283130&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283132": {
          "name": "디카페인 콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283132&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283133": {
          "name": "디카페인 바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283133&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283134": {
          "name": "디카페인 헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283134&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283135": {
          "name": "디카페인 에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283135&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283136": {
          "name": "(아이스)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283136&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283137": {
          "name": "(핫)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283137&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283138": {
          "name": "(아이스)저당 믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283138&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283139": {
          "name": "(핫)저당 믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283139&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283140": {
          "name": "(아이스)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283140&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283141": {
          "name": "(핫)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283141&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283142": {
          "name": "(아이스)저당 카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283142&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283143": {
          "name": "(핫)저당 카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283143&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283144": {
          "name": "(아이스)저당 초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283144&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283145": {
          "name": "(핫)저당 초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283145&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283146": {
          "name": "(아이스)저당 말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283146&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283147": {
          "name": "(핫)저당 말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283147&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283148": {
          "name": "(아이스)저당 미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283148&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283149": {
          "name": "(핫)저당 미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283149&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283150": {
          "name": "저당 코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283150&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283151": {
          "name": "저당 플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283151&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283152": {
          "name": "저당 딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283152&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283153": {
          "name": "저당 블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283153&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283157": {
          "name": "(핫)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283157&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283158": {
          "name": "(아이스)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283158&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283159": {
          "name": "(핫)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283159&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283160": {
          "name": "(아이스)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283160&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283161": {
          "name": "(핫)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283161&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283162": {
          "name": "딸기라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283162&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283163": {
          "name": "딸기 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283163&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283164": {
          "name": "(아이스)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283164&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283165": {
          "name": "(핫)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283165&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283166": {
          "name": "(아이스)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283166&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283167": {
          "name": "(핫)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283167&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283168": {
          "name": "(아이스)우베퍼플라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283168&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283169": {
          "name": "(핫)우베퍼플라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283169&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283171": {
          "name": "타로버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283171&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283172": {
          "name": "흑설탕버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283172&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283173": {
          "name": "애플과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283173&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283174": {
          "name": "오렌지과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283174&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283175": {
          "name": "체리콕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283175&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283176": {
          "name": "크림소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283176&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283177": {
          "name": "메론소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283177&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283178": {
          "name": "복숭아에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283178&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283179": {
          "name": "체리에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283179&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283180": {
          "name": "리치캐모마일스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283180&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283181": {
          "name": "제주청귤스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283181&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283182": {
          "name": "트로피칼스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283182&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283183": {
          "name": "애플망고에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283183&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283184": {
          "name": "자몽에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283184&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283185": {
          "name": "레몬에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283185&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283189": {
          "name": "(핫)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283189&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283190": {
          "name": "(아이스)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283190&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283191": {
          "name": "(핫)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283191&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283192": {
          "name": "율무프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283192&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283193": {
          "name": "(아이스)말차 아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283193&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283194": {
          "name": "(아이스)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283194&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283195": {
          "name": "(핫)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283195&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283196": {
          "name": "말차프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283196&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283197": {
          "name": "초코쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283197&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283198": {
          "name": "밀크쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283198&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283199": {
          "name": "에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283199&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283200": {
          "name": "딸기쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283200&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283201": {
          "name": "딸기초코쿠키스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283201&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14979678-240283202": {
          "name": "망고스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14979678&menuDetail_shopNo=14979678&menuDetail_menuNo=240283202&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "582ceb522fbbde5c": {
      "storeId": "582ceb522fbbde5c",
      "baeminStoreUrl": "https://s.baemin.com/qg000vZ4buKkv",
      "menus": {
        "baemin-14820388-219902218": {
          "name": "햄스페셜 토스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902218&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902217": {
          "name": "햄치즈 토스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902217&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-242104846": {
          "name": "잠봉 스페셜 베이글",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=242104846&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-242105875": {
          "name": "잠봉 치즈 베이글",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=242105875&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-235131441": {
          "name": "프렌치 브리오슈 베이컨감자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=235131441&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-235133177": {
          "name": "프렌치 브리오슈 딥더블감자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=235133177&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-242108040": {
          "name": "잠봉 스페셜 베이글 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=242108040&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-242109064": {
          "name": "잠봉 치즈 베이글 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=242109064&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-235134712": {
          "name": "프렌치 브리오슈 베이컨감자 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=235134712&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-235136247": {
          "name": "프렌치 브리오슈 딥더블감자 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=235136247&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-229304668": {
          "name": "프렌치 브리오슈 스페셜 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=229304668&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-229306203": {
          "name": "프렌치 브리오슈 스크램블 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=229306203&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902188": {
          "name": "계란후라이 스페셜 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902188&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902192": {
          "name": "소이 크런치 치킨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902192&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902193": {
          "name": "프렌치 햄치즈 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902193&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902194": {
          "name": "스크램블 햄치즈 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902194&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902195": {
          "name": "스크램블 베이컨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902195&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902196": {
          "name": "리얼 양념치킨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902196&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902197": {
          "name": "감자 스페셜 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902197&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902198": {
          "name": "햄치즈 토스트 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902198&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902199": {
          "name": "햄스페셜 토스트 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902199&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902200": {
          "name": "베이컨 베스트 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902200&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902201": {
          "name": "그릴드 불갈비 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902201&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902202": {
          "name": "베이컨 포테이토 피자 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902202&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902203": {
          "name": "딥치즈 베이컨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902203&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902204": {
          "name": "딥치즈 베이컨 포테이토 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902204&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902205": {
          "name": "햄치즈 포테이토 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902205&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-229301086": {
          "name": "프렌치 브리오슈 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=229301086&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-229302877": {
          "name": "프렌치 브리오슈 스크램블",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=229302877&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-226509062": {
          "name": "리얼 칠리 새우",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=226509062&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-226510597": {
          "name": "새우 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=226510597&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902206": {
          "name": "계란후라이 햄치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902206&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902207": {
          "name": "계란후라이 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902207&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902211": {
          "name": "소이 크런치 치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902211&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902212": {
          "name": "프렌치 햄치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902212&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902213": {
          "name": "스크램블 햄치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902213&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902214": {
          "name": "스크램블 베이컨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902214&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902215": {
          "name": "리얼 양념치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902215&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902216": {
          "name": "감자 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902216&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902219": {
          "name": "베이컨 베스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902219&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902220": {
          "name": "그릴드 불갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902220&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902222": {
          "name": "딥치즈 베이컨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902222&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902223": {
          "name": "딥치즈 베이컨 포테이토",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902223&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902224": {
          "name": "햄치즈 포테이토",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902224&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-242107016": {
          "name": "양송이 크림 컵스프",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=242107016&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902227": {
          "name": "포테이토 팝(시즈닝)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902227&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902228": {
          "name": "포테이토 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902228&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902230": {
          "name": "치즈 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902230&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-226512132": {
          "name": "칠리 포테이토 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=226512132&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902231": {
          "name": "어니언 포테이토 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902231&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902232": {
          "name": "시즈닝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902232&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902233": {
          "name": "H.아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902233&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902234": {
          "name": "I.아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902234&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902237": {
          "name": "아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902237&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902238": {
          "name": "콜라(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902238&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902239": {
          "name": "제로 콜라(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902239&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902240": {
          "name": "사이다(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902240&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902241": {
          "name": "제로 사이다(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902241&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902242": {
          "name": "오렌지주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902242&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14820388-219902243": {
          "name": "생수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14820388&menuDetail_shopNo=14820388&menuDetail_menuNo=219902243&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "5a392973c8937157": {
      "storeId": "5a392973c8937157",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14571079",
      "menus": {
        "baemin-14571079-1024749225": {
          "name": "참돔회",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14571079&menuDetail_shopNo=14571079&menuDetail_menuNo=1024749225&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14571079-1024752032": {
          "name": "광어회",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14571079&menuDetail_shopNo=14571079&menuDetail_menuNo=1024752032&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14571079-1024752418": {
          "name": "참돔숙회",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14571079&menuDetail_shopNo=14571079&menuDetail_menuNo=1024752418&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14571079-1024752782": {
          "name": "해산물&숙회세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14571079&menuDetail_shopNo=14571079&menuDetail_menuNo=1024752782&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14571079-1024753920": {
          "name": "해산물 물회",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14571079&menuDetail_shopNo=14571079&menuDetail_menuNo=1024753920&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14571079-1024754594": {
          "name": "회물회",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14571079&menuDetail_shopNo=14571079&menuDetail_menuNo=1024754594&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "60cc2003379020c7": {
      "storeId": "60cc2003379020c7",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14905769",
      "menus": {
        "baemin-14905769-229057569": {
          "name": "닭산적꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057569&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057573": {
          "name": "은행꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057573&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057594": {
          "name": "김치우동",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057594&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-239703071": {
          "name": "스테미너 매콤장어꼬치&일본식 계란말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=239703071&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-233113983": {
          "name": "쭈꾸미볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=233113983&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-233116030": {
          "name": "김치말이국수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=233116030&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057604": {
          "name": "모둠오뎅",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057604&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057601": {
          "name": "알탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057601&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057570": {
          "name": "염통꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057570&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057571": {
          "name": "닭껍질꼬치(간장/매운)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057571&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057572": {
          "name": "버터향오징어입꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057572&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057574": {
          "name": "매운닭살꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057574&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057575": {
          "name": "매운닭발꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057575&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057576": {
          "name": "모래집 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057576&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057577": {
          "name": "통날개 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057577&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057578": {
          "name": "아스파라거스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057578&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057579": {
          "name": "팽이버섯말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057579&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057582": {
          "name": "매운날개꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057582&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057583": {
          "name": "시샤모구이&쥐포구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057583&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057592": {
          "name": "새우볼 튀김 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057592&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057595": {
          "name": "닭발볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057595&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057596": {
          "name": "치즈닭갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057596&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057598": {
          "name": "골뱅이무침&쫄면",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057598&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057599": {
          "name": "돈꼬츠어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057599&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057600": {
          "name": "매콤해물듬뿍어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057600&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057602": {
          "name": "부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057602&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057603": {
          "name": "교자전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057603&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057605": {
          "name": "대창전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057605&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057606": {
          "name": "어묵매운탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057606&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057607": {
          "name": "향라치킨윙튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057607&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057608": {
          "name": "벌집껍데기볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057608&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057609": {
          "name": "통마늘닭똥집(모래집)볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057609&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057611": {
          "name": "사천볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057611&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057612": {
          "name": "야채볶음밥&통소세지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057612&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-230428378": {
          "name": "칼칼바지락 유부많이탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=230428378&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-230430425": {
          "name": "쭈꾸미 볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=230430425&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057626": {
          "name": "야끼교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057626&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057627": {
          "name": "수교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057627&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057628": {
          "name": "닭목살구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057628&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057630": {
          "name": "황도",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057630&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057584": {
          "name": "테바사키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057584&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057585": {
          "name": "치킨가라아게",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057585&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057586": {
          "name": "버팔로치킨 윙&봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057586&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057587": {
          "name": "크리스피치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057587&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057588": {
          "name": "진미채튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057588&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057589": {
          "name": "모래집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057589&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057590": {
          "name": "오지치즈 프라이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057590&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057591": {
          "name": "튀김꼬치 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057591&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057593": {
          "name": "대왕모둠오징어 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057593&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057613": {
          "name": "팝콘감자&우유튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057613&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057614": {
          "name": "닭발&닭똥집(모래집)튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057614&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057615": {
          "name": "미니피쉬앤칩스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057615&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057617": {
          "name": "치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057617&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057618": {
          "name": "푸실리샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057618&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057619": {
          "name": "마카로니샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057619&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057620": {
          "name": "맥앤치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057620&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057621": {
          "name": "콘치즈마요",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057621&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057622": {
          "name": "우동사리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057622&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057624": {
          "name": "셀프주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057624&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057625": {
          "name": "치즈계란찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057625&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057631": {
          "name": "노가리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057631&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057632": {
          "name": "한치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057632&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057633": {
          "name": "반건오징어",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057633&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057634": {
          "name": "먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057634&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057635": {
          "name": "육포품은먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057635&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057636": {
          "name": "초절임",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057636&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057637": {
          "name": "오복채",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057637&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057638": {
          "name": "어니언크림",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057638&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057640": {
          "name": "치폴레소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057640&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057641": {
          "name": "치킨소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057641&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057642": {
          "name": "케찹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057642&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14905769-229057645": {
          "name": "마요네즈+시치미",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14905769&menuDetail_shopNo=14905769&menuDetail_menuNo=229057645&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "76adb46e51763aae": {
      "storeId": "76adb46e51763aae",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=13846174",
      "menus": {
        "baemin-13846174-109733137": {
          "name": "달콤바삭치즈볼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733137&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733059": {
          "name": "맛초킹 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733059&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-237959927": {
          "name": "[미니언즈 굿즈 세트] 뿌링클+달콤바삭치즈볼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=237959927&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-237964023": {
          "name": "[미니언즈 굿즈 세트] 뿌링클+크리스피번(뿌링클)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=237964023&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733092": {
          "name": "HOT후라이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733092&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-153002315": {
          "name": "HOT후라이드 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=153002315&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234832238": {
          "name": "[미니언즈 굿즈 세트] 커링클+달콤바삭치즈볼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234832238&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-237449718": {
          "name": "[미니언즈 굿즈 세트] 커링클+뿌링감자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=237449718&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234852918": {
          "name": "[미니언즈 굿즈 세트] 커링클/뿌링클 반반치킨+치즈볼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234852918&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-240839934": {
          "name": "[NEW] 알싹킹 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240839934&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "알싹킹 콤보"
        },
        "baemin-13846174-240844030": {
          "name": "[NEW] 알싹킹 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240844030&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "알싹킹 윙"
        },
        "baemin-13846174-240848126": {
          "name": "[NEW] 알싹킹 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240848126&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "알싹킹 스틱"
        },
        "baemin-13846174-240852222": {
          "name": "[NEW] 파싹소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240852222&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "파싹소스"
        },
        "baemin-13846174-240856318": {
          "name": "[NEW] 맵싸소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240856318&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "맵싸소스"
        },
        "baemin-13846174-240860414": {
          "name": "[NEW] 콰삭킹/콰삭양념킹 반반치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240860414&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "콰삭킹/콰삭양념킹 반반치킨"
        },
        "baemin-13846174-240864510": {
          "name": "[NEW] 양념킹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240864510&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "양념킹"
        },
        "baemin-13846174-240872702": {
          "name": "[NEW] 양념킹 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240872702&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "양념킹 콤보"
        },
        "baemin-13846174-240876798": {
          "name": "[NEW] 양념킹 순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240876798&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "양념킹 순살"
        },
        "baemin-13846174-240880894": {
          "name": "[NEW] 양념킹 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240880894&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "양념킹 윙"
        },
        "baemin-13846174-240884990": {
          "name": "[NEW] 양념킹 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240884990&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "양념킹 스틱"
        },
        "baemin-13846174-240889086": {
          "name": "[NEW] 후라이드/양념킹 반반치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240889086&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "후라이드/양념킹 반반치킨"
        },
        "baemin-13846174-240893182": {
          "name": "[NEW] 후라이드/양념킹 순살 반반치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240893182&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "후라이드/양념킹 순살 반반치킨"
        },
        "baemin-13846174-240897278": {
          "name": "[NEW] 후라이드 순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240897278&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "후라이드 순살"
        },
        "baemin-13846174-240835838": {
          "name": "[NEW] 알싹킹 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240835838&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "알싹킹 3&7콤보"
        },
        "baemin-13846174-240868606": {
          "name": "[NEW] 양념킹 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240868606&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "양념킹 3&7콤보"
        },
        "baemin-13846174-240901374": {
          "name": "[NEW] HOT뿌링클 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240901374&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "HOT뿌링클 3&7콤보"
        },
        "baemin-13846174-234769750": {
          "name": "커링클 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234769750&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-229368518": {
          "name": "쏘이갈릭킹(허니) 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=229368518&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-229373634": {
          "name": "쏘이갈릭킹(오리지널) 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=229373634&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-229382122": {
          "name": "스윗칠리킹 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=229382122&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-229405780": {
          "name": "후라이드 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=229405780&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-229416779": {
          "name": "맛초킹 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=229416779&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-229424226": {
          "name": "골드킹 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=229424226&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-229435994": {
          "name": "레드킹 3&7콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=229435994&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-241470425": {
          "name": "알싹킹 3&7콤보+콜라1.25L",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=241470425&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-241473495": {
          "name": "커링클 3&7콤보+콜라1.25L",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=241473495&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-241476565": {
          "name": "콰삭킹 3&7콤보+콜라1.25L",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=241476565&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-228149510": {
          "name": "콰삭킹 순살 로제세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=228149510&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-228154626": {
          "name": "쏘이갈릭킹(오리지널) 순살 로제세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=228154626&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-228159742": {
          "name": "쏘이갈릭킹(허니) 순살 로제세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=228159742&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-228679790": {
          "name": "치즈 꿀조합 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=228679790&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-228684906": {
          "name": "찍먹 꿀조합 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=228684906&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-203981016": {
          "name": "콰삭킹+콜라1.25L",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=203981016&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-203993282": {
          "name": "뿌링클+콜라1.25L",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=203993282&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-204005707": {
          "name": "뿌링클 순살+콜라1.25L",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=204005707&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234759518": {
          "name": "커링클",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234759518&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234764634": {
          "name": "커링클/뿌링클 반반치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234764634&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234774866": {
          "name": "커링클 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234774866&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234779982": {
          "name": "커링클 순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234779982&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234785098": {
          "name": "커링클 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234785098&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234790214": {
          "name": "커링클 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234790214&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-227497034": {
          "name": "쏘이갈릭킹(허니)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=227497034&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-227502198": {
          "name": "쏘이갈릭킹(허니) 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=227502198&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-227512632": {
          "name": "쏘이갈릭킹(허니) 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=227512632&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-227517748": {
          "name": "쏘이갈릭킹(허니) 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=227517748&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-227522954": {
          "name": "쏘이갈릭킹(오리지널)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=227522954&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-227528070": {
          "name": "쏘이갈릭킹(오리지널) 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=227528070&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-227533337": {
          "name": "쏘이갈릭킹(오리지널) 순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=227533337&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-227538453": {
          "name": "쏘이갈릭킹(오리지널) 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=227538453&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-227543569": {
          "name": "쏘이갈릭킹(오리지널) 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=227543569&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-219913685": {
          "name": "스윗칠리킹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=219913685&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-219919175": {
          "name": "스윗칠리킹 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=219919175&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-219924291": {
          "name": "스윗칠리킹 순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=219924291&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-219929663": {
          "name": "스윗칠리킹 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=219929663&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-219935173": {
          "name": "스윗칠리킹 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=219935173&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-219940289": {
          "name": "후라이드/스윗칠리킹 반반치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=219940289&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-203798178": {
          "name": "콰삭킹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=203798178&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-203804540": {
          "name": "콰삭킹 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=203804540&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-209096495": {
          "name": "콰삭킹 순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=209096495&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-203811323": {
          "name": "콰삭킹 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=203811323&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-203817540": {
          "name": "콰삭킹 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=203817540&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733076": {
          "name": "뿌링클",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733076&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733053": {
          "name": "뿌링클 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733053&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733077": {
          "name": "뿌링클순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733077&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733054": {
          "name": "뿌링클 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733054&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733055": {
          "name": "뿌링클 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733055&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733078": {
          "name": "HOT뿌링클",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733078&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-240905470": {
          "name": "[NEW] HOT뿌링클 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240905470&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "HOT뿌링클 콤보"
        },
        "baemin-13846174-240909566": {
          "name": "[NEW] HOT뿌링클 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240909566&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "HOT뿌링클 윙"
        },
        "baemin-13846174-240913662": {
          "name": "[NEW] HOT뿌링클 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=240913662&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "HOT뿌링클 스틱"
        },
        "baemin-13846174-109733079": {
          "name": "HOT뿌링클 순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733079&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733090": {
          "name": "후라이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733090&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733065": {
          "name": "후라이드 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733065&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733066": {
          "name": "후라이드 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733066&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-153005292": {
          "name": "HOT후라이드 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=153005292&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-153006916": {
          "name": "HOT후라이드 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=153006916&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733096": {
          "name": "바삭클",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733096&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733097": {
          "name": "바삭클순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733097&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733082": {
          "name": "맛초킹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733082&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733083": {
          "name": "맛초킹순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733083&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733060": {
          "name": "맛초킹 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733060&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733061": {
          "name": "맛초킹 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733061&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733080": {
          "name": "골드킹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733080&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733056": {
          "name": "골드킹 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733056&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733057": {
          "name": "골드킹 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733057&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733058": {
          "name": "골드킹 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733058&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733084": {
          "name": "레드킹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733084&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733062": {
          "name": "레드킹 콤보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733062&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733085": {
          "name": "레드킹순살",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733085&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733063": {
          "name": "레드킹 윙",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733063&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733064": {
          "name": "레드킹 스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733064&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733107": {
          "name": "뿌링미니콜팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733107&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733108": {
          "name": "뿌링왕콜팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733108&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733109": {
          "name": "뿌링빅콜팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733109&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733111": {
          "name": "미니콜팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733111&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733112": {
          "name": "왕콜팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733112&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733113": {
          "name": "빅콜팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733113&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234800446": {
          "name": "크리스피번(바나나)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234800446&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234805562": {
          "name": "크리스피번(뿌링클)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234805562&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234810678": {
          "name": "크리스피번(밀크)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234810678&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234815794": {
          "name": "콰삭 감자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234815794&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234820910": {
          "name": "가래떡 떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234820910&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234826026": {
          "name": "후라이드 닭똥집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234826026&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-229449302": {
          "name": "맛초킹 닭똥집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=229449302&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-229454930": {
          "name": "레드킹 닭똥집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=229454930&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-214989071": {
          "name": "콰삭 슈림프",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=214989071&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-176528822": {
          "name": "치로스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=176528822&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733138": {
          "name": "뿌링치즈볼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733138&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-113575567": {
          "name": "분모자 로제 떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=113575567&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733143": {
          "name": "뿌링감자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733143&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733141": {
          "name": "빨간소떡",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733141&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733140": {
          "name": "뿌링소떡",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733140&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733139": {
          "name": "뿌링핫도그",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733139&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-137094102": {
          "name": "웨지감자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=137094102&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733142": {
          "name": "뿌링치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733142&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733144": {
          "name": "케이준프라이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733144&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-234795330": {
          "name": "허니버터요거트소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=234795330&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-227548685": {
          "name": "스윗갈릭소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=227548685&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733147": {
          "name": "뿌링뿌링소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733147&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733153": {
          "name": "맵소사소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733153&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-203856059": {
          "name": "스윗하바네로소스(40g)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=203856059&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733152": {
          "name": "양념소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733152&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733148": {
          "name": "머스타드소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733148&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-109733150": {
          "name": "치킨무",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=109733150&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-121372621": {
          "name": "코카콜라 1.25L",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=121372621&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-121402594": {
          "name": "스프라이트 1.5L",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=121402594&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13846174-188880928": {
          "name": "환타(파인애플) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13846174&menuDetail_shopNo=13846174&menuDetail_menuNo=188880928&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "79c58949b5255133": {
      "storeId": "79c58949b5255133",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14906748",
      "menus": {
        "baemin-14906748-229130646": {
          "name": "닭산적꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130646&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130650": {
          "name": "은행꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130650&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130671": {
          "name": "김치우동",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130671&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-239703136": {
          "name": "스테미너 매콤장어꼬치&일본식 계란말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=239703136&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-233114048": {
          "name": "쭈꾸미볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=233114048&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-233116095": {
          "name": "김치말이국수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=233116095&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-233120189": {
          "name": "맥앤치즈골든마운틴",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=233120189&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130681": {
          "name": "모둠오뎅",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130681&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130674": {
          "name": "국물떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130674&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130647": {
          "name": "염통꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130647&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130648": {
          "name": "닭껍질꼬치(간장/매운)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130648&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130649": {
          "name": "버터향오징어입꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130649&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130651": {
          "name": "매운닭살꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130651&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130652": {
          "name": "매운닭발꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130652&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130653": {
          "name": "모래집 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130653&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130654": {
          "name": "통날개 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130654&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130655": {
          "name": "아스파라거스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130655&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130656": {
          "name": "팽이버섯말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130656&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130657": {
          "name": "민치꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130657&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130658": {
          "name": "깻잎말이꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130658&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130659": {
          "name": "매운날개꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130659&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130660": {
          "name": "시샤모구이&쥐포구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130660&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130669": {
          "name": "새우볼 튀김 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130669&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130672": {
          "name": "닭발볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130672&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130673": {
          "name": "치즈닭갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130673&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130675": {
          "name": "골뱅이무침&쫄면",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130675&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130676": {
          "name": "돈꼬츠어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130676&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130677": {
          "name": "매콤해물듬뿍어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130677&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130679": {
          "name": "부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130679&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130680": {
          "name": "교자전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130680&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130682": {
          "name": "대창전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130682&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130683": {
          "name": "어묵매운탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130683&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130684": {
          "name": "향라치킨윙튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130684&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130685": {
          "name": "벌집껍데기볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130685&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130686": {
          "name": "통마늘닭똥집(모래집)볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130686&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130688": {
          "name": "사천볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130688&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130689": {
          "name": "야채볶음밥&통소세지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130689&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-230428443": {
          "name": "칼칼바지락 유부많이탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=230428443&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-230430490": {
          "name": "쭈꾸미 볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=230430490&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130703": {
          "name": "야끼교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130703&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130704": {
          "name": "수교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130704&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130705": {
          "name": "닭목살구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130705&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130707": {
          "name": "황도",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130707&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130661": {
          "name": "테바사키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130661&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130662": {
          "name": "치킨가라아게",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130662&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130663": {
          "name": "버팔로치킨 윙&봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130663&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130664": {
          "name": "크리스피치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130664&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130665": {
          "name": "진미채튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130665&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130666": {
          "name": "모래집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130666&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130667": {
          "name": "오지치즈 프라이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130667&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130668": {
          "name": "튀김꼬치 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130668&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130670": {
          "name": "대왕모둠오징어 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130670&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130690": {
          "name": "팝콘감자&우유튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130690&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130691": {
          "name": "닭발&닭똥집(모래집)튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130691&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130692": {
          "name": "미니피쉬앤칩스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130692&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130693": {
          "name": "튀김고명세트(김말이,야채튀김,오징어튀김,어묵)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130693&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130694": {
          "name": "치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130694&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130695": {
          "name": "푸실리샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130695&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130696": {
          "name": "마카로니샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130696&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130697": {
          "name": "맥앤치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130697&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130698": {
          "name": "콘치즈마요",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130698&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130699": {
          "name": "우동사리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130699&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130701": {
          "name": "셀프주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130701&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130702": {
          "name": "치즈계란찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130702&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130708": {
          "name": "노가리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130708&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130709": {
          "name": "한치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130709&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130710": {
          "name": "반건오징어",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130710&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130711": {
          "name": "먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130711&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130712": {
          "name": "육포품은먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130712&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130713": {
          "name": "초절임",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130713&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130714": {
          "name": "오복채",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130714&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130715": {
          "name": "어니언크림",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130715&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130716": {
          "name": "마라소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130716&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130717": {
          "name": "치폴레소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130717&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130718": {
          "name": "치킨소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130718&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14906748-229130719": {
          "name": "케찹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14906748&menuDetail_shopNo=14906748&menuDetail_menuNo=229130719&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "7c2f30a88278c7c4": {
      "storeId": "7c2f30a88278c7c4",
      "baeminStoreUrl": "https://s.baemin.com/9U000wmHc02fk",
      "menus": {
        "baemin-14821051-219960441": {
          "name": "햄치즈 토스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960441&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960436": {
          "name": "프렌치 햄치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960436&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-242104847": {
          "name": "잠봉 스페셜 베이글",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=242104847&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-242105876": {
          "name": "잠봉 치즈 베이글",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=242105876&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-235131442": {
          "name": "프렌치 브리오슈 베이컨감자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=235131442&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-235133178": {
          "name": "프렌치 브리오슈 딥더블감자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=235133178&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-242108041": {
          "name": "잠봉 스페셜 베이글 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=242108041&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-242109065": {
          "name": "잠봉 치즈 베이글 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=242109065&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-235134713": {
          "name": "프렌치 브리오슈 베이컨감자 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=235134713&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-235136248": {
          "name": "프렌치 브리오슈 딥더블감자 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=235136248&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-229304669": {
          "name": "프렌치 브리오슈 스페셜 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=229304669&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-229306204": {
          "name": "프렌치 브리오슈 스크램블 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=229306204&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-226515204": {
          "name": "리얼 칠리 새우 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=226515204&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-226516739": {
          "name": "새우 스페셜 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=226516739&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960411": {
          "name": "계란후라이 햄치즈 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960411&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960416": {
          "name": "소이 크런치 치킨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960416&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960417": {
          "name": "프렌치 햄치즈 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960417&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960418": {
          "name": "스크램블 햄치즈 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960418&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960419": {
          "name": "스크램블 베이컨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960419&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960420": {
          "name": "리얼 양념치킨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960420&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960421": {
          "name": "감자 스페셜 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960421&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960422": {
          "name": "햄치즈 토스트 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960422&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960423": {
          "name": "햄스페셜 토스트 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960423&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960424": {
          "name": "베이컨 베스트 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960424&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960425": {
          "name": "그릴드 불갈비 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960425&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960426": {
          "name": "베이컨 포테이토 피자 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960426&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960427": {
          "name": "딥치즈 베이컨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960427&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960428": {
          "name": "딥치즈 베이컨 포테이토 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960428&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960429": {
          "name": "햄치즈 포테이토 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960429&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-229301087": {
          "name": "프렌치 브리오슈 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=229301087&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-229302878": {
          "name": "프렌치 브리오슈 스크램블",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=229302878&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-226509063": {
          "name": "리얼 칠리 새우",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=226509063&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-226510598": {
          "name": "새우 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=226510598&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960430": {
          "name": "계란후라이 햄치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960430&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960435": {
          "name": "소이 크런치 치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960435&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960437": {
          "name": "스크램블 햄치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960437&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960438": {
          "name": "스크램블 베이컨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960438&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960439": {
          "name": "리얼 양념치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960439&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960440": {
          "name": "감자 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960440&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960443": {
          "name": "베이컨 베스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960443&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960444": {
          "name": "그릴드 불갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960444&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960445": {
          "name": "베이컨 포테이토 피자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960445&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960446": {
          "name": "딥치즈 베이컨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960446&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960447": {
          "name": "딥치즈 베이컨 포테이토",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960447&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960448": {
          "name": "햄치즈 포테이토",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960448&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-242107017": {
          "name": "양송이 크림 컵스프",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=242107017&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960451": {
          "name": "포테이토 팝(시즈닝)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960451&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960452": {
          "name": "포테이토 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960452&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960454": {
          "name": "치즈 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960454&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-226512133": {
          "name": "칠리 포테이토 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=226512133&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960455": {
          "name": "어니언 포테이토 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960455&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960456": {
          "name": "시즈닝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960456&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960457": {
          "name": "H.아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960457&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960458": {
          "name": "I.아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960458&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960461": {
          "name": "아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960461&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960462": {
          "name": "콜라(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960462&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960463": {
          "name": "제로 콜라(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960463&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960464": {
          "name": "사이다(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960464&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960465": {
          "name": "제로 사이다(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960465&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960466": {
          "name": "오렌지주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960466&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14821051-219960467": {
          "name": "생수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14821051&menuDetail_shopNo=14821051&menuDetail_menuNo=219960467&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "8b1d2b5b3f11f3f8": {
      "storeId": "8b1d2b5b3f11f3f8",
      "baeminStoreUrl": "https://s.baemin.com/Rd000MRDjb89v",
      "menus": {
        "baemin-14925524-1047050627": {
          "name": "무뼈불닭발 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14925524&menuDetail_shopNo=14925524&menuDetail_menuNo=1047050627&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14925524-1047050629": {
          "name": "오돌뼈 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14925524&menuDetail_shopNo=14925524&menuDetail_menuNo=1047050629&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14925524-1047050630": {
          "name": "오돌뼈 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14925524&menuDetail_shopNo=14925524&menuDetail_menuNo=1047050630&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14925524-1047050633": {
          "name": "계란찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14925524&menuDetail_shopNo=14925524&menuDetail_menuNo=1047050633&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "8cc34f448ffb162c": {
      "storeId": "8cc34f448ffb162c",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=13129286",
      "menus": {
        "baemin-13129286-63709118": {
          "name": "햄스페셜 토스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=63709118&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132807817": {
          "name": "햄스페셜 토스트 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132807817&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-175172040": {
          "name": "스크램블 햄치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=175172040&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-242104070": {
          "name": "잠봉 스페셜 베이글",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=242104070&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-242105099": {
          "name": "잠봉 치즈 베이글",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=242105099&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-235130263": {
          "name": "프렌치 브리오슈 베이컨감자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=235130263&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-235131999": {
          "name": "프렌치 브리오슈 딥더블감자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=235131999&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-242107264": {
          "name": "잠봉 스페셜 베이글 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=242107264&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-242108288": {
          "name": "잠봉 치즈 베이글 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=242108288&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-235133534": {
          "name": "프렌치 브리오슈 베이컨감자 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=235133534&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-235135069": {
          "name": "프렌치 브리오슈 딥더블감자 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=235135069&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-229303493": {
          "name": "프렌치 브리오슈 스페셜 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=229303493&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-226514028": {
          "name": "리얼 칠리 새우 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=226514028&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-226515563": {
          "name": "새우 스페셜 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=226515563&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-207421235": {
          "name": "계란후라이 햄치즈 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=207421235&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-207422626": {
          "name": "계란후라이 스페셜 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=207422626&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-179720514": {
          "name": "프렌치 햄치즈 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=179720514&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-175178885": {
          "name": "스크램블 햄치즈 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=175178885&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-166048224": {
          "name": "감자 스페셜 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=166048224&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132806276": {
          "name": "햄치즈 토스트 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132806276&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132808742": {
          "name": "베이컨 베스트 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132808742&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-133391150": {
          "name": "그릴드 불갈비 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=133391150&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132811823": {
          "name": "베이컨 포테이토 피자 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132811823&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132813511": {
          "name": "딥치즈 베이컨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132813511&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132814723": {
          "name": "딥치즈 베이컨 포테이토 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132814723&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132815915": {
          "name": "햄치즈 포테이토 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132815915&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-229299911": {
          "name": "프렌치 브리오슈 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=229299911&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-226507887": {
          "name": "리얼 칠리 새우",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=226507887&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-226509422": {
          "name": "새우 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=226509422&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-207109122": {
          "name": "계란후라이 햄치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=207109122&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-207110614": {
          "name": "계란후라이 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=207110614&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-179853346": {
          "name": "프렌치 햄치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=179853346&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-166044411": {
          "name": "감자 스페셜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=166044411&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-63709117": {
          "name": "베이컨 베스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=63709117&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-99475327": {
          "name": "그릴드 불갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=99475327&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-63709116": {
          "name": "베이컨 포테이토 피자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=63709116&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-63709112": {
          "name": "딥치즈 베이컨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=63709112&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-63709111": {
          "name": "딥치즈 베이컨 포테이토",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=63709111&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-63709110": {
          "name": "햄치즈 포테이토",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=63709110&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-242106240": {
          "name": "양송이 크림 컵스프",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=242106240&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-200437467": {
          "name": "포테이토 팝(시즈닝)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=200437467&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-143809359": {
          "name": "포테이토 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=143809359&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-218156585": {
          "name": "코울슬로",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=218156585&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-187308084": {
          "name": "치즈 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=187308084&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-226510957": {
          "name": "칠리 포테이토 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=226510957&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-193872656": {
          "name": "어니언 포테이토 팝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=193872656&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-214705375": {
          "name": "시즈닝",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=214705375&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-235136604": {
          "name": "I.아메리카노(L)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=235136604&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-235156609": {
          "name": "아이스티(L)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=235156609&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132828978": {
          "name": "콜라(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132828978&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132830240": {
          "name": "제로 콜라(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132830240&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132831757": {
          "name": "사이다(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132831757&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-132833046": {
          "name": "제로 사이다(캔) 355ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=132833046&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-169566530": {
          "name": "오렌지주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=169566530&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13129286-169568334": {
          "name": "생수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13129286&menuDetail_shopNo=13129286&menuDetail_menuNo=169568334&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "8dceed269d174a88": {
      "storeId": "8dceed269d174a88",
      "baeminStoreUrl": "https://s.baemin.com/F3000H5iEtld8",
      "menus": {
        "baemin-14922682-231530823": {
          "name": "(아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530823&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530865": {
          "name": "디카페인 (아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530865&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530825": {
          "name": "(아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530825&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530831": {
          "name": "(아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530831&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-242037180": {
          "name": "번트 흑임자 슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=242037180&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-242039228": {
          "name": "핫 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=242039228&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-242041276": {
          "name": "아이스 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=242041276&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-242043324": {
          "name": "핫 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=242043324&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-242045372": {
          "name": "아이스 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=242045372&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-240692757": {
          "name": "(핫)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=240692757&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-240694805": {
          "name": "(아이스)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=240694805&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-240696853": {
          "name": "(핫)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=240696853&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-240698901": {
          "name": "(아이스)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=240698901&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-240700949": {
          "name": "(핫)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=240700949&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-240702997": {
          "name": "(아이스)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=240702997&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-240705045": {
          "name": "(핫)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=240705045&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-240707093": {
          "name": "(아이스)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=240707093&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-238108242": {
          "name": "알찬 포도 에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=238108242&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-238110289": {
          "name": "알찬 포도 요거트 스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=238110289&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-238112336": {
          "name": "(핫)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=238112336&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-238115133": {
          "name": "(아이스)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=238115133&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-238117180": {
          "name": "알찬 옥수수 치즈팝콘 쉐이키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=238117180&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-238119227": {
          "name": "옥수수 모찌 크림샌드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=238119227&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-238121274": {
          "name": "화이트치즈팝콘",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=238121274&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-233154234": {
          "name": "로제떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=233154234&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-233160374": {
          "name": "매콤소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=233160374&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-233163444": {
          "name": "간장소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=233163444&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-232201873": {
          "name": "체리레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=232201873&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-232204945": {
          "name": "청포도레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=232204945&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-232208016": {
          "name": "레인보우레드불스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=232208016&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530780": {
          "name": "스윗수박파인스무디미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530780&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530781": {
          "name": "스윗수박파인스무디라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530781&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530782": {
          "name": "스윗망고주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530782&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530783": {
          "name": "스윗망고요거라떼미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530783&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530784": {
          "name": "스윗망고요거라떼라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530784&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530785": {
          "name": "딸기머핀",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530785&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530786": {
          "name": "말차머핀",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530786&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530824": {
          "name": "(핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530824&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530826": {
          "name": "(핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530826&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231845968": {
          "name": "(아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231845968&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231849065": {
          "name": "(핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231849065&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530827": {
          "name": "(아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530827&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530828": {
          "name": "(핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530828&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530829": {
          "name": "(아이스)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530829&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530830": {
          "name": "(핫)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530830&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530832": {
          "name": "(핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530832&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530835": {
          "name": "(아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530835&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530836": {
          "name": "(핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530836&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530837": {
          "name": "(아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530837&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530838": {
          "name": "(핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530838&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530839": {
          "name": "(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530839&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530840": {
          "name": "(아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530840&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530841": {
          "name": "(핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530841&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530844": {
          "name": "(아이스)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530844&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530845": {
          "name": "(핫)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530845&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530847": {
          "name": "(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530847&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530849": {
          "name": "(핫)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530849&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530850": {
          "name": "(아이스)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530850&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530859": {
          "name": "아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530859&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530860": {
          "name": "레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530860&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530862": {
          "name": "콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530862&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530863": {
          "name": "바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530863&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530864": {
          "name": "헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530864&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530866": {
          "name": "디카페인 (핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530866&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530867": {
          "name": "디카페인 (아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530867&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530868": {
          "name": "디카페인 (핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530868&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530869": {
          "name": "디카페인 (아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530869&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530870": {
          "name": "디카페인 (핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530870&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530871": {
          "name": "디카페인 (아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530871&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530872": {
          "name": "디카페인 (핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530872&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530875": {
          "name": "디카페인 (아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530875&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530876": {
          "name": "디카페인 (핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530876&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530877": {
          "name": "디카페인 (아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530877&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530878": {
          "name": "디카페인 (핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530878&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530879": {
          "name": "디카페인 (아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530879&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530880": {
          "name": "디카페인 (핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530880&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231854699": {
          "name": "디카페인 (아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231854699&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231860327": {
          "name": "디카페인 (핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231860327&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530883": {
          "name": "디카페인 (아이스)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530883&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530884": {
          "name": "디카페인 (핫)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530884&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530885": {
          "name": "디카페인 (아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530885&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530886": {
          "name": "디카페인(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530886&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530897": {
          "name": "디카페인 아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530897&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530898": {
          "name": "디카페인 레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530898&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530900": {
          "name": "디카페인 콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530900&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530901": {
          "name": "디카페인 바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530901&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530902": {
          "name": "디카페인 헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530902&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530903": {
          "name": "디카페인 에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530903&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530904": {
          "name": "(아이스)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530904&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530905": {
          "name": "(핫)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530905&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530908": {
          "name": "(아이스)저당 믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530908&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530910": {
          "name": "(아이스)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530910&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530911": {
          "name": "(핫)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530911&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530912": {
          "name": "(아이스)저당 카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530912&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530913": {
          "name": "(핫)저당 카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530913&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530915": {
          "name": "(아이스)저당 초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530915&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530916": {
          "name": "(핫)저당 초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530916&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530918": {
          "name": "(핫)저당 말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530918&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231863401": {
          "name": "(아이스)저당 미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231863401&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231866471": {
          "name": "(핫)저당 미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231866471&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530919": {
          "name": "저당 코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530919&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530920": {
          "name": "저당 플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530920&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530921": {
          "name": "저당 딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530921&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530922": {
          "name": "저당 블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530922&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231869558": {
          "name": "저당 복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231869558&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530923": {
          "name": "저당 망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530923&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530926": {
          "name": "(아이스)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530926&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530928": {
          "name": "(아이스)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530928&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530929": {
          "name": "(핫)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530929&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530930": {
          "name": "(아이스)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530930&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530931": {
          "name": "(핫)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530931&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530932": {
          "name": "딸기라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530932&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530934": {
          "name": "딸기 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530934&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231872640": {
          "name": "(아이스)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231872640&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231875724": {
          "name": "(핫)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231875724&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530802": {
          "name": "(아이스)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530802&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530803": {
          "name": "(핫)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530803&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231878816": {
          "name": "(아이스)우베퍼플라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231878816&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231881886": {
          "name": "(핫)우베퍼플라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231881886&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530936": {
          "name": "타로버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530936&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530937": {
          "name": "흑설탕버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530937&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530957": {
          "name": "애플과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530957&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530958": {
          "name": "오렌지과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530958&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530959": {
          "name": "체리콕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530959&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530960": {
          "name": "크림소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530960&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530961": {
          "name": "메론소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530961&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231885379": {
          "name": "복숭아에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231885379&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231888449": {
          "name": "체리에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231888449&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231892543": {
          "name": "리치캐모마일스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231892543&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530963": {
          "name": "자몽에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530963&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530964": {
          "name": "레몬에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530964&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530813": {
          "name": "(아이스)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530813&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530814": {
          "name": "(핫)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530814&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530815": {
          "name": "(아이스)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530815&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530816": {
          "name": "(핫)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530816&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530817": {
          "name": "(아이스)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530817&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530818": {
          "name": "(핫)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530818&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530819": {
          "name": "율무프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530819&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530820": {
          "name": "(아이스)말차 아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530820&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530821": {
          "name": "(아이스)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530821&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530822": {
          "name": "(핫)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530822&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530978": {
          "name": "말차프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530978&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530967": {
          "name": "초코쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530967&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530796": {
          "name": "딸기초코쿠키스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530796&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231904994": {
          "name": "망고스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231904994&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530970": {
          "name": "블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530970&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530971": {
          "name": "망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530971&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530972": {
          "name": "플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530972&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530973": {
          "name": "딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530973&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231908164": {
          "name": "복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231908164&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530974": {
          "name": "자두피치스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530974&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530976": {
          "name": "쿠키앤크림프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530976&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14922682-231530977": {
          "name": "자바칩프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14922682&menuDetail_shopNo=14922682&menuDetail_menuNo=231530977&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "92a4cc9e3853046f": {
      "storeId": "92a4cc9e3853046f",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14184172",
      "menus": {
        "baemin-14184172-155154512": {
          "name": "아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14184172&menuDetail_shopNo=14184172&menuDetail_menuNo=155154512&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14184172-155156512": {
          "name": "모과 허니 홍초에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14184172&menuDetail_shopNo=14184172&menuDetail_menuNo=155156512&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14184172-155156524": {
          "name": "한라봉 에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14184172&menuDetail_shopNo=14184172&menuDetail_menuNo=155156524&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14184172-155156656": {
          "name": "솔티드 커피 쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14184172&menuDetail_shopNo=14184172&menuDetail_menuNo=155156656&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14184172-155156721": {
          "name": "흑당 미숫가루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14184172&menuDetail_shopNo=14184172&menuDetail_menuNo=155156721&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "a71ec641c0e747ea": {
      "storeId": "a71ec641c0e747ea",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14972523",
      "menus": {
        "baemin-14972523-1049664540": {
          "name": "통뼈불닭발 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972523&menuDetail_shopNo=14972523&menuDetail_menuNo=1049664540&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972523-1049664536": {
          "name": "오돌뼈 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972523&menuDetail_shopNo=14972523&menuDetail_menuNo=1049664536&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972523-1049664537": {
          "name": "오돌뼈 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972523&menuDetail_shopNo=14972523&menuDetail_menuNo=1049664537&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972523-1049664546": {
          "name": "계란찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972523&menuDetail_shopNo=14972523&menuDetail_menuNo=1049664546&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "aabdfa940af1c017": {
      "storeId": "aabdfa940af1c017",
      "baeminStoreUrl": "https://s.baemin.com/Zo000f8yEhFgC",
      "menus": {
        "baemin-13346861-1046319159": {
          "name": "[맵부심]바베큐쌈닭",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319159&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319157": {
          "name": "[시그니처]쌈닭+쫄뱅이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319157&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319160": {
          "name": "[Mexican]쌈닭화히타",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319160&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319164": {
          "name": "[겉바속촉]바사칸닭",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319164&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319155": {
          "name": "[요즘인기]촉촉칸치빵파티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319155&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319156": {
          "name": "[홈파티추천]바사칸치빵파티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319156&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319161": {
          "name": "[코끝찡]쌈닭파이팅",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319161&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319166": {
          "name": "양념에반한닭",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319166&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319167": {
          "name": "간장에반한닭",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319167&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319162": {
          "name": "[말이필요없]바사칸닭+쫄뱅이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319162&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319165": {
          "name": "[NEW]쏘핫레드홀릭",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319165&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "쏘핫레드홀릭"
        },
        "baemin-13346861-1046319168": {
          "name": "양념간장에반한닭",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319168&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319169": {
          "name": "[오리지널세트]촉촉칸닭+쫄뱅이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319169&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319170": {
          "name": "[요즘핫한]촉촉칸파닭",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319170&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319171": {
          "name": "[오리지널]촉촉칸닭",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319171&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319172": {
          "name": "[NEW]쏘핫레드그릴",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319172&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "쏘핫레드그릴"
        },
        "baemin-13346861-1046319173": {
          "name": "[아이들추천]불고기그릴",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319173&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319174": {
          "name": "갈릭로스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319174&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319175": {
          "name": "시실리안 치킨퀘사디아",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319175&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319176": {
          "name": "불고기 치킨퀘사디아",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319176&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319177": {
          "name": "[풍미1등]쫄뱅이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319177&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319178": {
          "name": "[풍미추천]치쫄면",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319178&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319179": {
          "name": "[맛잇게매운]무뼈불닭발",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319179&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319180": {
          "name": "셀프주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319180&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319181": {
          "name": "미안한 포테이토",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319181&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319182": {
          "name": "국물떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319182&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319183": {
          "name": "[NEW]모짜치즈볼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319183&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "모짜치즈볼"
        },
        "baemin-13346861-1046319184": {
          "name": "치빵치킨샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319184&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319185": {
          "name": "[NEW]야시장새우깡",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319185&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "야시장새우깡"
        },
        "baemin-13346861-1046319186": {
          "name": "[짭쪼름한]오다리튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319186&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319187": {
          "name": "똥집강정",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319187&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319188": {
          "name": "[NEW]매운똥집강정",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319188&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "매운똥집강정"
        },
        "baemin-13346861-1046319189": {
          "name": "쌈무 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319189&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319190": {
          "name": "깻잎 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319190&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319191": {
          "name": "또띠아 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319191&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319192": {
          "name": "치빵 추가(2ea)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319192&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319193": {
          "name": "날치알",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319193&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319194": {
          "name": "화히타소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319194&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319195": {
          "name": "갈릭치즈소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319195&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319196": {
          "name": "칠리소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319196&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319198": {
          "name": "땡초소스(바베큐쌈닭소스)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319198&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319199": {
          "name": "쏘핫레드소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319199&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319200": {
          "name": "양념치킨소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319200&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319201": {
          "name": "파닭겨자소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319201&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319202": {
          "name": "스리라차마요소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319202&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319204": {
          "name": "마요네즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319204&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-1046319205": {
          "name": "케찹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=1046319205&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13346861-64580285": {
          "name": "참이슬 후레쉬",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13346861&menuDetail_shopNo=13346861&menuDetail_menuNo=64580285&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "b0d60ac85d81c3b9": {
      "storeId": "b0d60ac85d81c3b9",
      "baeminStoreUrl": "https://s.baemin.com/J4000LVWQpGjf",
      "menus": {
        "baemin-14964933-238317312": {
          "name": "가득햄 부대찌개 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317312&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317302": {
          "name": "쫄볶이 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317302&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317298": {
          "name": "부대 떡볶이 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317298&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317311": {
          "name": "짬뽕 부대찌개 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317311&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317285": {
          "name": "가성비 땅스세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317285&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317286": {
          "name": "옹심이 만두전골 부대세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317286&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317288": {
          "name": "어묵 쫄볶이 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317288&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317289": {
          "name": "떡볶이 식혜 세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317289&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317290": {
          "name": "떡볶이 주먹밥 세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317290&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317291": {
          "name": "떡볶이 유부초밥 세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317291&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317292": {
          "name": "땅스즉석떡볶이 + 튀김추가(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317292&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317293": {
          "name": "오리지널 국물떡볶이 + 어묵추가(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317293&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317294": {
          "name": "오리지널 국물떡볶이 + 누들밀떡추가(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317294&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317295": {
          "name": "부대찌개 캠핑 세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317295&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317296": {
          "name": "부대찌개 일회용냄비 세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317296&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317297": {
          "name": "떡볶이 일회용냄비 세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317297&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317299": {
          "name": "김치피자 떡볶이 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317299&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317300": {
          "name": "로제 떡볶이 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317300&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317301": {
          "name": "치즈 떡볶이 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317301&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317305": {
          "name": "더블치즈 부대찌개 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317305&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317306": {
          "name": "부대찌개 식혜 세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317306&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317307": {
          "name": "부대찌개 주먹밥 세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317307&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317308": {
          "name": "부대찌개 유부초밥 세트(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317308&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317309": {
          "name": "깡통햄 부대찌개 + 깡통햄 추가(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317309&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317310": {
          "name": "땅스부대찌개 + 햇반 추가(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317310&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317313": {
          "name": "깡통햄 부대찌개 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317313&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317314": {
          "name": "모둠 부대찌개 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317314&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317315": {
          "name": "십센치 부대찌개 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317315&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317316": {
          "name": "토마토 부대찌개 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317316&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317317": {
          "name": "베이컨 부대찌개 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317317&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317318": {
          "name": "왕만두 부대찌개 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317318&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317319": {
          "name": "치즈 부대찌개 3인분(비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317319&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317322": {
          "name": "참치마요 주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317322&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317323": {
          "name": "간장버터치즈 주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317323&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317327": {
          "name": "모둠튀김 추가 (비조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317327&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317328": {
          "name": "어묵 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317328&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317329": {
          "name": "모짜렐라치즈 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317329&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317330": {
          "name": "모둠사리 추가(햄+물만두+치즈2장+당면)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317330&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317331": {
          "name": "십센치 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317331&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317332": {
          "name": "깡통햄 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317332&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317333": {
          "name": "베이컨 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317333&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317334": {
          "name": "햄 추가(촙트+오팜+후랑크)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317334&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317335": {
          "name": "당면 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317335&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317336": {
          "name": "라면 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317336&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317337": {
          "name": "쫄면 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317337&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317338": {
          "name": "옹심이만두(8개) 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317338&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317339": {
          "name": "토마토 소스 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317339&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317340": {
          "name": "콩사리(베이크드 빈스+다진 김치+다진 마늘) 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317340&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317341": {
          "name": "두부 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317341&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317342": {
          "name": "기본햄사리(촙트+오팜+민찌+후랑크) 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317342&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317343": {
          "name": "물만두(10개) 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317343&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317344": {
          "name": "야채(파+팽이버섯+느타리+떡국떡+당면) 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317344&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317345": {
          "name": "왕만두(김치왕만두 2개+고기왕만두 2개) 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317345&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317346": {
          "name": "떡국떡 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317346&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317347": {
          "name": "치즈(체다슬라이스치즈 2장) 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317347&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317348": {
          "name": "누들밀떡 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317348&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317349": {
          "name": "비엔나소시지(10개) 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317349&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317350": {
          "name": "부대찌개 보통맛 육수 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317350&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317351": {
          "name": "부대찌개 매운맛 육수 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317351&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317353": {
          "name": "떡볶이 순한맛 육수 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317353&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317354": {
          "name": "떡볶이 매운맛 육수 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317354&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317355": {
          "name": "떡볶이 로제 육수 추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317355&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317357": {
          "name": "땅스식혜 400ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317357&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14964933-238317364": {
          "name": "생수 500ml",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14964933&menuDetail_shopNo=14964933&menuDetail_menuNo=238317364&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "b0e262e2467770bc": {
      "storeId": "b0e262e2467770bc",
      "baeminStoreUrl": "https://s.baemin.com/rf000N7sMdJhr",
      "menus": {
        "baemin-14904497-228890012": {
          "name": "닭산적꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890012&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890016": {
          "name": "은행꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890016&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890037": {
          "name": "김치우동",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890037&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-239702952": {
          "name": "스테미너 매콤장어꼬치&일본식 계란말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=239702952&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-233113864": {
          "name": "쭈꾸미볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=233113864&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-233115911": {
          "name": "김치말이국수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=233115911&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-233120005": {
          "name": "맥앤치즈골든마운틴",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=233120005&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890044": {
          "name": "알탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890044&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890040": {
          "name": "국물떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890040&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890013": {
          "name": "염통꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890013&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890014": {
          "name": "닭껍질꼬치(간장/매운)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890014&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890017": {
          "name": "매운닭살꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890017&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890019": {
          "name": "모래집 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890019&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890020": {
          "name": "통날개 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890020&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890022": {
          "name": "팽이버섯말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890022&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890025": {
          "name": "매운날개꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890025&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890026": {
          "name": "시샤모구이&쥐포구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890026&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890035": {
          "name": "새우볼 튀김 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890035&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890038": {
          "name": "닭발볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890038&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890039": {
          "name": "치즈닭갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890039&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890041": {
          "name": "골뱅이무침&쫄면",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890041&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890042": {
          "name": "돈꼬츠어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890042&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890043": {
          "name": "매콤해물듬뿍어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890043&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890045": {
          "name": "부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890045&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890046": {
          "name": "교자전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890046&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890049": {
          "name": "어묵매운탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890049&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890050": {
          "name": "향라치킨윙튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890050&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890051": {
          "name": "벌집껍데기볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890051&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890052": {
          "name": "통마늘닭똥집(모래집)볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890052&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890054": {
          "name": "사천볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890054&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-230428259": {
          "name": "칼칼바지락 유부많이탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=230428259&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-230430306": {
          "name": "쭈꾸미 볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=230430306&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890069": {
          "name": "야끼교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890069&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890070": {
          "name": "수교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890070&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890073": {
          "name": "황도",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890073&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890027": {
          "name": "테바사키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890027&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890029": {
          "name": "버팔로치킨 윙&봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890029&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890030": {
          "name": "크리스피치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890030&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890031": {
          "name": "진미채튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890031&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890032": {
          "name": "모래집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890032&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890033": {
          "name": "오지치즈 프라이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890033&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890034": {
          "name": "튀김꼬치 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890034&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890036": {
          "name": "대왕모둠오징어 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890036&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890056": {
          "name": "팝콘감자&우유튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890056&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890057": {
          "name": "닭발&닭똥집(모래집)튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890057&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890059": {
          "name": "튀김고명세트(김말이,야채튀김,오징어튀김,어묵)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890059&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890060": {
          "name": "치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890060&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890065": {
          "name": "우동사리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890065&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890067": {
          "name": "셀프주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890067&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890068": {
          "name": "치즈계란찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890068&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890074": {
          "name": "노가리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890074&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890075": {
          "name": "한치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890075&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890076": {
          "name": "반건오징어",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890076&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890077": {
          "name": "먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890077&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890078": {
          "name": "육포품은먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890078&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890081": {
          "name": "어니언크림",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890081&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890082": {
          "name": "마라소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890082&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890084": {
          "name": "치킨소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890084&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890085": {
          "name": "케찹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890085&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890094": {
          "name": "테라",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890094&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890095": {
          "name": "카스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890095&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890096": {
          "name": "참이슬 후레쉬",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890096&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890097": {
          "name": "진로",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890097&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14904497-228890099": {
          "name": "새로",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14904497&menuDetail_shopNo=14904497&menuDetail_menuNo=228890099&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "b326575a680e2d8a": {
      "storeId": "b326575a680e2d8a",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14942044",
      "menus": {
        "baemin-14942044-234958439": {
          "name": "전복죽 (보양)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958439&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958456": {
          "name": "낙지김치죽 (해장)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958456&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958426": {
          "name": "쇠고기듬뿍야채죽(소고기1.5배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958426&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958460": {
          "name": "단호박죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958460&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-241208766": {
          "name": "[NEW] 버섯들깨산나물죽(정담)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=241208766&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "버섯들깨산나물죽(정담)"
        },
        "baemin-14942044-241210814": {
          "name": "[NEW] 버섯산나물된장비빔밥(정담)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=241210814&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "버섯산나물된장비빔밥(정담)"
        },
        "baemin-14942044-234958413": {
          "name": "[시그니처] 장조림버터비빔밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958413&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958414": {
          "name": "낙지김치비빔밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958414&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958415": {
          "name": "불고기낙지비빔밥 (불낙)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958415&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958416": {
          "name": "신짬뽕비빔밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958416&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958417": {
          "name": "전복내장해물비빔밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958417&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958419": {
          "name": "6가지나물비빔밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958419&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958420": {
          "name": "소불고기나물비빔밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958420&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958421": {
          "name": "제육볶음나물비빔밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958421&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958422": {
          "name": "해물된장뚝배기",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958422&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958424": {
          "name": "콩비지뚝배기",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958424&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958425": {
          "name": "소불고기버섯뚝배기",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958425&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958428": {
          "name": "쇠고기듬뿍버섯죽(소고기1.5배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958428&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958429": {
          "name": "쇠고기버섯죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958429&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958430": {
          "name": "새우죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958430&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958431": {
          "name": "특새우죽 (새우2배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958431&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958432": {
          "name": "해물죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958432&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958434": {
          "name": "통영굴버섯죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958434&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958435": {
          "name": "특통영굴버섯죽 (굴2배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958435&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958436": {
          "name": "7가지야채죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958436&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958437": {
          "name": "참치야채죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958437&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958438": {
          "name": "흰죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958438&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958440": {
          "name": "진전복죽 (전복2배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958440&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958441": {
          "name": "특전복죽 (전복3배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958441&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958442": {
          "name": "전복내장죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958442&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958443": {
          "name": "진전복내장죽 (전복2배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958443&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958444": {
          "name": "특전복내장죽 (전복3배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958444&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958445": {
          "name": "트러플전복죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958445&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958446": {
          "name": "특트러플전복죽 (전복2배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958446&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958447": {
          "name": "삼계전복죽 (보양)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958447&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958448": {
          "name": "추어죽 (보양)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958448&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958449": {
          "name": "자연송이쇠고기죽 (보양)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958449&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958450": {
          "name": "특자연송이쇠고기죽 (송이2배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958450&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958451": {
          "name": "삼계죽 (보양)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958451&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958453": {
          "name": "홍게품은죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958453&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958454": {
          "name": "진홍게품은죽 (홍게다리살2배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958454&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958455": {
          "name": "특홍게품은죽 (홍게다리살3배)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958455&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958457": {
          "name": "(배달앱 전용) 치즈 낙지김치죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958457&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958458": {
          "name": "신짬뽕죽 (해장)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958458&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958459": {
          "name": "(배달앱 전용) 치즈 신짬뽕죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958459&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-241202622": {
          "name": "[NEW] 저당 단호박죽(정담)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=241202622&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "저당 단호박죽(정담)"
        },
        "baemin-14942044-234958462": {
          "name": "단팥죽(달달한 새알팥죽)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958462&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-241204670": {
          "name": "[NEW] 저당 단팥죽(정담)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=241204670&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "저당 단팥죽(정담)"
        },
        "baemin-14942044-234958461": {
          "name": "동지팥죽(담백한 밥알팥죽)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958461&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-237769305": {
          "name": "팥칼국수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=237769305&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958463": {
          "name": "녹두죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958463&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958464": {
          "name": "명품잣죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958464&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958465": {
          "name": "흑임자죽",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958465&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958466": {
          "name": "푸팟퐁커리게살쮺 (카레)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958466&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958467": {
          "name": "참깨계란새우쮺(반반죽)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958467&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-241206718": {
          "name": "[NEW] 든든한끼 저당 본쇠고기장조림(80g)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=241206718&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "든든한끼 저당 본쇠고기장조림(80g)"
        },
        "baemin-14942044-234958470": {
          "name": "든든한끼 본쇠고기장조림(80g)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958470&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958469": {
          "name": "본메추리알장조림(400g)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958469&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958474": {
          "name": "본쇠고기장조림(300g)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958474&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958475": {
          "name": "본메추리알쇠고기장조림(150g)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958475&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958476": {
          "name": "본오징어초무침(150g)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958476&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958477": {
          "name": "본비트동치미(1kg)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958477&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958478": {
          "name": "본오징어젓갈(130g)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958478&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958479": {
          "name": "본낙지젓갈(130g)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958479&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958484": {
          "name": "단호박식혜 238ml (건강음료)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958484&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958485": {
          "name": "우리 땅 청매실 100ml (건강음료)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958485&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958486": {
          "name": "양배추사과즙 100ml (건강음료)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958486&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958487": {
          "name": "진짜배즙 100ml (건강음료)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958487&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958488": {
          "name": "뽀로로 홍삼쏙쏙 100ml (건강음료)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958488&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958489": {
          "name": "본매실골드 500ml (건강음료)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958489&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958490": {
          "name": "[보들보들] 영양 계란찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958490&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958491": {
          "name": "쫄깃감자찐만두",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958491&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958492": {
          "name": "철판소불고기",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958492&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958493": {
          "name": "단호박고추장(25g)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958493&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958494": {
          "name": "베이비 한우참깨애호박죽 (후기 이유식)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958494&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14942044-234958495": {
          "name": "베이비 한우야채진밥 (완료기 이유식)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14942044&menuDetail_shopNo=14942044&menuDetail_menuNo=234958495&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "b929671df25edf9d": {
      "storeId": "b929671df25edf9d",
      "baeminStoreUrl": "https://s.baemin.com/cy000i5rW6PP2",
      "menus": {
        "baemin-14561927-203888029": {
          "name": "(아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=203888029&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231845480": {
          "name": "(아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231845480&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129510": {
          "name": "(아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129510&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129725": {
          "name": "복숭아아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129725&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129535": {
          "name": "아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129535&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-242036714": {
          "name": "번트 흑임자 슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=242036714&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-242040810": {
          "name": "아이스 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=242040810&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-242042858": {
          "name": "핫 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=242042858&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-242044906": {
          "name": "아이스 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=242044906&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-240692287": {
          "name": "(핫)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=240692287&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-240694335": {
          "name": "(아이스)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=240694335&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-240696383": {
          "name": "(핫)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=240696383&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-240702527": {
          "name": "(아이스)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=240702527&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-240704575": {
          "name": "(핫)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=240704575&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-240706623": {
          "name": "(아이스)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=240706623&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-240130510": {
          "name": "아그작딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=240130510&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-238107771": {
          "name": "알찬 포도 에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=238107771&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-238109818": {
          "name": "알찬 포도 요거트 스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=238109818&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-238111865": {
          "name": "(핫)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=238111865&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-238114662": {
          "name": "(아이스)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=238114662&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-238116709": {
          "name": "알찬 옥수수 치즈팝콘 쉐이키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=238116709&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-238118756": {
          "name": "옥수수 모찌 크림샌드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=238118756&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-238120803": {
          "name": "화이트치즈팝콘",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=238120803&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-233159886": {
          "name": "매콤소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=233159886&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-233162956": {
          "name": "간장소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=233162956&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-234500974": {
          "name": "우베크림슈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=234500974&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-232201385": {
          "name": "체리레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=232201385&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-232204457": {
          "name": "청포도레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=232204457&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-228952173": {
          "name": "스윗수박파인스무디미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=228952173&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-228955243": {
          "name": "스윗수박파인스무디라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=228955243&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-228958313": {
          "name": "스윗망고주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=228958313&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-228961383": {
          "name": "스윗망고요거라떼미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=228961383&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-228964453": {
          "name": "스윗망고요거라떼라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=228964453&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-228967523": {
          "name": "딸기머핀",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=228967523&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-228970593": {
          "name": "말차머핀",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=228970593&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129550": {
          "name": "(핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129550&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129504": {
          "name": "(아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129504&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129506": {
          "name": "(아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129506&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129553": {
          "name": "(핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129553&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129508": {
          "name": "(아이스)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129508&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129555": {
          "name": "(핫)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129555&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129558": {
          "name": "(핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129558&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129512": {
          "name": "(아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129512&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129560": {
          "name": "(핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129560&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129514": {
          "name": "(아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129514&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129562": {
          "name": "(핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129562&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129518": {
          "name": "(아이스)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129518&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129564": {
          "name": "(핫)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129564&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129520": {
          "name": "(아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129520&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129566": {
          "name": "(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129566&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-217590235": {
          "name": "(핫)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=217590235&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-217593467": {
          "name": "(아이스)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=217593467&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-230639100": {
          "name": "레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=230639100&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129539": {
          "name": "콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129539&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129541": {
          "name": "바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129541&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129543": {
          "name": "헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129543&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205665116": {
          "name": "디카페인 (아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205665116&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205667747": {
          "name": "디카페인 (핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205667747&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205670378": {
          "name": "디카페인 (아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205670378&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205673120": {
          "name": "디카페인 (핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205673120&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205675751": {
          "name": "디카페인 (아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205675751&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205678382": {
          "name": "디카페인 (핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205678382&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205681013": {
          "name": "디카페인 (아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205681013&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205683644": {
          "name": "디카페인 (핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205683644&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205686275": {
          "name": "디카페인 (아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205686275&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205688906": {
          "name": "디카페인 (핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205688906&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205691708": {
          "name": "디카페인 (아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205691708&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205694339": {
          "name": "디카페인 (핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205694339&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205696970": {
          "name": "디카페인 (아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205696970&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205699601": {
          "name": "디카페인 (핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205699601&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231854211": {
          "name": "디카페인 (아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231854211&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231859839": {
          "name": "디카페인 (핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231859839&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205702232": {
          "name": "디카페인 (아이스)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205702232&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205704863": {
          "name": "디카페인 (핫)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205704863&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-230642547": {
          "name": "디카페인 레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=230642547&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205744988": {
          "name": "디카페인 콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205744988&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205747619": {
          "name": "디카페인 바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205747619&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-205750250": {
          "name": "디카페인 헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=205750250&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-208151723": {
          "name": "디카페인 에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=208151723&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129583": {
          "name": "(아이스)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129583&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129587": {
          "name": "(아이스)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129587&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129589": {
          "name": "(핫)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129589&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129591": {
          "name": "(아이스)저당 카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129591&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129592": {
          "name": "(핫)저당 카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129592&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129606": {
          "name": "(핫)저당 말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129606&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231862913": {
          "name": "(아이스)저당 미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231862913&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231865983": {
          "name": "(핫)저당 미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231865983&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129608": {
          "name": "저당 코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129608&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129610": {
          "name": "저당 플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129610&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129612": {
          "name": "저당 딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129612&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129614": {
          "name": "저당 블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129614&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231869070": {
          "name": "저당 복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231869070&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129615": {
          "name": "저당 망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129615&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129697": {
          "name": "(아이스)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129697&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129696": {
          "name": "(핫)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129696&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129701": {
          "name": "(아이스)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129701&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129700": {
          "name": "(핫)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129700&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129690": {
          "name": "(아이스)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129690&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129691": {
          "name": "(핫)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129691&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129692": {
          "name": "딸기라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129692&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-196107318": {
          "name": "딸기 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=196107318&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231872152": {
          "name": "(아이스)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231872152&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231875236": {
          "name": "(핫)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231875236&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-222375339": {
          "name": "(아이스)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=222375339&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-222378425": {
          "name": "(핫)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=222378425&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129705": {
          "name": "타로버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129705&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129704": {
          "name": "흑설탕버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129704&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129485": {
          "name": "애플과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129485&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129486": {
          "name": "오렌지과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129486&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129754": {
          "name": "체리콕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129754&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129752": {
          "name": "크림소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129752&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129753": {
          "name": "메론소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129753&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231884891": {
          "name": "복숭아에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231884891&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231887961": {
          "name": "체리에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231887961&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231898210": {
          "name": "트로피칼스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231898210&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129748": {
          "name": "애플망고에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129748&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129749": {
          "name": "자몽에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129749&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129751": {
          "name": "레몬에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129751&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-215571068": {
          "name": "(아이스)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=215571068&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-215574145": {
          "name": "(핫)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=215574145&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-215577215": {
          "name": "(아이스)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=215577215&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-215580285": {
          "name": "(핫)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=215580285&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-208154793": {
          "name": "(아이스)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=208154793&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-208157863": {
          "name": "(핫)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=208157863&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-208160933": {
          "name": "율무프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=208160933&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129702": {
          "name": "(아이스)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129702&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129703": {
          "name": "(핫)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129703&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129722": {
          "name": "말차프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129722&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129711": {
          "name": "초코쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129711&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129710": {
          "name": "밀크쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129710&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129708": {
          "name": "에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129708&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231901436": {
          "name": "딸기쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231901436&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-224511393": {
          "name": "딸기초코쿠키스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=224511393&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231904506": {
          "name": "망고스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231904506&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129714": {
          "name": "블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129714&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129715": {
          "name": "망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129715&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129712": {
          "name": "플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129712&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129713": {
          "name": "딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129713&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231907676": {
          "name": "복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231907676&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129718": {
          "name": "자두피치스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129718&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129720": {
          "name": "쿠키앤크림프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129720&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129723": {
          "name": "자바칩프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129723&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-185129707": {
          "name": "코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=185129707&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-231910746": {
          "name": "솔티드카라멜프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=231910746&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-237095080": {
          "name": "제로 복숭아 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=237095080&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-237098150": {
          "name": "제로 매실 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=237098150&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14561927-237101277": {
          "name": "제로 오렌지 멜론 머틀티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14561927&menuDetail_shopNo=14561927&menuDetail_menuNo=237101277&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "ba62152dab64af04": {
      "storeId": "ba62152dab64af04",
      "baeminStoreUrl": "https://s.baemin.com/4X000MA4NUWL0",
      "menus": {
        "baemin-14970739-239140773": {
          "name": "(아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140773&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140901": {
          "name": "블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140901&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-242039296": {
          "name": "핫 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=242039296&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140873": {
          "name": "체리콕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140873&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-242037248": {
          "name": "번트 흑임자 슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=242037248&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-242041344": {
          "name": "아이스 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=242041344&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-242043392": {
          "name": "핫 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=242043392&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-242045440": {
          "name": "아이스 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=242045440&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-240692825": {
          "name": "(핫)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=240692825&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-240694873": {
          "name": "(아이스)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=240694873&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-240696921": {
          "name": "(핫)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=240696921&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-240698969": {
          "name": "(아이스)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=240698969&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-240701017": {
          "name": "(핫)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=240701017&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-240703065": {
          "name": "(아이스)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=240703065&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-240705113": {
          "name": "(핫)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=240705113&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-240707161": {
          "name": "(아이스)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=240707161&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-240131049": {
          "name": "아그작딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=240131049&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140739": {
          "name": "알찬 포도 에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140739&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140740": {
          "name": "알찬 포도 요거트 스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140740&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140741": {
          "name": "(핫)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140741&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140742": {
          "name": "(아이스)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140742&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140743": {
          "name": "알찬 옥수수 치즈팝콘 쉐이키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140743&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140745": {
          "name": "화이트치즈팝콘",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140745&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140749": {
          "name": "매콤소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140749&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140750": {
          "name": "간장소보로밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140750&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140754": {
          "name": "우베크림슈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140754&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140755": {
          "name": "체리레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140755&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140756": {
          "name": "청포도레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140756&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140757": {
          "name": "레인보우레드불스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140757&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140764": {
          "name": "스윗수박주스라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140764&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140765": {
          "name": "스윗수박주스점보",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140765&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140766": {
          "name": "스윗수박파인스무디미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140766&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140767": {
          "name": "스윗수박파인스무디라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140767&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140768": {
          "name": "스윗망고주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140768&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140769": {
          "name": "스윗망고요거라떼미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140769&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140770": {
          "name": "스윗망고요거라떼라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140770&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140771": {
          "name": "딸기머핀",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140771&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140776": {
          "name": "(핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140776&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140777": {
          "name": "(아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140777&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140778": {
          "name": "(핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140778&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140779": {
          "name": "(아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140779&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140780": {
          "name": "(핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140780&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140781": {
          "name": "(아이스)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140781&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140782": {
          "name": "(핫)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140782&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140783": {
          "name": "(아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140783&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140784": {
          "name": "(핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140784&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140785": {
          "name": "(아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140785&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140786": {
          "name": "(핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140786&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140787": {
          "name": "(아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140787&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140788": {
          "name": "(핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140788&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140789": {
          "name": "(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140789&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140790": {
          "name": "(아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140790&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140791": {
          "name": "(핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140791&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140792": {
          "name": "(아이스)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140792&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140793": {
          "name": "(핫)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140793&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140794": {
          "name": "(아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140794&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140795": {
          "name": "(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140795&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140796": {
          "name": "(핫)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140796&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140797": {
          "name": "(아이스)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140797&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140800": {
          "name": "아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140800&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140801": {
          "name": "레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140801&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140803": {
          "name": "콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140803&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140804": {
          "name": "바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140804&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140805": {
          "name": "헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140805&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140806": {
          "name": "디카페인 (아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140806&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140807": {
          "name": "디카페인 (핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140807&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140808": {
          "name": "디카페인 (아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140808&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140809": {
          "name": "디카페인 (핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140809&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140810": {
          "name": "디카페인 (아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140810&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140811": {
          "name": "디카페인 (핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140811&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140812": {
          "name": "디카페인 (아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140812&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140813": {
          "name": "디카페인 (핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140813&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140814": {
          "name": "디카페인 (아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140814&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140815": {
          "name": "디카페인 (핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140815&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140816": {
          "name": "디카페인 (아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140816&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140817": {
          "name": "디카페인 (핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140817&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140818": {
          "name": "디카페인 (아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140818&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140819": {
          "name": "디카페인 (핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140819&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140820": {
          "name": "디카페인 (아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140820&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140821": {
          "name": "디카페인 (핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140821&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140822": {
          "name": "디카페인 (아이스)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140822&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140823": {
          "name": "디카페인 (핫)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140823&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140824": {
          "name": "디카페인 (아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140824&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140825": {
          "name": "디카페인(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140825&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140826": {
          "name": "디카페인(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140826&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140827": {
          "name": "디카페인 아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140827&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140828": {
          "name": "디카페인 레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140828&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140830": {
          "name": "디카페인 콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140830&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140831": {
          "name": "디카페인 바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140831&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140832": {
          "name": "디카페인 헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140832&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140833": {
          "name": "디카페인 에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140833&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140834": {
          "name": "(아이스)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140834&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140835": {
          "name": "(핫)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140835&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140836": {
          "name": "(아이스)저당 믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140836&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140837": {
          "name": "(핫)저당 믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140837&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140838": {
          "name": "(아이스)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140838&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140839": {
          "name": "(핫)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140839&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140840": {
          "name": "(아이스)저당 카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140840&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140841": {
          "name": "(핫)저당 카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140841&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140842": {
          "name": "(아이스)저당 초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140842&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140843": {
          "name": "(핫)저당 초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140843&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140844": {
          "name": "(아이스)저당 말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140844&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140845": {
          "name": "(핫)저당 말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140845&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140848": {
          "name": "저당 코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140848&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140849": {
          "name": "저당 플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140849&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140850": {
          "name": "저당 딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140850&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140851": {
          "name": "저당 블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140851&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140852": {
          "name": "저당 복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140852&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140853": {
          "name": "저당 망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140853&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140854": {
          "name": "(아이스)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140854&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140855": {
          "name": "(핫)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140855&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140856": {
          "name": "(아이스)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140856&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140857": {
          "name": "(핫)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140857&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140858": {
          "name": "(아이스)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140858&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140859": {
          "name": "(핫)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140859&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140861": {
          "name": "딸기 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140861&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140864": {
          "name": "(아이스)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140864&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140865": {
          "name": "(핫)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140865&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140866": {
          "name": "(아이스)우베퍼플라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140866&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140867": {
          "name": "(핫)우베퍼플라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140867&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140869": {
          "name": "타로버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140869&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140870": {
          "name": "흑설탕버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140870&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140871": {
          "name": "애플과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140871&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140872": {
          "name": "오렌지과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140872&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140874": {
          "name": "크림소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140874&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140875": {
          "name": "메론소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140875&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140876": {
          "name": "복숭아에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140876&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140877": {
          "name": "체리에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140877&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140878": {
          "name": "리치캐모마일스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140878&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140879": {
          "name": "제주청귤스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140879&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140880": {
          "name": "트로피칼스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140880&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140881": {
          "name": "애플망고에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140881&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140882": {
          "name": "자몽에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140882&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140883": {
          "name": "레몬에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140883&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140884": {
          "name": "(아이스)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140884&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140885": {
          "name": "(핫)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140885&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140886": {
          "name": "(아이스)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140886&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140887": {
          "name": "(핫)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140887&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140889": {
          "name": "(핫)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140889&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140890": {
          "name": "율무프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140890&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140891": {
          "name": "(아이스)말차 아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140891&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140892": {
          "name": "(아이스)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140892&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140893": {
          "name": "(핫)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140893&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140894": {
          "name": "말차프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140894&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140895": {
          "name": "초코쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140895&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140896": {
          "name": "밀크쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140896&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140897": {
          "name": "에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140897&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140898": {
          "name": "딸기쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140898&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140899": {
          "name": "딸기초코쿠키스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140899&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140900": {
          "name": "망고스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140900&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140902": {
          "name": "망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140902&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140903": {
          "name": "플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140903&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140904": {
          "name": "딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140904&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140905": {
          "name": "복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140905&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140906": {
          "name": "자두피치스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140906&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140907": {
          "name": "쿠키앤크림프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140907&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140908": {
          "name": "자바칩프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140908&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140909": {
          "name": "코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140909&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14970739-239140910": {
          "name": "솔티드카라멜프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14970739&menuDetail_shopNo=14970739&menuDetail_menuNo=239140910&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "c3d518a475caace5": {
      "storeId": "c3d518a475caace5",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14995911",
      "menus": {
        "baemin-14995911-1050904033": {
          "name": "제육복음(공기밥미포함)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995911&menuDetail_shopNo=14995911&menuDetail_menuNo=1050904033&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14995911-1050904216": {
          "name": "간장돼지불고기볶음(공기밥미포함)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995911&menuDetail_shopNo=14995911&menuDetail_menuNo=1050904216&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14995911-1050904466": {
          "name": "김치찌게2인(공기밥포함)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995911&menuDetail_shopNo=14995911&menuDetail_menuNo=1050904466&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14995911-1050904527": {
          "name": "매운돼지갈비찜(공기밥미포함)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995911&menuDetail_shopNo=14995911&menuDetail_menuNo=1050904527&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14995911-1050904765": {
          "name": "간장돼지갈비찜(공기밥미포함)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995911&menuDetail_shopNo=14995911&menuDetail_menuNo=1050904765&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14995911-1050904787": {
          "name": "간장소갈비찜(공기밥미포함)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14995911&menuDetail_shopNo=14995911&menuDetail_menuNo=1050904787&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "ca4afd2a3043546c": {
      "storeId": "ca4afd2a3043546c",
      "baeminStoreUrl": "https://s.baemin.com/th000o66Z31zF",
      "menus": {
        "baemin-14191975-156442227": {
          "name": "쿼터",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442227&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442226": {
          "name": "파인트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442226&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442229": {
          "name": "하프갤론",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442229&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442339": {
          "name": "소금우유 아이스 모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442339&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442231": {
          "name": "8팩 버라이어티팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442231&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442230": {
          "name": "4팩 버라이어티팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442230&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442232": {
          "name": "버라이어티팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442232&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442233": {
          "name": "핸드팩세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442233&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442273": {
          "name": "소금우유 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442273&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442277": {
          "name": "엄마는 외계인 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442277&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442295": {
          "name": "오레오쿠키앤크림 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442295&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442293": {
          "name": "베리베리 스트로베리 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442293&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442292": {
          "name": "민트 초콜릿 칩 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442292&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442294": {
          "name": "체리 쥬빌레 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442294&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442289": {
          "name": "아몬드봉봉 레디팩",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442289&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-221834173": {
          "name": "Lessly) 블록팩 (엄마는외계인)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=221834173&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-221836731": {
          "name": "Lessly) 블록팩 (아몬드봉봉)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=221836731&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-221841939": {
          "name": "Lessly) 블록팩 (민트초콜릿칩)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=221841939&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-213949132": {
          "name": "NEW 블록팩 (베리베리스트로베리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=213949132&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (베리베리스트로베리)"
        },
        "baemin-14191975-213951690": {
          "name": "NEW 블록팩 (레인보우샤베트)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=213951690&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (레인보우샤베트)"
        },
        "baemin-14191975-182974216": {
          "name": "NEW 블록팩 (초콜릿)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=182974216&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (초콜릿)"
        },
        "baemin-14191975-172741763": {
          "name": "NEW 블록팩 (이상한 나라의 솜사탕)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=172741763&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (이상한 나라의 솜사탕)"
        },
        "baemin-14191975-172745070": {
          "name": "NEW 블록팩 (바람과 함께 사라지다)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=172745070&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (바람과 함께 사라지다)"
        },
        "baemin-14191975-159530059": {
          "name": "NEW 블록팩 (엄마는 외계인)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=159530059&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (엄마는 외계인)"
        },
        "baemin-14191975-159533581": {
          "name": "NEW 블록팩 (민트초코봉봉)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=159533581&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (민트초코봉봉)"
        },
        "baemin-14191975-159537671": {
          "name": "NEW 블록팩 (슈팅스타)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=159537671&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (슈팅스타)"
        },
        "baemin-14191975-159541997": {
          "name": "NEW 블록팩 (뉴욕치즈케이크)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=159541997&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (뉴욕치즈케이크)"
        },
        "baemin-14191975-159543359": {
          "name": "NEW 블록팩 (쿠키앤크림)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=159543359&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (쿠키앤크림)"
        },
        "baemin-14191975-159545313": {
          "name": "NEW 블록팩 (체리쥬빌레)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=159545313&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (체리쥬빌레)"
        },
        "baemin-14191975-159547924": {
          "name": "NEW 블록팩 (아몬드봉봉)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=159547924&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          },
          "displayName": "블록팩 (아몬드봉봉)"
        },
        "baemin-14191975-238890666": {
          "name": "아이스 브라운 쿠키 밀크 샌드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=238890666&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-238892289": {
          "name": "에스프레소 쿠키 크런치 모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=238892289&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-227084637": {
          "name": "두쫀아 모찌 피스타치오",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=227084637&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-206234572": {
          "name": "아이스 마카롱 크림브륄레",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=206234572&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-187768127": {
          "name": "아이스 모찌 아몬드봉봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=187768127&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-176435343": {
          "name": "맥심 스틱바 슈프림골드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=176435343&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-170814826": {
          "name": "아이스 모나카 쫀떡 인절미",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=170814826&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442311": {
          "name": "미니 아이스 스틱바 바닐라 (3개입)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442311&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442331": {
          "name": "초콜릿 무스 아이스 마카롱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442331&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442334": {
          "name": "맥심모카골드마일드 스틱바",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442334&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442344": {
          "name": "크림치즈 아이스 모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442344&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442348": {
          "name": "초코바닐라 아이스모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442348&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442349": {
          "name": "스트로베리 아이스모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442349&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442350": {
          "name": "그린티 아이스모찌",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442350&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442352": {
          "name": "쿠키앤크림 아이스마카롱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442352&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-239538323": {
          "name": "사과 듬뿍 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=239538323&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-230216072": {
          "name": "파이리의 수박 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=230216072&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-223656638": {
          "name": "딸기 연유 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=223656638&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-182990340": {
          "name": "우주 라이크 봉봉 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=182990340&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442399": {
          "name": "엄마는 외계인 블라스트 (Regular)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442399&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442402": {
          "name": "아몬드 봉봉 블라스트 (Regular)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442402&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442403": {
          "name": "[R]카푸치노블라스트 오리지널",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442403&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442404": {
          "name": "[R]카푸치노블라스트 모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442404&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442405": {
          "name": "설향딸기 블라스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442405&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-236070356": {
          "name": "납작복숭아아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=236070356&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-236074452": {
          "name": "디카페인 납작복숭아아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=236074452&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-157701427": {
          "name": "킹 아메리카노 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=157701427&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-157703212": {
          "name": "디카페인 킹 아메리카노 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=157703212&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442359": {
          "name": "(HOT)디카페인 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442359&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442360": {
          "name": "(HOT)디카페인 카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442360&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442362": {
          "name": "(HOT)디카페인 바닐라빈라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442362&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442363": {
          "name": "(HOT)디카페인 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442363&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442365": {
          "name": "(ICED)디카페인 아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442365&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442366": {
          "name": "(ICED)디카페인 카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442366&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442368": {
          "name": "(ICED)디카페인 바닐라빈라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442368&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442369": {
          "name": "(ICED)디카페인 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442369&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442374": {
          "name": "아메리카노 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442374&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442375": {
          "name": "카페라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442375&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442377": {
          "name": "바닐라빈 라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442377&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442378": {
          "name": "아메리카노 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442378&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442379": {
          "name": "카페라떼 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442379&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442381": {
          "name": "바닐라빈라떼 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442381&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442382": {
          "name": "연유라떼 (HOT)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442382&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-156442383": {
          "name": "연유라떼 (ICED)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=156442383&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-223110601": {
          "name": "H)레드향캐모마일티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=223110601&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14191975-221859816": {
          "name": "I)레드향캐모마일티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14191975&menuDetail_shopNo=14191975&menuDetail_menuNo=221859816&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "d270d4307664fc82": {
      "storeId": "d270d4307664fc82",
      "baeminStoreUrl": "https://s.baemin.com/54000MVLuvbJu",
      "menus": {
        "baemin-14907936-229250294": {
          "name": "닭산적꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250294&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250319": {
          "name": "김치우동",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250319&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-239703233": {
          "name": "스테미너 매콤장어꼬치&일본식 계란말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=239703233&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-233114122": {
          "name": "쭈꾸미볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=233114122&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-233116169": {
          "name": "김치말이국수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=233116169&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-233120263": {
          "name": "맥앤치즈골든마운틴",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=233120263&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250329": {
          "name": "모둠오뎅",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250329&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250326": {
          "name": "알탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250326&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250322": {
          "name": "국물떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250322&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250295": {
          "name": "염통꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250295&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250296": {
          "name": "닭껍질꼬치(간장/매운)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250296&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250297": {
          "name": "버터향오징어입꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250297&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250299": {
          "name": "매운닭살꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250299&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250300": {
          "name": "매운닭발꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250300&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250301": {
          "name": "모래집 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250301&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250302": {
          "name": "통날개 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250302&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250303": {
          "name": "아스파라거스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250303&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250304": {
          "name": "팽이버섯말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250304&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250305": {
          "name": "민치꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250305&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250306": {
          "name": "깻잎말이꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250306&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250307": {
          "name": "매운날개꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250307&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250308": {
          "name": "시샤모구이&쥐포구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250308&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250317": {
          "name": "새우볼 튀김 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250317&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250320": {
          "name": "닭발볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250320&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250321": {
          "name": "치즈닭갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250321&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250323": {
          "name": "골뱅이무침&쫄면",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250323&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250324": {
          "name": "돈꼬츠어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250324&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250325": {
          "name": "매콤해물듬뿍어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250325&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250327": {
          "name": "부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250327&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250328": {
          "name": "교자전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250328&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250330": {
          "name": "대창전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250330&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250331": {
          "name": "어묵매운탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250331&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250332": {
          "name": "향라치킨윙튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250332&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250333": {
          "name": "벌집껍데기볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250333&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250334": {
          "name": "통마늘닭똥집(모래집)볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250334&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250336": {
          "name": "사천볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250336&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250337": {
          "name": "야채볶음밥&통소세지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250337&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-230428517": {
          "name": "칼칼바지락 유부많이탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=230428517&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-230430564": {
          "name": "쭈꾸미 볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=230430564&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250351": {
          "name": "야끼교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250351&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250352": {
          "name": "수교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250352&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250353": {
          "name": "닭목살구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250353&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250355": {
          "name": "황도",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250355&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250309": {
          "name": "테바사키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250309&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250311": {
          "name": "버팔로치킨 윙&봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250311&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250312": {
          "name": "크리스피치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250312&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250313": {
          "name": "진미채튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250313&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250314": {
          "name": "모래집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250314&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250315": {
          "name": "오지치즈 프라이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250315&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250316": {
          "name": "튀김꼬치 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250316&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250318": {
          "name": "대왕모둠오징어 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250318&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250338": {
          "name": "팝콘감자&우유튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250338&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250339": {
          "name": "닭발&닭똥집(모래집)튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250339&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250340": {
          "name": "미니피쉬앤칩스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250340&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250342": {
          "name": "치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250342&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250347": {
          "name": "우동사리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250347&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250356": {
          "name": "노가리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250356&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250357": {
          "name": "한치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250357&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250358": {
          "name": "반건오징어",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250358&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250359": {
          "name": "먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250359&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250360": {
          "name": "육포품은먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250360&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250361": {
          "name": "초절임",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250361&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250362": {
          "name": "오복채",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250362&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250363": {
          "name": "어니언크림",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250363&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250364": {
          "name": "마라소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250364&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250365": {
          "name": "치폴레소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250365&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250366": {
          "name": "치킨소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250366&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250367": {
          "name": "케찹",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250367&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250370": {
          "name": "마요네즈+시치미",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250370&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250378": {
          "name": "참이슬 후레쉬",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250378&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250379": {
          "name": "진로",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250379&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14907936-229250380": {
          "name": "처음처럼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14907936&menuDetail_shopNo=14907936&menuDetail_menuNo=229250380&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "df497a62c432ec46": {
      "storeId": "df497a62c432ec46",
      "baeminStoreUrl": "https://s.baemin.com/FC000fd3QX1nZ",
      "menus": {
        "baemin-14710741-200305049": {
          "name": "리아 불고기 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305049&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305119": {
          "name": "치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305119&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305040": {
          "name": "모짜렐라 인 더 버거 베이컨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305040&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305085": {
          "name": "리아 새우",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305085&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-238225708": {
          "name": "리아 불고기 더블 레드 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=238225708&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-222797236": {
          "name": "통다리 크리스피치킨버거세트(그릭랜치)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=222797236&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-222803865": {
          "name": "통다리 크리스피치킨버거세트(파이어핫)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=222803865&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305020": {
          "name": "나폴리 모짜렐라버거 세트 토마토바질",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305020&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305021": {
          "name": "나폴리 모짜렐라버거 세트 발사믹바질",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305021&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305031": {
          "name": "전주비빔라이스버거세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305031&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305032": {
          "name": "리아 새우 베이컨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305032&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305034": {
          "name": "리아 불고기 베이컨 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305034&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305035": {
          "name": "더블 클래식치즈버거 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305035&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-221074768": {
          "name": "더블 치킨버거 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=221074768&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305037": {
          "name": "더블 데리버거 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305037&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305038": {
          "name": "더블 한우불고기버거 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305038&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305039": {
          "name": "한우불고기버거 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305039&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305041": {
          "name": "리아 불고기 더블(빅불) 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305041&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305043": {
          "name": "더블엑스투버거 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305043&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305044": {
          "name": "핫크리스피치킨버거 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305044&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305045": {
          "name": "리아 사각새우 더블 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305045&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305048": {
          "name": "클래식치즈버거 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305048&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305050": {
          "name": "리아 새우 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305050&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-221072721": {
          "name": "치킨버거 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=221072721&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305054": {
          "name": "데리버거 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305054&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-238229290": {
          "name": "리아 불고기 더블 레드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=238229290&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-222789558": {
          "name": "통다리 크리스피치킨버거(그릭랜치)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=222789558&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-222791605": {
          "name": "통다리 크리스피치킨버거(파이어핫)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=222791605&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305055": {
          "name": "나폴리 모짜렐라버거 토마토바질",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305055&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305056": {
          "name": "나폴리 모짜렐라버거 발사믹바질",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305056&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305066": {
          "name": "전주비빔라이스버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305066&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305067": {
          "name": "리아 새우 베이컨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305067&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305069": {
          "name": "리아 불고기 베이컨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305069&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305070": {
          "name": "더블 클래식치즈버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305070&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-221064539": {
          "name": "더블 치킨버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=221064539&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305072": {
          "name": "더블 데리버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305072&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305073": {
          "name": "더블 한우불고기버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305073&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305074": {
          "name": "한우불고기버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305074&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305075": {
          "name": "모짜렐라 인 더 버거 베이컨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305075&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305076": {
          "name": "리아 불고기 더블(빅불)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305076&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305078": {
          "name": "더블엑스투버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305078&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305079": {
          "name": "핫크리스피치킨버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305079&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305080": {
          "name": "리아 사각새우 더블",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305080&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305083": {
          "name": "클래식치즈버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305083&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-221062492": {
          "name": "치킨버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=221062492&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305089": {
          "name": "데리버거",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305089&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-232322125": {
          "name": "후라이드 순살치킨 N (L)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=232322125&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200891046": {
          "name": "치킨다리 하프팩(코울슬로)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200891046&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305102": {
          "name": "치킨다리 하프팩(포테이토)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305102&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-232324172": {
          "name": "후라이드 순살치킨 N (R)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=232324172&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305104": {
          "name": "화이어윙 4조각",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305104&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305105": {
          "name": "치킨휠레 4조각",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305105&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305106": {
          "name": "화이어윙 2조각",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305106&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305107": {
          "name": "치킨휠레 2조각",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305107&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305109": {
          "name": "치킨다리 1조각",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305109&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305112": {
          "name": "지파이 고소한맛(S)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305112&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305114": {
          "name": "양념너겟",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305114&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305116": {
          "name": "통오징어링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305116&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305123": {
          "name": "롱치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305123&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200879847": {
          "name": "코울슬로",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200879847&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305125": {
          "name": "포테이토 (R)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305125&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-231181480": {
          "name": "말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=231181480&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305126": {
          "name": "캐모마일 티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305126&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305128": {
          "name": "콜라 PET",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305128&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305129": {
          "name": "사이다 PET",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305129&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305130": {
          "name": "레몬에이드(L)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305130&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305131": {
          "name": "레몬에이드(R)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305131&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305132": {
          "name": "아이스티(L)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305132&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305133": {
          "name": "아이스티(R)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305133&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305134": {
          "name": "오렌지주스 PET",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305134&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305136": {
          "name": "아이스카페라떼(살균우유)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305136&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305139": {
          "name": "아이스아메리카노(L)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305139&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305140": {
          "name": "아이스아메리카노(R)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305140&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305141": {
          "name": "아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305141&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305142": {
          "name": "펩시콜라 (L)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305142&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305143": {
          "name": "칠성사이다 (L)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305143&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305144": {
          "name": "제로슈거콜라(L)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305144&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305145": {
          "name": "펩시콜라 (R)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305145&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305146": {
          "name": "칠성사이다 (R)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305146&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305147": {
          "name": "제로슈거콜라(R)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305147&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305151": {
          "name": "토네이도더블초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305151&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305152": {
          "name": "토네이도초코쿠키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305152&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14710741-200305153": {
          "name": "토네이도스트로베리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14710741&menuDetail_shopNo=14710741&menuDetail_menuNo=200305153&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "e6e724af7cc5b626": {
      "storeId": "e6e724af7cc5b626",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14617413",
      "menus": {
        "baemin-14617413-189969751": {
          "name": "은행꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969751&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969758": {
          "name": "김치우동",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969758&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-239702599": {
          "name": "스테미너 매콤장어꼬치&일본식 계란말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=239702599&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-233113250": {
          "name": "쭈꾸미볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=233113250&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-233115297": {
          "name": "김치말이국수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=233115297&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-233119391": {
          "name": "맥앤치즈골든마운틴",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=233119391&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227586203": {
          "name": "모둠오뎅",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227586203&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227583131": {
          "name": "알탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227583131&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969764": {
          "name": "국물떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969764&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969748": {
          "name": "염통꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969748&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969749": {
          "name": "닭껍질꼬치(간장/매운)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969749&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969750": {
          "name": "버터향오징어입꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969750&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969752": {
          "name": "매운닭살꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969752&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969753": {
          "name": "매운닭발꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969753&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227567355": {
          "name": "모래집 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227567355&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227568379": {
          "name": "통날개 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227568379&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227569403": {
          "name": "아스파라거스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227569403&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227570427": {
          "name": "팽이버섯말이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227570427&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227571451": {
          "name": "민치꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227571451&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227572475": {
          "name": "깻잎말이꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227572475&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227573499": {
          "name": "매운날개꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227573499&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227574523": {
          "name": "시샤모구이&쥐포구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227574523&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227579643": {
          "name": "새우볼 튀김 꼬치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227579643&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969761": {
          "name": "닭발볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969761&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969762": {
          "name": "치즈닭갈비",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969762&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969763": {
          "name": "골뱅이무침&쫄면",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969763&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969759": {
          "name": "돈꼬츠어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969759&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969760": {
          "name": "매콤해물듬뿍어묵탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969760&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227584155": {
          "name": "부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227584155&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227585179": {
          "name": "교자전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227585179&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227587227": {
          "name": "대창전골",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227587227&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227588251": {
          "name": "어묵매운탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227588251&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227589275": {
          "name": "향라치킨윙튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227589275&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227590299": {
          "name": "벌집껍데기볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227590299&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227591323": {
          "name": "통마늘닭똥집(모래집)볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227591323&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227593371": {
          "name": "사천볶음밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227593371&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227594395": {
          "name": "야채볶음밥&통소세지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227594395&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-230427644": {
          "name": "칼칼바지락 유부많이탕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=230427644&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-230429691": {
          "name": "쭈꾸미 볶음",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=230429691&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227596443": {
          "name": "야끼교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227596443&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227597467": {
          "name": "수교자",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227597467&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227598692": {
          "name": "닭목살구이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227598692&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227600740": {
          "name": "황도",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227600740&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226493167": {
          "name": "테바사키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226493167&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969766": {
          "name": "치킨가라아게",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969766&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969767": {
          "name": "버팔로치킨 윙&봉",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969767&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-189969768": {
          "name": "크리스피치킨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=189969768&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227575547": {
          "name": "진미채튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227575547&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227576571": {
          "name": "모래집 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227576571&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227577595": {
          "name": "오지치즈 프라이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227577595&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227578619": {
          "name": "튀김꼬치 세트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227578619&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227580667": {
          "name": "대왕모둠오징어 튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227580667&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226494750": {
          "name": "팝콘감자&우유튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226494750&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226495774": {
          "name": "닭발&닭똥집(모래집)튀김",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226495774&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226496798": {
          "name": "미니피쉬앤칩스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226496798&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226497823": {
          "name": "튀김고명세트(김말이,야채튀김,오징어튀김,어묵)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226497823&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226498995": {
          "name": "치즈스틱",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226498995&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226500019": {
          "name": "푸실리샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226500019&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226501043": {
          "name": "마카로니샐러드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226501043&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226502067": {
          "name": "맥앤치즈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226502067&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226503117": {
          "name": "콘치즈마요",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226503117&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226504141": {
          "name": "우동사리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226504141&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226505165": {
          "name": "셀프주먹밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226505165&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-226506189": {
          "name": "치즈계란찜",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=226506189&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227601764": {
          "name": "노가리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227601764&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227602788": {
          "name": "한치",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227602788&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227603812": {
          "name": "반건오징어",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227603812&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227604836": {
          "name": "먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227604836&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-227605860": {
          "name": "육포품은먹태",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=227605860&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-228416775": {
          "name": "초절임",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=228416775&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-228417926": {
          "name": "오복채",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=228417926&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-228423681": {
          "name": "어니언크림",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=228423681&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-228419077": {
          "name": "마라소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=228419077&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-228420228": {
          "name": "치폴레소스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=228420228&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14617413-228427353": {
          "name": "마요네즈+시치미",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14617413&menuDetail_shopNo=14617413&menuDetail_menuNo=228427353&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "eac12e1593ae7a1c": {
      "storeId": "eac12e1593ae7a1c",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=14972522",
      "menus": {
        "baemin-14972522-1049664985": {
          "name": "[1인] 시카고부대찌개+공기밥1(조리)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664985&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049664987": {
          "name": "[베스트셀러] 시카고 부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664987&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665004": {
          "name": "[소세지만땅스페셜] 35센치롱소세지부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665004&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049664991": {
          "name": "깡통햄 부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664991&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665521": {
          "name": "[베스트셀러] 시카고 부대찌개 비조리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665521&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665522": {
          "name": "[소세지만땅스페셜] 35센치롱소세지부대찌개 비조리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665522&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665523": {
          "name": "[쫄깃쫄깃] 바스햄따블 부대찌개 비조리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665523&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665524": {
          "name": "깡통햄 부대찌개 비조리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665524&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049664992": {
          "name": "볼로냐원형소시지따블 부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664992&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665525": {
          "name": "볼로냐원형소시지따블 부대찌개 비조리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665525&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665003": {
          "name": "베이컨부대찌개",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665003&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665526": {
          "name": "베이컨부대찌개 비조리",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665526&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665009": {
          "name": "공기밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665009&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665008": {
          "name": "빠다김가루밥",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665008&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665000": {
          "name": "육수한팩추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665000&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049664986": {
          "name": "35센치롱소세지추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664986&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665011": {
          "name": "카보트소시지추가(어슷후랑크소시지)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665011&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049665010": {
          "name": "10센치볼로냐원형햄추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049665010&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049664994": {
          "name": "바스(춉트)햄사리추가(육질가득/쫀득)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664994&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049664993": {
          "name": "깡통햄추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664993&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049664988": {
          "name": "베이컨",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664988&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049664996": {
          "name": "체다치즈추가(사각슬라이스치즈)",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664996&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049664995": {
          "name": "떡국떡추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664995&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-14972522-1049664999": {
          "name": "넙적당면추가",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=14972522&menuDetail_shopNo=14972522&menuDetail_menuNo=1049664999&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "ec396fb2fb34ac91": {
      "storeId": "ec396fb2fb34ac91",
      "baeminStoreUrl": "https://www.baemin.com/shopDetail?shopDetail_shopNo=13815396",
      "menus": {
        "baemin-13815396-203885297": {
          "name": "(아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=203885297&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-182554855": {
          "name": "아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=182554855&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205663189": {
          "name": "디카페인 (아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205663189&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117643656": {
          "name": "(아이스)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117643656&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-242035885": {
          "name": "번트 흑임자 슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=242035885&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-242037933": {
          "name": "핫 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=242037933&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-242039981": {
          "name": "아이스 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=242039981&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-242042029": {
          "name": "핫 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=242042029&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-242044077": {
          "name": "아이스 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=242044077&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-240691445": {
          "name": "(핫)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=240691445&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-240693493": {
          "name": "(아이스)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=240693493&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-240695541": {
          "name": "(핫)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=240695541&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-240697589": {
          "name": "(아이스)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=240697589&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-240699637": {
          "name": "(핫)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=240699637&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-240701685": {
          "name": "(아이스)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=240701685&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-240703733": {
          "name": "(핫)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=240703733&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-240705781": {
          "name": "(아이스)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=240705781&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-240129645": {
          "name": "아그작딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=240129645&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-238119923": {
          "name": "화이트치즈팝콘",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=238119923&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-233152303": {
          "name": "로제떡볶이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=233152303&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-228950724": {
          "name": "스윗수박파인스무디미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=228950724&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-228953794": {
          "name": "스윗수박파인스무디라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=228953794&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-228956864": {
          "name": "스윗망고주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=228956864&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117636966": {
          "name": "(핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117636966&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117640975": {
          "name": "(아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117640975&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117639620": {
          "name": "(핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117639620&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231844036": {
          "name": "(아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231844036&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231847133": {
          "name": "(핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231847133&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-127999316": {
          "name": "(아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=127999316&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-128007379": {
          "name": "(핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=128007379&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117642336": {
          "name": "(핫)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117642336&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117646368": {
          "name": "(아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117646368&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117645046": {
          "name": "(핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117645046&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117649046": {
          "name": "(아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117649046&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117647679": {
          "name": "(핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117647679&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-180293179": {
          "name": "(아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=180293179&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-180301082": {
          "name": "(핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=180301082&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117670058": {
          "name": "(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117670058&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117652050": {
          "name": "(아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117652050&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117650374": {
          "name": "(핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117650374&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117654859": {
          "name": "(아이스)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117654859&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117653484": {
          "name": "(핫)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117653484&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117657660": {
          "name": "(아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117657660&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117656312": {
          "name": "(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117656312&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-217588778": {
          "name": "(핫)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=217588778&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-217592010": {
          "name": "(아이스)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=217592010&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-230637654": {
          "name": "레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=230637654&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117672795": {
          "name": "콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117672795&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117674283": {
          "name": "바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117674283&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117675599": {
          "name": "헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117675599&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205666236": {
          "name": "디카페인 (핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205666236&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205668867": {
          "name": "디카페인 (아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205668867&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205671498": {
          "name": "디카페인 (핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205671498&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205674240": {
          "name": "디카페인 (아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205674240&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205676871": {
          "name": "디카페인 (핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205676871&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205679502": {
          "name": "디카페인 (아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205679502&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205682133": {
          "name": "디카페인 (핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205682133&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205684764": {
          "name": "디카페인 (아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205684764&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205687395": {
          "name": "디카페인 (핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205687395&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205690026": {
          "name": "디카페인 (아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205690026&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205692828": {
          "name": "디카페인 (핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205692828&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205695459": {
          "name": "디카페인 (아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205695459&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205698090": {
          "name": "디카페인 (핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205698090&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231852767": {
          "name": "디카페인 (아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231852767&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231858395": {
          "name": "디카페인 (핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231858395&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205700721": {
          "name": "디카페인 (아이스)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205700721&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205703352": {
          "name": "디카페인 (핫)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205703352&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205705988": {
          "name": "디카페인 (아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205705988&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205708619": {
          "name": "디카페인(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205708619&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205713881": {
          "name": "디카페인(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205713881&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205738215": {
          "name": "디카페인 아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205738215&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-230641101": {
          "name": "디카페인 레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=230641101&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205743477": {
          "name": "디카페인 콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205743477&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205746108": {
          "name": "디카페인 바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205746108&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-205748739": {
          "name": "디카페인 헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=205748739&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-208150210": {
          "name": "디카페인 에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=208150210&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-182575256": {
          "name": "(아이스)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=182575256&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-182584699": {
          "name": "(핫)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=182584699&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-182579724": {
          "name": "(아이스)저당 믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=182579724&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-182597043": {
          "name": "(핫)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=182597043&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-182624299": {
          "name": "(핫)저당 초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=182624299&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117686404": {
          "name": "(아이스)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117686404&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117685249": {
          "name": "(핫)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117685249&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117689570": {
          "name": "(아이스)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117689570&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117688215": {
          "name": "(핫)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117688215&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-180305267": {
          "name": "(아이스)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=180305267&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-180307783": {
          "name": "(핫)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=180307783&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117679817": {
          "name": "딸기라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117679817&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-196105743": {
          "name": "딸기 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=196105743&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231870708": {
          "name": "(아이스)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231870708&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231873792": {
          "name": "(핫)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231873792&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-222373885": {
          "name": "(아이스)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=222373885&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-222376971": {
          "name": "(핫)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=222376971&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231876884": {
          "name": "(아이스)우베퍼플라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231876884&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231879954": {
          "name": "(핫)우베퍼플라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231879954&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117733158": {
          "name": "타로버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117733158&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117731566": {
          "name": "흑설탕버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117731566&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117717731": {
          "name": "애플과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117717731&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117719146": {
          "name": "오렌지과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117719146&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117729913": {
          "name": "체리콕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117729913&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117727186": {
          "name": "크림소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117727186&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117728537": {
          "name": "메론소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117728537&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231883447": {
          "name": "복숭아에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231883447&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231886517": {
          "name": "체리에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231886517&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-215569610": {
          "name": "(아이스)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=215569610&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-215572687": {
          "name": "(핫)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=215572687&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-215575757": {
          "name": "(아이스)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=215575757&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-215578827": {
          "name": "(핫)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=215578827&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-208153280": {
          "name": "(아이스)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=208153280&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-208156350": {
          "name": "(핫)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=208156350&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-208159420": {
          "name": "율무프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=208159420&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-176598044": {
          "name": "(아이스)말차 아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=176598044&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-180316415": {
          "name": "(아이스)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=180316415&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-180318931": {
          "name": "(핫)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=180318931&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-180338493": {
          "name": "말차프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=180338493&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117700992": {
          "name": "초코쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117700992&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117699616": {
          "name": "밀크쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117699616&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117696719": {
          "name": "에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117696719&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231899992": {
          "name": "딸기쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231899992&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-224509940": {
          "name": "딸기초코쿠키스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=224509940&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231903062": {
          "name": "망고스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231903062&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117705115": {
          "name": "블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117705115&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-180324434": {
          "name": "망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=180324434&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117702360": {
          "name": "플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117702360&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117703725": {
          "name": "딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117703725&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231906232": {
          "name": "복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231906232&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-180332588": {
          "name": "자두피치스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=180332588&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117706512": {
          "name": "쿠키앤크림프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117706512&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-117710815": {
          "name": "자바칩프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=117710815&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-180321685": {
          "name": "코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=180321685&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231909302": {
          "name": "솔티드카라멜프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231909302&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-237093640": {
          "name": "제로 복숭아 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=237093640&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-237096710": {
          "name": "제로 매실 아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=237096710&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-144859991": {
          "name": "(아이스)트리플민트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=144859991&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-144861754": {
          "name": "(핫)트리플민트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=144861754&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-144863690": {
          "name": "(아이스)애플히비스커스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=144863690&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-144864732": {
          "name": "(핫)애플히비스커스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=144864732&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231912374": {
          "name": "(아이스)녹차",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231912374&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231915445": {
          "name": "(핫)녹차",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231915445&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231918523": {
          "name": "(아이스)얼그레이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231918523&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13815396-231921594": {
          "name": "(핫)얼그레이",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13815396&menuDetail_shopNo=13815396&menuDetail_menuNo=231921594&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        }
      }
    },
    "f34fb9065ff94024": {
      "storeId": "f34fb9065ff94024",
      "baeminStoreUrl": "https://s.baemin.com/Le000qcfQNvK3",
      "menus": {
        "baemin-13959981-203886249": {
          "name": "(아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=203886249&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858113": {
          "name": "(아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858113&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205663829": {
          "name": "디카페인 (아이스)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205663829&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182555118": {
          "name": "아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182555118&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858175": {
          "name": "복숭아아이스티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858175&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-242036159": {
          "name": "번트 흑임자 슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=242036159&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-242038207": {
          "name": "핫 번트 흑임자 크리미 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=242038207&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-242042303": {
          "name": "핫 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=242042303&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-242044351": {
          "name": "아이스 미드나잇 퍼플 뱅쇼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=242044351&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-240691720": {
          "name": "(핫)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=240691720&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-240693768": {
          "name": "(아이스)하동매실티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=240693768&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-240695816": {
          "name": "(핫)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=240695816&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-240697864": {
          "name": "(아이스)보성호지차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=240697864&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-240699912": {
          "name": "(핫)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=240699912&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-240701960": {
          "name": "(아이스)공주밤라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=240701960&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-240704008": {
          "name": "(핫)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=240704008&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-240706056": {
          "name": "(아이스)영암고구마라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=240706056&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-240129920": {
          "name": "아그작딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=240129920&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-238107173": {
          "name": "알찬 포도 에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=238107173&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-238109220": {
          "name": "알찬 포도 요거트 스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=238109220&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-238111267": {
          "name": "(핫)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=238111267&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-238114064": {
          "name": "(아이스)알찬 옥수수팝 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=238114064&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-238116111": {
          "name": "알찬 옥수수 치즈팝콘 쉐이키",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=238116111&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-238118158": {
          "name": "옥수수 모찌 크림샌드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=238118158&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-238120205": {
          "name": "화이트치즈팝콘",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=238120205&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-237046681": {
          "name": "별미 냉초계국수",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=237046681&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-234500125": {
          "name": "우베크림슈",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=234500125&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-232200535": {
          "name": "체리레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=232200535&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-232203607": {
          "name": "청포도레드불부스트",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=232203607&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-232206678": {
          "name": "레인보우레드불스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=232206678&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-228951319": {
          "name": "스윗수박파인스무디미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=228951319&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-228954389": {
          "name": "스윗수박파인스무디라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=228954389&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-228957459": {
          "name": "스윗망고주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=228957459&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-228960529": {
          "name": "스윗망고요거라떼미디엄",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=228960529&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-228963599": {
          "name": "스윗망고요거라떼라지",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=228963599&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858108": {
          "name": "(핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858108&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231844629": {
          "name": "(아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231844629&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231847726": {
          "name": "(핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231847726&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-127999665": {
          "name": "(아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=127999665&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-128007666": {
          "name": "(핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=128007666&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858111": {
          "name": "(아이스)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858111&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858110": {
          "name": "(핫)믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858110&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858112": {
          "name": "(핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858112&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858115": {
          "name": "(아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858115&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858114": {
          "name": "(핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858114&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180293445": {
          "name": "(아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180293445&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180301860": {
          "name": "(핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180301860&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858130": {
          "name": "(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858130&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858117": {
          "name": "(아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858117&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858116": {
          "name": "(핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858116&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858119": {
          "name": "(아이스)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858119&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858118": {
          "name": "(핫)카라멜마끼야또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858118&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858121": {
          "name": "(아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858121&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858120": {
          "name": "(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858120&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-217589376": {
          "name": "(핫)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=217589376&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-217592608": {
          "name": "(아이스)토피넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=217592608&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-230638247": {
          "name": "레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=230638247&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858133": {
          "name": "콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858133&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858135": {
          "name": "바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858135&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858137": {
          "name": "헤이즐넛크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858137&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205666876": {
          "name": "디카페인 (핫)아메리카노",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205666876&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205669507": {
          "name": "디카페인 (아이스)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205669507&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205672249": {
          "name": "디카페인 (핫)카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205672249&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205674880": {
          "name": "디카페인 (아이스)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205674880&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205677511": {
          "name": "디카페인 (핫)오트카페라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205677511&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205680142": {
          "name": "디카페인 (아이스)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205680142&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205682773": {
          "name": "디카페인 (핫)바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205682773&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205685404": {
          "name": "디카페인 (아이스)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205685404&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205688035": {
          "name": "디카페인 (핫)헤이즐넛딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205688035&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205690666": {
          "name": "디카페인 (아이스)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205690666&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205693468": {
          "name": "디카페인 (핫)코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205693468&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205696099": {
          "name": "디카페인 (아이스)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205696099&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205698730": {
          "name": "디카페인 (핫)연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205698730&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231853360": {
          "name": "디카페인 (아이스)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231853360&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231858988": {
          "name": "디카페인 (핫)시그니처딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231858988&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205701361": {
          "name": "디카페인 (아이스)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205701361&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205703992": {
          "name": "디카페인 (핫)카라멜마끼아또",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205703992&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205706628": {
          "name": "디카페인 (아이스)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205706628&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205709259": {
          "name": "디카페인(핫)카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205709259&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205714521": {
          "name": "디카페인(아이스)아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205714521&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205738855": {
          "name": "디카페인 아샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205738855&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-230641694": {
          "name": "디카페인 레샷추",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=230641694&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205744117": {
          "name": "디카페인 콜드브루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205744117&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-205746748": {
          "name": "디카페인 바닐라크림콜드브루",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=205746748&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-208150859": {
          "name": "디카페인 에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=208150859&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182584962": {
          "name": "(핫)저당 바닐라딥라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182584962&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182579987": {
          "name": "(아이스)저당 믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182579987&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182588898": {
          "name": "(핫)저당 믹스커피",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182588898&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182593576": {
          "name": "(아이스)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182593576&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182597306": {
          "name": "(핫)저당 코코넛라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182597306&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182602332": {
          "name": "(아이스)저당 카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182602332&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182606445": {
          "name": "(핫)저당 카페모카",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182606445&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182621989": {
          "name": "(아이스)저당 초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182621989&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182624562": {
          "name": "(핫)저당 초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182624562&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182627135": {
          "name": "(아이스)저당 말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182627135&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182633176": {
          "name": "(핫)저당 말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182633176&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231862062": {
          "name": "(아이스)저당 미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231862062&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182645252": {
          "name": "저당 딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182645252&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182648092": {
          "name": "저당 블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182648092&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231868219": {
          "name": "저당 복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231868219&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-182650665": {
          "name": "저당 망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=182650665&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858146": {
          "name": "(아이스)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858146&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858145": {
          "name": "(핫)로얄밀크티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858145&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858148": {
          "name": "(아이스)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858148&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858147": {
          "name": "(핫)초코라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858147&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180305533": {
          "name": "(아이스)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180305533&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180308049": {
          "name": "(핫)멜팅초코",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180308049&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858141": {
          "name": "딸기라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858141&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-196106005": {
          "name": "딸기 연유라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=196106005&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231871301": {
          "name": "(아이스)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231871301&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231874385": {
          "name": "(핫)미숫가루라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231874385&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-222374482": {
          "name": "(아이스)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=222374482&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-222377568": {
          "name": "(핫)더쌍화라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=222377568&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231877477": {
          "name": "(아이스)우베퍼플라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231877477&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231880547": {
          "name": "(핫)우베퍼플라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231880547&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858169": {
          "name": "타로버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858169&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858168": {
          "name": "흑설탕버블티",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858168&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858192": {
          "name": "애플과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858192&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858193": {
          "name": "오렌지과채주스",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858193&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858201": {
          "name": "체리콕",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858201&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858199": {
          "name": "크림소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858199&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858200": {
          "name": "메론소다",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858200&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231884040": {
          "name": "복숭아에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231884040&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231887110": {
          "name": "체리에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231887110&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231891204": {
          "name": "리치캐모마일스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231891204&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231894281": {
          "name": "제주청귤스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231894281&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231897359": {
          "name": "트로피칼스파클링",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231897359&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858195": {
          "name": "애플망고에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858195&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858196": {
          "name": "자몽에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858196&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180343791": {
          "name": "레몬에이드",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180343791&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-215570208": {
          "name": "(아이스)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=215570208&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-215573285": {
          "name": "(핫)이천쌀 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=215573285&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-215576355": {
          "name": "(아이스)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=215576355&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-215579425": {
          "name": "(핫)이천쌀 흑임자폼 라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=215579425&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-208153929": {
          "name": "(아이스)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=208153929&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-208156999": {
          "name": "(핫)율무오트라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=208156999&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-208160069": {
          "name": "율무프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=208160069&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-176598310": {
          "name": "(아이스)말차 아인슈페너",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=176598310&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180316681": {
          "name": "(아이스)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180316681&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180319197": {
          "name": "(핫)말차라떼",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180319197&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180338759": {
          "name": "말차프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180338759&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858156": {
          "name": "초코쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858156&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858155": {
          "name": "밀크쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858155&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858153": {
          "name": "에스프레소쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858153&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231900585": {
          "name": "딸기쉐이크",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231900585&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-224510536": {
          "name": "딸기초코쿠키스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=224510536&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231903655": {
          "name": "망고스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231903655&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858159": {
          "name": "블루베리요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858159&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180324700": {
          "name": "망고요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180324700&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858157": {
          "name": "플레인요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858157&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858158": {
          "name": "딸기요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858158&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231906825": {
          "name": "복숭아요거트스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231906825&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180332854": {
          "name": "자두피치스무디",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180332854&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858160": {
          "name": "쿠키앤크림프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858160&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-123858163": {
          "name": "자바칩프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=123858163&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-180321951": {
          "name": "코코넛커피프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=180321951&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
          }
        },
        "baemin-13959981-231909895": {
          "name": "솔티드카라멜프라페",
          "links": {
            "baemin": "https://www.baemin.com/shopDetail/menuDetail?shopDetail_shopNo=13959981&menuDetail_shopNo=13959981&menuDetail_menuNo=231909895&bm_rfr=SHARE&shopDetail_campaignId=-1&menuDetail_campaignId=-1"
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

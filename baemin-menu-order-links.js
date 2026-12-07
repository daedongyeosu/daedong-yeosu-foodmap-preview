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

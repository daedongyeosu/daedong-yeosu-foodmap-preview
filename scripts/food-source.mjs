// Keep the publisher of a page separate from the business it describes.
// Search Console flags relative breadcrumb IDs. Resolve against the canonical page URL.
export function foodPage(url,title,description,trail){
  return {'@type':'WebPage','@id':url+'#page',url,name:title,description,inLanguage:'ko-KR',
    isPartOf:{'@type':'WebSite','@id':'/#website',url:'/',name:'여수맛지도'},
    publisher:{'@type':'Organization','@id':'/#organization',name:'여수맛지도',url:'/'},
    breadcrumb:{'@type':'BreadcrumbList',itemListElement:[['여수맛지도','/'],...trail,[title,url]]
      .map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item:new URL(item,url).href}))}};
}

export function datedMinima(store){
  return Object.entries(store.orderFacts||{}).filter(([,f])=>Number.isSafeInteger(f.minimum)&&f.minimum>0&&f.checked)
    .map(([app,f])=>app+' '+f.minimum.toLocaleString('ko-KR')+'원 ('+f.checked+' 확인)');
}

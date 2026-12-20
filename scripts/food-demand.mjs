import snapshot from './food-demand.json' with {type:'json'};

// Private reports are compiled into catalog labels and intent keys, never raw queries.
export function demandIndex(records=snapshot,now=Date.now()){
  const weights=new Map();
  for(const r of records){
    const age=now-Date.parse(r.date+'T00:00:00+09:00');
    if(!['naver','google','daum'].includes(r.source)||!['volume','exposure','trend'].includes(r.metric)||
       !(age>=0&&age<(r.metric==='volume'?75:35)*86400000)||!Array.isArray(r.top))continue;
    for(const [i,tuple] of r.top.entries()){
      if(!Array.isArray(tuple)||tuple.length!==3||!tuple.every(x=>typeof x==='string'))continue;
      const [place,food,intent]=tuple;
      if(!['food','apps','solo','price','delivery'].includes(intent))continue;
      if(!food&&!place&&!['apps','delivery'].includes(intent))continue;
      const id=JSON.stringify(tuple);
      // Reciprocal ranks avoid adding impressions to search volume.
      const rank=Number.isInteger(r.ranks?.[i])&&r.ranks[i]>0?r.ranks[i]:i+1;
      weights.set(id,(weights.get(id)||0)+(r.basis==='page'?0.15:1)/rank);
    }
  }
  const weight=(place,food,key)=>weights.get(JSON.stringify([place,food,key]))||0;
  function score(place,food,key){
    return (place?weight(place,food,key)*2:0)+weight('',food,key);
  }
  function priorities(place,food){
    const rank=k=>score(place,food,k)+(food?score(place,'',k):0);
    return {apps:rank('apps'),solo:rank('solo'),delivery:rank('delivery'),price:rank('price')};
  }
  function picks(place,entries){
    return entries.map(item=>{
      const food=item.kind||item.name;
      const value=['food','price','apps','solo','delivery'].reduce((v,k)=>v+score(place,food,k),0);
      return {item,value};
    }).filter(x=>x.value>0).sort((a,b)=>b.value-a.value).slice(0,6).map(x=>x.item);
  }
  return {priorities,picks};
}

export function viaduct(seed){
  if(cache?.seed===seed)return cache
  const acts=[],nodes=[],links=[]
  for(let act=0;act<6;act++){
    const stops=[]
    for(let st=1;st<=10;st++){
      const m=act*10+st,cr=st===10,lns=cr||m===1?[1]:[0,1,2]
      const fk=lns.map(ln=>({id:m+'-'+ln,lane:ln,mile:m,act,crowned:cr,terminus:m===60,kind:kindAt(seed,m,ln)}))
      const stop={mile:m,forks:fk,crowned:cr},prev=nodes.at(-1)
      if(prev)for(const f of prev.forks)for(const t of fk)links.push({from:f,to:t})
      nodes.push(stop);stops.push(stop)
    }
    acts.push({act,stops,boss:stops.at(-1)})
  }
  return cache={seed,acts,nodes,links}
}
export function station(s,m,ln=1){
  const nd=viaduct(s.seed).nodes[m-1]
  if(!nd)return 'END'
  return (nd.forks.find(f=>f.lane===ln)||nd.forks[0]).kind
}
function kindAt(seed,m,ln){
  if(m%10===0)return 'BOSS'
  if(m===1)return 'BATTLE'
  if(ln!==1){
    if(m%3===1||m===2)return ln===0?'DEPOT':'FORGE'
    const sw=(Math.floor(m/3)+seed)%2,sd=ln===2?1-sw:sw
    return m%3===0?['BATTLE','ELITE'][sd]:['SHRINE','EVENT'][sd]
  }
  return mid[((m*7+ln*2+seed+Math.floor(m/6))%6+6)%6]
}
const mid=['BATTLE','ELITE','SHRINE','EVENT','BATTLE','BATTLE']
let cache

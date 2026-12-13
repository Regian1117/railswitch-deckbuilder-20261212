export function viaduct(seed){
  if(cache?.seed===seed)return cache
  const acts=[]
  const nodes=[]
  const links=[]
  for(let act=0;act<6;act++){
    const stops=[]
    for(let step=1;step<=10;step++){
      const mile=act*10+step
      const crowned=step===10
      const lanes=crowned||mile===1?[1]:[0,1,2]
      const forks=lanes.map(lane=>({
        id:mile+'-'+lane,
        lane,mile,act,crowned,
        terminus:mile===60,
        kind:kindAt(seed,mile,lane)
      }))
      const stop={mile,forks,crowned}
      const previous=nodes.at(-1)
      if(previous){
        for(const from of previous.forks){
          for(const to of forks){
            links.push({from,to})
          }
        }
      }
      nodes.push(stop)
      stops.push(stop)
    }
    acts.push({act,stops,boss:stops.at(-1)})
  }
  cache={seed,acts,nodes,links}
  return cache
}

export function station(s,mile,lane=1){
  const node=viaduct(s.seed).nodes[mile-1]
  if(!node)return 'END'
  const branch=node.forks.find(f=>f.lane===lane)
  return (branch||node.forks[0]).kind
}

function kindAt(seed,m,lane){
  if(m%10===0)return 'BOSS'
  if(m===1)return 'BATTLE'
  if(lane!==1){
    if(m%3===1||m===2)return lane===0?'DEPOT':'FORGE'
    const swap=(Math.floor(m/3)+seed)%2
    const side=lane===2?1-swap:swap
    return m%3===0?['BATTLE','ELITE'][side]:['SHRINE','EVENT'][side]
  }
  const index=(m*7+lane*2+seed+Math.floor(m/6))%6
  return middle[(index+6)%6]
}

const middle=['BATTLE','ELITE','SHRINE','EVENT','BATTLE','BATTLE']
let cache

export function elitePair(act,roll){
  const routes=pairs[act-1]
  if(!routes)throw new RangeError('Invalid elite region')
  const [leader,escort]=routes[roll(routes.length)],start=(act-1)*8
  return [start+leader,start+escort]
}
const pairs=[
  [[5,1],[0,4],[3,2],[6,7]],
  [[3,0],[1,5],[6,2],[4,7],[5,3]],
  [[2,4],[5,1],[6,0],[7,3]],
  [[3,1],[7,4],[2,5],[0,6],[5,1]],
  [[3,4],[6,1],[0,7],[2,5]],
  [[5,2],[3,7],[1,4],[6,0],[7,5],[2,3]],
]
export function eliteActCount(){
  return pairs.length
}
export function elitePairCount(act){
  return pairs[act-1]?.length||0
}
export function eliteRegions(){
  return pairs.map((_,i)=>i+1)
}
export function hasEliteRoute(act,slot){
  return Boolean(pairs[act-1]?.some(([a,b])=>a===slot||b===slot))
}

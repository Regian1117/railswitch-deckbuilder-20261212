export function remember(s,routeAnchor){
  const snapshot={route:routeAnchor(s),count:s.played.length,state:{}}
  for(const key of reversible)snapshot.state[key]=s[key]
  s.undo.push(structuredClone(snapshot))
}
export function undoPlay(s,restoreRoute){
  if(!canUndo(s))return false
  const snapshot=s.undo.at(-1)
  if(!restoreRoute(s,snapshot.route))return false
  s.undo.pop()
  Object.assign(s,snapshot.state)
  s.selected=-1;s.guard=false;s.msg=''
  return true
}
export function canUndo(s){
  if(s.screen!=='battle'||s.overlay)return false
  const last=s.undo.at(-1)
  if(!last||last.route.mile!==s.mile||last.route.turn!==s.turn)return false
  return last.count+1===s.played.length
}
export function beginHistory(s){
  s.undo=[];s.played=[];s.guard=false;s.msg='';s.selected=-1;s.page=0
}
const reversible=[
  'rng','page','hand','draw','discard','target','foes','hp','block','energy','gold',
  'derails','overdrives','combo','right','tracks','boosted','closed','blockades','hex',
  'played','chain','capacitor','surge','discount','freeLane','usedSignals',
  'drawTriggers','exhaustDraws','overload','barrier','retainBlock','cycle','status','exhaust',
]

export function forkView(s,graph){
  const act=graph.acts[Math.floor((s.mile-1)/10)]
  const stops=act.stops.map(stop=>{
    const current=stop.mile===s.mile
    const visited=stop.mile<s.mile
    const next=stop.mile===s.mile+1
    const locked=next&&s.locked!==null
    const lane=locked?s.locked:s.history[stop.mile-2]??1
    const branch=branchAt(stop,lane)
    const cut=locked&&!stop.crowned?branchAt(stop,2-lane):null
    return {
      ...branch,
      current,visited,locked,cut,
      lit:current||visited||locked
    }
  })
  const links=graph.links
    .filter(edge=>edge.from.mile===s.mile)
    .filter(edge=>edge.from.id===stops.find(n=>n.current).id)
    .map(edge=>markLink(edge,s.locked))
  return {stops,links}
}

export function forkLabel(s,station){
  if(s.mile===60)return 'TERMINUS · FINAL STOP'
  const mile=s.mile+1
  if(mile%10===0)return 'ACT BOSS · NEXT STOP'
  const left=station(s,mile,0)
  const right=station(s,mile,2)
  if(s.locked===null)return left+'  /  '+right+' · OPEN'
  const chosen=s.locked===0?left:right
  const cut=s.locked===0?right:left
  return chosen+' LOCKED · '+cut+' CUT'
}

function branchAt(stop,lane){
  return stop.forks.find(n=>n.lane===lane)||stop.forks[0]
}

function markLink(edge,lock){
  const locked=lock!==null
  const active=locked&&(edge.to.crowned||edge.to.lane===lock)
  const cut=locked&&!active
  return {
    from:edge.from.id,
    to:edge.to.id,
    lane:edge.to.lane,
    kind:edge.to.kind,
    active,
    cut,
    color:active?litColor:cut?cutColor:idleColor
  }
}

const litColor='#54efad'
const cutColor='#ff7057'
const idleColor='#385464'

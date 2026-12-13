export function forkView(s,graph){
  const act=graph.acts[Math.floor((s.mile-1)/10)]
  const stops=act.stops.map(stop=>{
    const current=stop.mile===s.mile,visited=stop.mile<s.mile,next=stop.mile===s.mile+1
    const locked=next&&s.locked!==null,lane=locked?s.locked:s.history[stop.mile-2]??1
    const branch=branchAt(stop,lane),cut=locked&&!stop.crowned?branchAt(stop,2-lane):null
    return {...branch,current,visited,locked,cut,lit:current||visited||locked}
  })
  const curId=stops.find(n=>n.current).id
  const links=graph.links.filter(e=>e.from.mile===s.mile&&e.from.id===curId).map(e=>markLink(e,s.locked))
  return {stops,links}
}
export function forkLabel(s,station){
  if(s.mile===60)return 'TERMINUS · FINAL STOP'
  const mile=s.mile+1
  if(mile%10===0)return 'ACT BOSS · NEXT STOP'
  const left=station(s,mile,0),right=station(s,mile,2)
  if(s.locked===null)return left+'  /  '+right+' · OPEN'
  const chosen=s.locked===0?left:right,cut=s.locked===0?right:left
  return 'ROUTED: '+chosen+' · '+cut+' CUT'
}
function branchAt(stop,lane){return stop.forks.find(n=>n.lane===lane)||stop.forks[0]}
function markLink(edge,lock){
  const locked=lock!==null,active=locked&&(edge.to.crowned||edge.to.lane===lock),cut=locked&&!active
  return {
    from:edge.from.id,to:edge.to.id,lane:edge.to.lane,kind:edge.to.kind,
    active,cut,color:active?litColor:cut?cutColor:idleColor,
  }
}
const litColor='#54efad',cutColor='#ff7057',idleColor='#385464'

export function forkView(s,g){
  const act=g.acts[Math.floor((s.mile-1)/10)]
  const stops=act.stops.map(st=>{
    const cur=st.mile===s.mile,vis=st.mile<s.mile,nxt=st.mile===s.mile+1
    const lk=nxt&&s.locked!==null,ln=lk?s.locked:s.history[st.mile-2]??1
    const br=branchAt(st,ln),cut=lk&&!st.crowned?branchAt(st,2-ln):null
    return {...br,current:cur,visited:vis,locked:lk,cut,lit:cur||vis||lk}
  })
  const curId=stops.find(n=>n.current).id
  const links=g.links.filter(e=>e.from.mile===s.mile&&e.from.id===curId).map(e=>markLink(e,s.locked))
  return {stops,links}
}
export function forkLabel(s,st){
  if(s.mile===60)return 'TERMINUS · FINAL STOP'
  const m=s.mile+1;if(m%10===0)return 'ACT BOSS · NEXT STOP'
  const lf=st(s,m,0),rt=st(s,m,2)
  if(s.locked===null)return lf+' / '+rt+' · OPEN'
  const ch=s.locked===0?lf:rt,ct=s.locked===0?rt:lf
  return 'ROUTED: '+ch+' · '+ct+' CUT'
}
function branchAt(st,ln){return st.forks.find(n=>n.lane===ln)||st.forks[0]}
function markLink(e,lk){
  const locked=lk!==null,active=locked&&(e.to.crowned||e.to.lane===lk),cut=locked&&!active
  return {
    from:e.from.id,to:e.to.id,lane:e.to.lane,kind:e.to.kind,
    active,cut,color:active?litCol:cut?cutCol:idleCol,
  }
}
const litCol='#54efad',cutCol='#ff7057',idleCol='#385464'

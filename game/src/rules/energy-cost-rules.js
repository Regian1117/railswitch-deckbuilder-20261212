export function energyCost(s,c,ln){
  const pr=Math.max(0,c.cost)
  if(c.id===3||c.flare||s.freeLane===ln){
    return {
      printed:pr,cost:0,free:true,signal:null,
      reduction:pr,consumeLane:s.freeLane===ln,
    }
  }
  const ov=s.overload&&c.type==='DMG'?1:0,tmp=Math.max(0,s.discount||0),sur=s.status?.Static||0
  let cost=Math.max(0,pr+sur-ov-tmp)
  const sig=s.signals.find(x=>x.lane===ln&&(x.discount||x.hook==='discount')&&!s.usedSignals.includes(x.id))
  const use=cost>0&&sig
  if(use)cost=Math.max(0,cost-(sig.discount||1))
  return {
    printed:pr,cost,free:cost===0,
    signal:use?sig.id:null,
    reduction:pr+sur-cost,
    consumeLane:false,overload:ov,temporary:tmp,
  }
}
export function consumeCost(s,q){
  if(q.consumeLane)s.freeLane=null
  if(q.signal!==null)s.usedSignals.push(q.signal)
  if(q.overload)s.overload=false
  if(q.temporary)s.discount=0
}

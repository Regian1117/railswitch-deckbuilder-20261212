export function drawSalt(seed,enc,cyc){
  let h=2166136261
  for(const n of [seed,enc,cyc]){
    h=Math.imul(h^(n>>>0),16777619)
    h^=h>>>16
  }
  return h>>>0
}
export function buildProfile(s){
  const cnt={},lanes=[0,0,0]
  for(const c of s.deck){
    const k='card/'+c.id+'/'+c.rank
    cnt[k]=(cnt[k]||0)+1;lanes[c.lane]++
  }
  for(const g of s.signals)cnt['signal/'+g.id]=1
  return {seed:s.seed,mile:s.mile,counts:cnt,lanes}
}
export function divergence(prev,cur){
  if(!prev)return null
  const ks=new Set([...Object.keys(prev.counts),...Object.keys(cur.counts)])
  let sh=0,tot=0
  for(const k of ks){
    const a=prev.counts[k]||0,b=cur.counts[k]||0
    sh+=Math.min(a,b);tot+=Math.max(a,b)
  }
  return {previous:prev.seed,shared:sh,total:tot,distance:tot?1-sh/tot:0}
}

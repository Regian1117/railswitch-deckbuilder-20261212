export function discardHand(s){
  const kept=[],disc=[]
  for(const c of s.hand){
    if(canRetain(s,c,kept))kept.push(c)
    else disc.push(c)
  }
  s.hand=[];s.retained=kept;s.discard.push(...disc);s.selected=-1;s.page=0
  const tr=[]
  for(const sg of s.signals){
    const mt=disc.filter(c=>c.lane===sg.lane)
    if(!mt.length)continue
    if(sg.hook==='discarded'){const cn=Math.min(3,mt.length);s.gold+=cn;tr.push({id:sg.id,coins:cn})}
    if(sg.hook==='paired'&&mt.length>=2){s.surge++;tr.push({id:sg.id,energy:1})}
  }
  return {kept,discarded:disc,triggers:tr}
}
function canRetain(s,c,kept){
  if(c.curse)return false
  if(c.retainUntilPlayed)return true
  if(c.rank===1&&c.lane===0&&s.signals.some(x=>x.hook==='retain'))return kept.length<2
  if(c.retain)return true
  if(kept.length)return false
  return c.rank===2&&c.lane===s.locked
}
export function retainedCount(s){
  return s.retained?.length||0
}
export function curseDiscardCount(list){
  return list.filter(c=>c.curse).length
}

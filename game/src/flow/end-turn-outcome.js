export function endTurn(s,rules){
  return rules.commitTurn(s,rules,finishEncounter)
}
export function finishEncounter(s,clear){
  if(s.screen!=='battle')return true
  if(s.hp>0&&aliveFoes(s)>0)return false
  return clear(s)
}
export function remainingTarget(s,idx){
  if(s.foes[idx]?.hp)return idx
  return s.foes.findIndex(e=>e.hp>0)
}
export function aliveFoes(s){
  let n=0
  for(const f of s.foes)if(f.hp>0)n++
  return n
}
export function turnSummary(r){
  const st=r?.strikes||[],neg=st.filter(x=>x.negated).length
  const blk=st.reduce((sum,x)=>sum+(x.blocked||0),0)
  return {
    taken:r?.taken||0,
    blocked:blk,
    negated:neg,
    retained:r?.retained||0,
  }
}
export function encounterStatus(s){
  if(s.screen!=='battle')return s.screen
  return aliveFoes(s)?'ACTIVE':'CLEARED'
}

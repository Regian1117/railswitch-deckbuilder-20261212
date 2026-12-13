export function endTurn(s,rules){
  return rules.commitTurn(s,rules,finishEncounter)
}
export function finishEncounter(s,clear){
  if(s.screen!=='battle')return true
  if(s.hp>0&&s.foes.some(foe=>foe.hp>0))return false
  return clear(s)
}

export function remainingTarget(s,index){
  if(s.foes[index]?.hp)return index
  return s.foes.findIndex(e=>e.hp>0)
}

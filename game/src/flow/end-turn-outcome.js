export function endTurn(s,rules){
  return rules.commitTurn(s,rules,finishEncounter)
}

export function finishEncounter(s,clear){
  if(s.screen!=='battle')return true
  if(s.hp>0&&aliveFoes(s)>0)return false
  return clear(s)
}

export function remainingTarget(s,index){
  if(s.foes[index]?.hp)return index
  return s.foes.findIndex(e=>e.hp>0)
}

export function aliveFoes(s){
  let count=0
  for(const foe of s.foes){
    if(foe.hp>0)count++
  }
  return count
}

export function turnSummary(result){
  const strikes=result?.strikes||[]
  const negated=strikes.filter(item=>item.negated).length
  const blocked=strikes.reduce((sum,item)=>sum+(item.blocked||0),0)
  return {
    taken:result?.taken||0,
    blocked,
    negated,
    retained:result?.retained||0,
  }
}

export function encounterStatus(s){
  if(s.screen!=='battle')return s.screen
  return aliveFoes(s)?'ACTIVE':'CLEARED'
}

export function forecast(enemy,hazard){
  return windows.map((when,offset)=>{
    const action=intent(enemy,offset,hazard)
    return {...action,when,text:when+'  '+action.label}
  })
}

import { telegraph } from '../enemies/enemy-intent-glyphs.js'
import { afterBurn } from '../enemies/ai-phase-shift-rules.js'

export function intent(e, offset = 0, hazard) {
  return telegraph(e, offset, hazard)
}

export function attacks(s){
  let total=0
  for(const foe of s.foes){
    if(!foe.hp)continue
    const actor=afterBurn(foe)
    if(actor)total+=incomingDamage(s,intent(actor).hit)
  }
  return total
}

export function incomingDamage(s,amount){
  return s.status?.Vulnerable?Math.floor(amount*1.5):amount
}

export function incoming(s){
  return Math.max(0,attacks(s)-s.block-(s.barrier||0))
}

export function nextLine(next,then){
  return next.text+'     ›     '+then.text
}

const windows=['NOW','NEXT','THEN']

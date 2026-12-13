export function cycleDraw(s,cnt){
  if(!Number.isFinite(cnt)||cnt<0)throw new RangeError('Invalid draw count')
  const dr=[],lim=Math.min(10-s.hand.length,Math.max(0,Math.trunc(cnt)))
  while(dr.length<lim){
    if(!s.draw.length&&!refill(s))break
    const c=s.draw.pop()
    s.hand.push(c);dr.push(c)
    if(c.onDraw){
      s.drawTriggers.push({id:c.id,effect:c.onDraw})
      if(c.onDraw==='surge')s.energy++
      if(c.onDraw==='curse')s.hp=Math.max(0,s.hp-1)
    }
  }
  return dr
}
import {shuffleDeck} from '../flow/shuffle-deck-seeded.js'
export function nextCycle(s){
  return shuffleDeck(s.discard,s.seed,s.mile,s.cycle+1)
}
function refill(s){
  if(!s.discard.length)return false
  s.draw=nextCycle(s)
  s.discard=[]
  s.cycle++
  s.drawTriggers.push({effect:'shuffle',cycle:s.cycle,size:s.draw.length})
  return true
}

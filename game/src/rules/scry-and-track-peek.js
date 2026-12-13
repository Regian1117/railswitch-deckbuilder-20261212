export function peekTrack(s,cnt,ln=s.locked){
  const sz=Math.min(cnt,10-s.hand.length)
  if(sz<=0)return []
  const top=s.draw.slice(-sz).reverse(),ms=sz-top.length
  if(ms>0)top.push(...nextCycle(s).slice(-ms).reverse())
  return top.map((c,i)=>({
    card:c,index:i,
    aligned:ln===c.lane,
    recycled:i>=s.draw.length,
  }))
}
import {nextCycle} from './draw-pile-cycling.js'
export function scout(s,dp,ln){
  if(!dp||!s.draw.length)return []
  const top=s.draw.splice(-dp).reverse(),keep=[],rem=[]
  for(const c of top){
    if(c.curse)rem.push(c)
    else keep.push(c)
  }
  keep.sort((a,b)=>Number(b.lane===ln)-Number(a.lane===ln))
  s.draw.push(...keep.reverse())
  s.discard.push(...rem)
  return rem
}
export function drawHint(s,ln){
  const [nxt]=peekTrack(s,1,ln)
  if(!nxt)return ''
  return (nxt.aligned?'MATCH ':'NEXT ')+nxt.card.name
}

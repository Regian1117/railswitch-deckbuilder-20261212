export function closure(f,off=0){
  const a=moveAt(f,off),k=kinds[a.move]
  if(!k)return null
  const ln=targetLane(f,a)
  return {kind:k,lane:ln,threat:k+' '+rails[ln]}
}
import {moveAt} from './ai-phase-shift-rules.js'
const kinds={lock:'JAMS',blockade:'JAMS'}
export const rails=['LEFT','MAIN','RIGHT']
export function targetLane(f,a){
  return (a.lane+(f.variant||0))%rails.length
}
export function isClosed(s,ln){
  return s.closed===ln||Boolean(s.blockades?.includes(ln))
}
export function closeRail(s,a){
  if(!Object.values(kinds).includes(a.kind))return false
  if(!rails[a.lane])throw new RangeError('Invalid closure')
  if(isClosed(s,a.lane))return false
  if(rails.filter((_,ln)=>!isClosed(s,ln)).length<=1)return false
  s.blockades.push(a.lane);s.closed=a.lane
  return true
}
export function reopen(s){
  const prev=s.blockades||[]
  s.closed=-1;s.blockades=[]
  return prev
}

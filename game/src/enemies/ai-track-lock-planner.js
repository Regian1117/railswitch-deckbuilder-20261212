export function closure(foe,offset=0){
  const action=moveAt(foe,offset),kind=kinds[action.move]
  if(!kind)return null
  const lane=targetLane(foe,action)
  return {kind,lane,threat:kind+' '+rails[lane]}
}
import {moveAt} from './ai-phase-shift-rules.js'
const kinds={lock:'JAMS',blockade:'JAMS'}
export const rails=['LEFT','MAIN','RIGHT']
export function targetLane(foe,action){
  return (action.lane+(foe.variant||0))%rails.length
}
export function isClosed(s,lane){
  return s.closed===lane||Boolean(s.blockades?.includes(lane))
}
export function closeRail(s,action){
  if(!Object.values(kinds).includes(action.kind))return false
  if(!rails[action.lane])throw new RangeError('Invalid closure')
  if(isClosed(s,action.lane))return false
  if(rails.filter((_,lane)=>!isClosed(s,lane)).length<=1)return false
  s.blockades.push(action.lane);s.closed=action.lane
  return true
}
export function reopen(s){
  const previous=s.blockades||[]
  s.closed=-1;s.blockades=[]
  return previous
}

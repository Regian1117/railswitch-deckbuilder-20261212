export function mineAt(f,off=0){
  const a=moveAt(f,off)
  if(a.move!=='mine')return null
  const ln=targetLane(f,a)
  return {kind:'MINES',lane:ln,threat:'MINES '+rails[ln]}
}
import {moveAt} from './ai-phase-shift-rules.js'
import {targetLane,rails,isClosed} from './ai-track-lock-planner.js'
function activeSources(s,ln){
  const sr=[]
  for(const f of s.foes){
    if(!f.hp||f.stun)continue
    const m=mineAt(f)
    if(m&&m.lane===ln)sr.push(f.id)
  }
  return sr
}
const hitDmg=4
export function exposure(s,ln,res=0){
  const sr=activeSources(s,ln),cl=isClosed(s,ln),raw=sr.length?hitDmg:0
  const pv=Math.min(raw,Math.max(0,res))
  return {
    closed:cl,sources:sr,prevented:pv,
    mine:raw-pv,error:cl?'Track jammed this turn':'',
  }
}
export function warning(h){
  if(!h.sources.length)return ''
  return h.mine?' / MINE −'+h.mine:' / DEFUSED'
}

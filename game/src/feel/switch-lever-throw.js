export function leverPosition(s,v){
  const c=335,tr=24,st=c+tr*((s.locked??1)-1)
  if(v.frozen||v.pose)return st
  if(v.fx?.firstSide&&v.throwStart!==v.start){
    v.throwStart=v.start;v.throwLane=s.locked
  }
  if(s.locked===null||s.locked!==v.throwLane){
    v.throwStart=undefined;return st
  }
  if(v.throwStart===undefined)return st
  const t=progress(v.time,v.throwStart,420)
  return c+(s.locked-1)*tr*spring(t,5.8,11)
}
import {spring,progress,envelope} from './tween-easing-pool.js'
export function leverArc(g,v){
  if(v.throwStart===undefined)return
  const t=progress(v.time,v.throwStart,380)
  if(t>=1)return
  const c=-Math.PI/2,sw=(v.throwLane-1)*0.55
  g.save();g.globalAlpha=envelope(t);g.strokeStyle='#ffcf72';g.lineWidth=3
  g.beginPath()
  g.arc(335,324,52,c,c+sw,sw<0)
  g.stroke()
  g.restore()
}
export function leverTargetAngle(lane){
  return ((lane??1)-1)*0.55
}

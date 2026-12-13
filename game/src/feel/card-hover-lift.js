export function updateHover(v,s,prev){
  const idx=v.hover?.action==='card'?v.hover.id:-1,fc=idx>=0?idx:s.selected
  const now=v.time,pv=v.handMotion||[]
  v.compatible=[]
  if(fc>=0&&s.hand[fc])for(let ln=0;ln<3;ln++)if(!prev(s,fc,ln).error)v.compatible.push(ln)
  v.handMotion=s.hand.map((c,i)=>{
    const dst=i-fc,tl=fc>=0&&Math.abs(dst)===1?Math.sign(dst)*0.045:0
    const ht=i===s.selected?19:i===idx?12:0
    let m=pv[i]
    if(!m||m.card!==c)m={card:c,height:0,angle:0}
    if(ht!==m.to||tl!==m.tilt){m.start=now;m.from=m.height;m.initial=m.angle;m.to=ht;m.tilt=tl}
    const t=progress(now,m.start,145)
    m.height=m.from+(ht-m.from)*backOut(t,0.8)
    m.angle=m.initial+(tl-m.initial)*cubic(t)
    return m
  })
}
import {progress,cubic,backOut} from './tween-easing-pool.js'
export function hoverTilt(focus,i){
  const d=i-focus
  return focus>=0&&Math.abs(d)===1?Math.sign(d)*0.045:0
}
export function hoverHeight(s,i,hoverIdx){
  if(i===s.selected)return 19
  return i===hoverIdx?12:0
}
export function compatibleLanes(v){
  return v.compatible||[]
}

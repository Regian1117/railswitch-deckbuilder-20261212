export function pulseIntents(g,s,v,intent,hz){
  if(v.hover?.action!=='card')return
  let hp=s.hp+s.block+s.barrier
  g.save()
  for(const [i,e] of s.foes.entries()){
    if(!e.hp)continue
    const a=intent(e,0,hz)
    hp-=incomingDamage(s,a.hit)
    const lth=hp<=0&&a.hit>0,lks=['JAMS','LOCKS','BLOCKADES'].includes(a.kind)
    if(!lth&&!lks)continue
    const x=s.foes.length===1?732:611+253*i,bt=pulse(v.time,lth?495:940,i*0.2)
    const col=lth?'#ff5542':'#cc9aff'
    g.strokeStyle=col;g.shadowColor=col;g.shadowBlur=8
    g.lineWidth=2+bt;g.globalAlpha=0.45+0.5*bt
    g.beginPath();g.roundRect(x-96,93,192,33,14);g.stroke()
    if(lks){
      g.beginPath()
      g.arc(306+343*a.lane,361,16+bt*4,0,Math.PI*2)
      g.stroke()
    }
  }
  g.restore()
}
import {pulse} from './tween-easing-pool.js'
import {incomingDamage} from '../rules/three-turn-intent-forecast.js'
export function intentRiskGlow(hp,hit){return hp-hit<=0&&hit>0}

export function shieldPop(g,v){
  if(!v.defense)return
  const {start,strikes}=v.defense;g.save()
  for(const [i,st] of strikes.entries()){
    const t=progress(v.time,start+i*140,690);if(!t||t===1)continue
    const amt=st.blocked+st.shielded
    if(st.negated){
      const x=strikes.length===1?732:611+253*i
      g.globalAlpha=1-t;g.fillStyle='#ffd273';g.font='bold 17px Arial';g.textAlign='center'
      g.fillText('NEGATED',x,168-t*28);continue
    }
    if(!amt)continue
    g.save();g.translate(150,214-52*t);g.globalAlpha=envelope(t)
    const sz=backOut(t*4);g.scale(sz,sz)
    g.fillStyle='#112e46';g.strokeStyle='#8df8ff';g.lineWidth=3
    g.beginPath();g.moveTo(-27,-19);g.lineTo(27,-19);g.lineTo(23,9)
    g.lineTo(0,25);g.lineTo(-23,9);g.closePath();g.fill();g.stroke()
    g.fillStyle='#defaff';g.font='bold 21px Arial';g.textAlign='center';g.fillText(amt,0,6)
    for(let k=0;k<11;k++){
      const a=k*2.4,r=34+42*t
      g.beginPath();g.moveTo(Math.cos(a)*r,Math.sin(a)*r)
      g.lineTo(Math.cos(a)*(r+8),Math.sin(a)*(r+8));g.stroke()
    }
    g.restore()
  }
  g.restore();if(v.time-start>1000)v.defense=null
}
import {progress,envelope,backOut} from './tween-easing-pool.js'

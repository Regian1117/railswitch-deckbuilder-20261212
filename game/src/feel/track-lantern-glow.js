export function lanterns(g,s,v){
  const pal=['#41efb0','#ffbe41','#b395ff']
  g.save();g.globalCompositeOperation='lighter'
  for(let ln=0;ln<3;ln++){
    const act=!!(s.tracks&(1<<ln)),cmp=v.compatible?.includes(ln)
    if(!act&&!cmp)continue
    const bt=pulse(v.time,1350,ln/3),col=pal[ln],x=68+343*ln
    g.globalAlpha=(cmp?0.58:0.29)+bt*0.18
    pool(g,x,369,24+bt*7,col)
    if(cmp){
      g.strokeStyle=col;g.lineWidth=2
      g.beginPath();g.roundRect(x-56,347,314,41,7);g.stroke()
    }
  }
  g.restore()
}
import {pulse} from './tween-easing-pool.js'
function pool(g,x,y,r,c){
  const gw=g.createRadialGradient(x,y,2,x,y,r)
  gw.addColorStop(0,c)
  gw.addColorStop(0.38,c+'80')
  gw.addColorStop(1,c+'00')
  g.fillStyle=gw
  g.fillRect(x-r,y-r,r*2,r*2)
}
export function isLaneGlowing(s,v,ln){
  return Boolean((s.tracks&(1<<ln))||v.compatible?.includes(ln))
}

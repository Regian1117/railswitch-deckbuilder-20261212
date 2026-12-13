export function overdriveFlash(g,v){
  if(!v.fx?.overdrive)return
  const t=progress(v.time,v.start,490)
  if(t>=1)return
  g.save();g.globalCompositeOperation='lighter'
  g.globalAlpha=0.52*envelope(t,0.12)
  const vg=g.createRadialGradient(512,320,180,512,320,610)
  vg.addColorStop(0,'#ffca4600')
  vg.addColorStop(0.64,'#ff982944')
  vg.addColorStop(1,'#ffcc54')
  g.fillStyle=vg;g.fillRect(0,0,1024,640)
  const d=cubic(t),fc=169+343*v.fx.lane
  g.fillStyle='#ffe797';g.beginPath();g.arc(fc,366,8+d*42,0,Math.PI*2)
  g.strokeStyle='#fff4bd';g.lineWidth=4*(1-t);g.stroke()
  for(let ln=0;ln<3;ln++){
    const x=169+343*ln
    for(let off=-2;off<=2;off++){
      const dx=512-x+off*48,hd=d,tl=Math.max(0,hd-0.44)
      g.beginPath()
      g.moveTo(x+dx*tl,366-245*tl)
      g.lineTo(x+dx*hd,366-245*hd)
      g.lineWidth=off===0?5:2
      g.strokeStyle=off===0?'#fff5c0':'#ffaf34'
      g.stroke()
    }
  }
  g.restore()
}
import {progress,cubic,envelope} from './tween-easing-pool.js'

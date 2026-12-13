export function dawnSparks(g,t,seed){
  g.save();g.beginPath();g.rect(0,40,1024,242);g.clip()
  const sun=g.createRadialGradient(512,180,8,512,180,255)
  sun.addColorStop(0,'#ffd67255');sun.addColorStop(1,'#ff7f2200')
  g.fillStyle=sun;g.fillRect(257,40,510,242)
  g.globalCompositeOperation='lighter'
  for(let i=0;i<58;i++){
    const pr=2600+((i*97)%1850),ph=(t/pr+((seed+i*71)%103)/103)%1
    const x=94+((i*193+seed)%836)+22*Math.sin(i+ph*5),y=285-263*ph
    g.globalAlpha=envelope(ph,0.35)*0.82
    ember(g,x,y,1+(i%3),ph)
  }
  g.restore()
}
import {envelope} from './tween-easing-pool.js'
function ember(g,x,y,r,ph){
  g.save();g.translate(x,y);g.rotate(ph*4)
  g.shadowBlur=7;g.shadowColor='#ff9228'
  g.fillStyle=r===1?'#ffad3d':'#fff1ac'
  g.beginPath()
  g.moveTo(0,-r*2)
  g.lineTo(r,0)
  g.lineTo(0,r*2)
  g.lineTo(-r,0)
  g.closePath()
  g.fill()
  g.restore()
}

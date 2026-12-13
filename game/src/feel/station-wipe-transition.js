export function stationWipe(g,s,v){
  const sc=s.overlay||s.screen+'/'+s.kind
  if(sc!==v.scene){
    if(v.scene)v.wipe=v.time
    v.scene=sc
  }
  if(v.wipe===undefined)return
  const t=progress(v.time,v.wipe,315)
  if(t===1){delete v.wipe;return}
  const ed=-85+cubic(t)*1194
  g.save();g.globalAlpha=envelope(t,0.23)
  const tr=g.createLinearGradient(ed-570,0,ed,0)
  tr.addColorStop(0,'#101b2b00')
  tr.addColorStop(0.75,'#101b2bcc')
  tr.addColorStop(1,'#101b2b')
  g.fillStyle=tr;g.fillRect(ed-570,0,570,640)
  g.fillStyle='#32435b';g.fillRect(ed-28,0,28,640)
  g.fillStyle='#eab95c';g.fillRect(ed-7,0,3,640)
  for(let y=55;y<640;y+=106){
    const gw=g.createRadialGradient(ed-15,y,2,ed-15,y,43)
    gw.addColorStop(0,'#fff6c8')
    gw.addColorStop(0.18,'#ffb538')
    gw.addColorStop(1,'#ff921000')
    g.fillStyle=gw;g.fillRect(ed-58,y-43,86,86)
  }
  g.restore()
}
import {progress,cubic,envelope} from './tween-easing-pool.js'

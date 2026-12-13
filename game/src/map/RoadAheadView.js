export function road(s,time,route){
  box(0,0,1024,640,grad(0,640,'#0d2233','#10303c','#071420'),'',0)
  for(let i=0;i<1024;i+=32)poly([i,0,i,640],'','#193947',1)
  for(let i=0;i<640;i+=32)poly([0,i,1024,i],'','#193947',1)
  const act=Math.floor((s.mile-1)/10),here=s.mile-act*10-1,actStops=viaduct(s.seed).acts[act].stops
  label('ACT '+roman[act]+' — '+catalog().acts[act],32,30,30,white,610,'left',4)
  label('MILE '+s.mile+' / '+miles+' · SEED #'+s.seed,992,30,17,colors[2],340,'right')
  roman.forEach((r,i)=>{
    const x=32+i*161,w=i===5?155:149
    box(x,54,w,34,i===act?'#47391d':'#0b1d2a',act===i?gold:'#446779',6,2)
    label('ACT '+r+(i<act?' ✓':i===act?' · HERE':i===5?' · BOSS':''),x+w/2,71,14,i===act?gold:i<act?colors[0]:muted,w-10)
  })
  const ly=[186,326,466],[x0,x1,x2,x3,x4]=[178,348,538,726,906]
  ;['LEFT · DEPOT LINE','CENTER · MAINLINE','RIGHT · FORGE LINE'].forEach((t,l)=>{
    poly([32,ly[l],906,ly[l]],'','#1d4352',1.5)
    box(24,ly[l]-14,130,28,'#0a1a27e8',colors[l]+'66',5,1)
    label(t,89,ly[l],11,colors[l],120)
  })
  const prev=route.stops[Math.max(0,here-1)],cur=route.stops[here]
  const nextStop=actStops[Math.min(9,here+1)],afterStop=actStops[Math.min(9,here+2)],bossStop=actStops[9]
  if(here>0){
    poly([x0,ly[1],x1,ly[1]],'',ink,12);poly([x0,ly[1],x1,ly[1]],'',gold,6)
    node(x0,ly[1],prev.kind,prev.mile+' '+prev.kind,gold,26,false)
  }
  if(here<8){
    for(const l of [0,1,2]){
      const y2=ly[l],k2=nextStop.forks.find(f=>f.lane===l)?.kind||'BATTLE'
      const k3=afterStop.forks.find(f=>f.lane===l)?.kind||'BATTLE'
      const isSet=s.locked===l,isCut=s.locked!==null&&l===2-s.locked
      const railCol=isSet?colors[0]:isCut?'#ff5b4a':'#3b6070'
      if(isSet)glow((x1+x2)/2,(ly[1]+y2)/2,84,'#54efad44')
      poly([x1,ly[1],x2,y2],'',ink,isSet?13:8);poly([x1,ly[1],x2,y2],'',railCol,isSet?8:isCut?3:4)
      if(isSet){
        poly([x1,ly[1],x2,y2],'','#e0fff2',2.5)
        const ax=x2-52,ay=ly[1]+(y2-ly[1])*((ax-x1)/(x2-x1))
        poly([ax-12,ay-10,x2-38,y2-10,ax-2,ay+12],colors[0],ink,2)
      }
      poly([x2,y2,x3,y2],'',isSet?colors[0]+'88':'#2c4b5a',isSet?4:2.5)
      poly([x3,y2,x4,ly[1]],'','#355868',3)
      node(x2,y2,k2,nextStop.mile+' '+k2,isSet?colors[0]:isCut?'#ff5b4a':'#698899',isSet?36:30,isSet)
      if(isCut){
        for(const d of [-1,1])poly([x2-d*22,y2-22,x2+d*22,y2+22],'',red,5)
        box(x2-78,y2-64,156,28,'#3a1420f2',red,6,2);label('CUT: '+k2,x2,y2-50,15,red,142)
      }
      if(isSet){
        box(x2-92,y2+46,184,32,'#0c3a32f5',colors[0],7,2.2);label('ROUTED → '+k2,x2,y2+62,16,colors[0],170)
      }
      node(x3,y2,k3,afterStop.mile+' '+k3,'#658493',23,false)
    }
  }else poly([x1,ly[1],x4,ly[1]],'',colors[0],8)
  glow(x1,ly[1],80,'#ffb64255');node(x1,ly[1],cur.kind,cur.mile+' '+cur.kind,gold,38,true)
  train(x1,ly[1]+14,.42+Math.sin(time/290)*.015)
  box(x1-66,ly[1]-68,132,24,'#382611f2',gold,6,2);label('YOU ARE HERE',x1,ly[1]-56,13,gold,120)
  glow(x4,ly[1],78,'#ffbf4844');node(x4,ly[1],'BOSS','MILE '+bossStop.mile,gold,44,true)
  box(x4-66,ly[1]-72,132,26,'#3a2712f2',gold,6,2);label('ACT '+roman[act]+' BOSS',x4,ly[1]-59,14,gold,120)
  box(32,554,960,64,ink,gold,8,2);disk(76,586,25,'#493218',gold,3);glyph('BOSS',76,586,.95,gold)
  label('ACT VI BOSS · TERMINUS (MILE 60)',116,576,18,gold,400,'left')
  label('1ST SIDE CARD SETS NEXT STATION · OPPOSITE BRANCH CUT',116,600,13,muted,580,'left')
  button(792,566,182,40,'RETURN [M]','map',0,gold,true)
}
function node(x,y,kind,caption,col,r,lit){
  if(['ELITE','FORGE','BOSS'].includes(kind))poly([x-r,y,x-r*.5,y-r*.86,x+r*.5,y-r*.86,x+r,y,x+r*.5,y+r*.86,x-r*.5,y+r*.86],ink,col,3.5)
  else disk(x,y,r,ink,col,3.5)
  disk(x,y,r*.78,lit?'#15493f':'#142a3a',col,1.2)
  glyph(kind,x,y,r/34,kind==='ELITE'?'#ff927a':lit?col:white)
  label(caption,x,y+r+14,13,lit?col:white,140,'center',4)
}
import {box,label,grad,poly,glow,disk,button,white,gold,ink,muted,colors,glyph,red} from '../ui/Ink.js'
import {train} from '../ui/Machines.js'
import {numerals as roman,catalog,miles} from '../depth/RunVariance.js'
import {viaduct} from './viaduct-branching-route-map.js'

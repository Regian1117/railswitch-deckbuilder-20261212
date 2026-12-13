export function road(s,time,route){
  B(0,0,1024,640,grad(0,640,'#0d2233','#10303c','#071420'),'',0)
  for(let i=0;i<1024;i+=32)P([i,0,i,640],'','#193947',1)
  for(let i=0;i<640;i+=32)P([0,i,1024,i],'','#193947',1)
  const act=Math.floor((s.mile-1)/10),here=s.mile-act*10-1,stops=viaduct(s.seed).acts[act].stops
  L('ACT '+roman[act]+' — '+catalog().acts[act],32,30,30,white,560,'left',4)
  L('MILE '+s.mile+' / '+miles+' · SEED #'+s.seed,992,30,21,colors[2],390,'right',4)
  roman.forEach((r,i)=>{
    const x=32+i*161,w=i===5?155:149
    B(x,54,w,34,i===act?'#47391d':'#0b1d2a',act===i?gold:'#446779',6,2)
    L('ACT '+r+(i<act?' ✓':i===act?' · HERE':i===5?' · BOSS':''),x+w/2,71,14,i===act?gold:i<act?colors[0]:muted,w-10)
  })
  const ly=[186,326,466],[x0,x1,x2,x3,x4]=[178,348,538,726,906],rCols=['#5eeafa',gold,'#54efad']
  ;['LEFT · DEPOT LINE','CENTER · MAINLINE','RIGHT · FORGE LINE'].forEach((t,l)=>{
    P([32,ly[l],906,ly[l]],'',rCols[l]+'33',1.5);B(24,ly[l]-14,132,28,'#0a1a27e8',rCols[l]+'88',5,1);L(t,90,ly[l],11.5,rCols[l],122,'center',2)
  })
  const prev=route.stops[Math.max(0,here-1)],cur=route.stops[here]
  const nxt=stops[Math.min(9,here+1)],aft=stops[Math.min(9,here+2)],boss=stops[9]
  if(here>0){P([x0,ly[1],x1,ly[1]],'',ink,12);P([x0,ly[1],x1,ly[1]],'',gold,6);node(x0,ly[1],prev.kind,prev.mile+' '+prev.kind,gold,26,false)}
  if(here<8){
    for(const l of [0,1,2]){
      const y2=ly[l],k2=nxt.forks.find(f=>f.lane===l)?.kind||'BATTLE',k3=aft.forks.find(f=>f.lane===l)?.kind||'BATTLE'
      const set=s.locked===l,cut=s.locked!==null&&l===2-s.locked,rc=rCols[l],ec=set?rc:cut?'#ff5b4a':rc+'99'
      if(set)G((x1+x2)/2,(ly[1]+y2)/2,84,rc+'44')
      P([x1,ly[1],x2,y2],'',ink,set?13:8);P([x1,ly[1],x2,y2],'',ec,set?8:cut?3:4)
      if(set){
        P([x1,ly[1],x2,y2],'','#e0fff2',2.5)
        const ax=x2-52,ay=ly[1]+(y2-ly[1])*((ax-x1)/(x2-x1))
        P([ax-12,ay-10,x2-38,y2-10,ax-2,ay+12],rc,ink,2)
      }
      P([x2,y2,x3,y2],'',set?rc:cut?'#5a2b34':rc+'66',set?4.5:2.5);P([x3,y2,x4,ly[1]],'',set?rc+'bb':rc+'55',set?4:3)
      node(x2,y2,k2,nxt.mile+' '+k2,set?rc:cut?'#ff5b4a':rc,set?36:30,set)
      if(cut){
        for(const d of [-1,1])P([x2-d*22,y2-22,x2+d*22,y2+22],'',red,5)
        B(x2-86,y2-68,172,32,'#3a1420f5',red,7,2.5);L('CUT: '+k2,x2,y2-52,19,red,158,'center',4)
      }
      if(set){B(x2-102,y2+46,204,36,'#0c3a32f5',rc,8,2.5);L('ROUTED → '+k2,x2,y2+64,20,rc,190,'center',4)}
      node(x3,y2,k3,aft.mile+' '+k3,rc,23,false)
    }
  }else P([x1,ly[1],x4,ly[1]],'',colors[0],8)
  G(x1,ly[1],80,'#ffb64255');node(x1,ly[1],cur.kind,cur.mile+' '+cur.kind,gold,38,true)
  train(x1,ly[1]+14,.42+Math.sin(time/290)*.015)
  B(x1-68,ly[1]-68,136,24,'#382611f2',gold,6,2);L('YOU ARE HERE',x1,ly[1]-56,14,gold,124,'center',3)
  G(x4,ly[1],78,'#ffbf4844');node(x4,ly[1],'BOSS','MILE '+boss.mile,gold,44,true)
  B(x4-78,ly[1]-76,156,30,'#3a2712f5',gold,7,2.5);L('ACT '+roman[act]+' BOSS',x4,ly[1]-61,18,gold,144,'center',4)
  B(32,554,960,64,ink,gold,8,2);D(76,586,25,'#493218',gold,3);glyph('BOSS',76,586,.95,gold)
  L('ACT VI BOSS · TERMINUS (MILE 60)',116,576,19,gold,430,'left',3)
  L('1ST SIDE CARD SETS NEXT STATION · OPPOSITE BRANCH CUT',116,600,14,white,610,'left',3)
  Btn(792,566,182,40,'RETURN [M]','map',0,gold,true)
}
function node(x,y,kind,cap,col,r,lit){
  if(['ELITE','FORGE','BOSS'].includes(kind))P([x-r,y,x-r*.5,y-r*.86,x+r*.5,y-r*.86,x+r,y,x+r*.5,y+r*.86,x-r*.5,y+r*.86],ink,col,3.5)
  else D(x,y,r,ink,col,3.5)
  D(x,y,r*.78,lit?'#15493f':'#142a3a',col,1.2)
  glyph(kind,x,y,r/34,kind==='ELITE'?'#ff927a':lit?col:white)
  L(cap,x,y+r+14,17,lit?col:white,154,'center',5)
}
import {box,label,grad,poly,glow,disk,button,white,gold,ink,muted,colors,glyph,red} from '../ui/Ink.js'
import {train} from '../ui/Machines.js'
import {numerals as roman,catalog,miles} from '../depth/RunVariance.js'
import {viaduct} from './viaduct-branching-route-map.js'
const L=label,B=box,D=disk,P=poly,G=glow,Btn=button

export function road(s,time,route){
  box(0,40,1024,600,grad(40,600,'#102839','#123743','#081827'),'',0)
  for(let i=0;i<1024;i+=24)poly([i,40,i,640],'','#21424d',1)
  for(let i=40;i<640;i+=24)poly([0,i,1024,i],'','#21424d',1)
  const act=Math.floor((s.mile-1)/10),base=act*10,here=s.mile-base-1
  label('ACT '+roman[act]+' OF VI  —  '+catalog().acts[act],32,82,29,white,626,'left')
  label('10 STATIONS   /   MILE '+s.mile+' OF 60',985,82,16,colors[2],300,'right')
  roman.forEach((r,i)=>{
    const x=32+i*157,w=i===5?175:147
    box(x,115,w,43,i===act?'#47391d':'#0b1d2a',act===i?gold:'#446779')
    label('ACT '+r+(i<act?'  ✓':i===act?'  HERE':i===5?'  TERMINUS':''),x+w/2,137,15,i===act?gold:i<act?colors[0]:muted,w-12)
  })
  const xy=i=>[117+(i>=5?9-i:i)*196,240+Math.floor(i/5)*202]
  for(let i=1;i<10;i++){
    const [x,y]=xy(i-1),[a,b]=xy(i),lit=route.stops[i].lit
    for(const sign of [-1,1]){
      const j=(x+a)/2+(b-y)*.26*sign,k=(y+b)/2+(a-x)*.31*sign
      const link=i===here+1?route.links.find(l=>l.lane===sign+1):null
      poly([x,y,j,k,a,b],'',link?.color||'#385464',link?.active?5:3)
      disk(j,k,6,'#1d3540','#486875',2)
    }
    poly([x,y,a,b],'',ink,13)
    if(lit)glow((x+a)/2,(y+b)/2,68,'#ffb83855')
    poly([x,y,a,b],'',lit?gold:'#658493',lit?10:6)
    if(lit)poly([x,y,a,b],'','#fff4bd',3)
  }
  for(let i=0;i<10;i++){
    const [x,y]=xy(i)
    const {mile:m,current,locked:lock,kind,cut:bypass}=route.stops[i]
    const col=lock?colors[0]:i<=here||kind==='BOSS'?gold:muted
    if(current||lock)glow(x,y,89,current?'#ffb64266':'#4ce5a255')
    const hex=['ELITE','FORGE','BOSS'].includes(kind)
    if(hex)poly([x-39,y,x-20,y-34,x+20,y-34,x+39,y,x+20,y+34,x-20,y+34],ink,col,4)
    else disk(x,y,35,ink,col,4)
    disk(x,y,28,current?'#70491e':lock?'#125345':'#192f40',col,1)
    if(!current)glyph(kind,x,y,1.04,kind==='ELITE'?'#ff927a':kind==='SHRINE'?gold:lock?colors[0]:kind==='BOSS'?gold:white)
    label(m+'  '+kind,x,y+51,15,col,150,'center',5)
    if(current){
      train(x,y+16,.35+Math.sin(time/290)*.016)
      label('YOU ARE HERE',x,y-54,14,gold,150,'center',4)
    }
    if(lock&&bypass){
      const bx=512,by=346
      box(bx-241,by-23,242,46,'#0d3a33',colors[0],9,2)
      label('LOCKED → '+kind,bx-120,by+1,19,colors[0],221)
      const cut=bypass.kind
      box(bx+16,by-23,219,46,'#351e2c',red,9,2)
      glyph(cut,bx+46,by,.77,muted)
      for(const d of [-1,1])poly([bx+46-d*15,by-14,bx+46+d*15,by+14],'',red,4)
      label(cut+' CUT',bx+147,by+1,17,red,143)
      if(i===5){
        poly([x,by-36,x,by+39],'',colors[0],10)
        poly([x-19,by+18,x+19,by+18,x,by+44],colors[0])
      }
    }
  }
  box(32,548,960,68,ink,gold,8)
  disk(80,582,29,'#493218',gold,3)
  glyph('BOSS',80,582,1.1,gold)
  label('ACT VI BOSS   /   TERMINUS',128,582,20,gold,310,'left')
  label('MILE 60   ·   FINAL STOP',590,582,15,muted)
  button(787,562,185,40,'RETURN [M]','map')
}
import {box,label,grad,poly,glow,disk,button,white,gold,ink,muted,colors,glyph,red} from '../ui/Ink.js'
import {train} from '../ui/Machines.js'
import {numerals as roman,catalog} from '../depth/RunVariance.js'

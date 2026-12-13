export function card(c,x,y,scale=1,angle=0,value=c.value,selected=false,tag=''){
  const color=colors[c.lane]
  at(x,y,scale,angle,()=>{
    if(selected){g.shadowColor=color;g.shadowBlur=22}
    box(-71,-84,142,172,ink,selected?color:'#050916',10,4)
    g.shadowBlur=0
    box(-68,-81,136,163,grad(-80,160,'#fff8de','#fffaec','#eddbaf'),brass,8)
    box(-65,-78,130,31,color,ink,5,2)
    box(-64,-59,128,11,color,'',0)
    label(c.name,17,-62,15,ink,89)
    disk(-51,-64,19,ink,brass,2)
    label(c.cost,-51,-62,41,white,31)
    const panel=c.type==='DRAW'?['#ae8759','#344154']:[['#27c49f','#096659'],['#ffce4a','#d66a15'],['#7964ed','#2738a1']][c.lane]
    box(-63,-43,126,48,grad(-43,48,...panel),ink,4,1.5)
    for(let d of [-1,1])for(let j=0;j<3;j++)poly([d*32,-19,d*59,-37+j*16,d*59,-30+j*16],'#fff6ce45','')
    emblem(c)
    label(value,-34,27,42,ink,49)
    label(c.type,29,22,17,ink,59)
    label(c.ignite?'Overdrive':c.trait|| (c.lane===0?'+4 on Left':'Chain'),29,38,12,'#644429',61)
    box(-64,51,128,27,ink,'',4)
    label(c.type==='DRAW'?'ANY TRACK':tag||(c.lane===0?'LEFT → DEPOT':c.lane===2?'RIGHT → FORGE':'MAINLINE ×2'),0,65,13,color,116)
  })
}
import {box,disk,g,label,grad,at,poly,ink,white,gold,colors} from './Ink.js'
const brass='#d6a14d'
function emblem(c){
  at(0,-19,.79,0,()=>{
    const col=colors[c.lane]
    if(c.trait==='Stun'){
      disk(0,0,26,brass)
      disk(0,0,18,ink)
      for(let d=0;d<6;d++)at(0,0,1,d*Math.PI/3,()=>box(-3,6,6,13,white,'',1))
      disk(0,0,8,col)
      for(const d of [-1,1])box(d*27-5,-14,10,28,col,ink,3,3)
    }else if(!c.lane){
      poly([-26,-20,0,-28,26,-20,22,8,0,29,-22,8],col,ink,4)
      poly([0,-23,18,-17,15,5,0,21],'#188275','')
      poly([-14,-6,0,-12,14,-6,14,2,0,-4,-14,2],white,ink,2)
    }else if(c.type==='DRAW'){
      poly([-5,-29,12,-9,15,-22,24,1,18,17,0,28,-18,18,-24,1,-15,-12,-12,-3], '#f46b30',ink,4)
      poly([0,-8,11,8,0,22,-10,9],gold)
    }else if(c.lane===2){
      for(const a of [-17,8])poly([a-13,-21,a+4,-21,a+23,0,a+4,21,a-13,21,a+4,0],col,ink,4)
    }else{
      at(0,0,1,-.79,()=>{
        box(-6,-8,12,44,brass,ink,3,4)
        box(-24,-23,48,24,col,ink,3,4)
        for(const a of [-22,22])box(a-5,-27,10,32,'#708297',ink,3,4)
        poly([-13,-16,10,-16],'',white,4)
      })
    }
  })
}

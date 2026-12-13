export function card(c,x,y,scale=1,angle=0,value=c.value,selected=false,tag='',big=false){
  const col=colors[c.lane]
  at(x,y,scale,angle,()=>{
    if(selected){g.shadowColor=col;g.shadowBlur=22}
    B(-71,-84,142,172,ink,selected?col:'#050916',10,4);g.shadowBlur=0
    B(-68,-81,136,163,grad(-80,160,'#fff8de','#fffaec','#eddbaf'),brass,8)
    B(-65,-78,130,31,col,ink,5,2);B(-64,-59,128,11,col,'',0)
    L(c.name,-23,-62,big?18:15,ink,85,'left')
    D(-52,-64,17,ink,brass,2);L(c.cost,-52,-63,32,white,26)
    const p=c.type==='DRAW'?['#ae8759','#344154']:[['#27c49f','#096659'],['#ffce4a','#d66a15'],['#7964ed','#2738a1']][c.lane]
    B(-63,-43,126,48,grad(-43,48,...p),ink,4,1.5)
    for(const d of [-1,1])for(let j=0;j<3;j++)P([d*32,-19,d*59,-37+j*16,d*59,-30+j*16],'#fff6ce45','')
    emblem(c);L(value,-34,27,big?48:42,ink,49);L(c.type,29,21,big?20:17,ink,59)
    L(c.ignite?'Overdrive':c.trait||(c.lane===0?'+4 on Left':'Chain'),29,39,big?14:12,'#644429',61)
    B(-64,51,128,27,'#070d1c',big?col:'',4,big?1.5:0)
    L(c.type==='DRAW'?'ANY TRACK':tag||(c.lane===0?'LEFT → DEPOT':c.lane===2?'RIGHT → FORGE':'MAINLINE ×2'),0,65,big?16:13,col,116)
  })
}
import {box,disk,g,label,grad,at,poly,ink,white,gold,colors} from './Ink.js'
const B=box,D=disk,L=label,P=poly,brass='#d6a14d'
function emblem(c){
  at(0,-19,.79,0,()=>{
    const col=colors[c.lane]
    if(c.trait==='Stun'){
      D(0,0,26,brass);D(0,0,18,ink)
      for(let d=0;d<6;d++)at(0,0,1,d*Math.PI/3,()=>B(-3,6,6,13,white,'',1))
      D(0,0,8,col);for(const d of [-1,1])B(d*27-5,-14,10,28,col,ink,3,3)
    }else if(!c.lane){
      P([-26,-20,0,-28,26,-20,22,8,0,29,-22,8],col,ink,4);P([0,-23,18,-17,15,5,0,21],'#188275','')
      P([-14,-6,0,-12,14,-6,14,2,0,-4,-14,2],white,ink,2)
    }else if(c.type==='DRAW'){
      P([-5,-29,12,-9,15,-22,24,1,18,17,0,28,-18,18,-24,1,-15,-12,-12,-3],'#f46b30',ink,4);P([0,-8,11,8,0,22,-10,9],gold)
    }else if(c.lane===2){
      for(const a of [-17,8])P([a-13,-21,a+4,-21,a+23,0,a+4,21,a-13,21,a+4,0],col,ink,4)
    }else{
      at(0,0,1,-.79,()=>{
        B(-6,-8,12,44,brass,ink,3,4);B(-24,-23,48,24,col,ink,3,4)
        for(const a of [-22,22])B(a-5,-27,10,32,'#708297',ink,3,4);P([-13,-16,10,-16],'',white,4)
      })
    }
  })
}

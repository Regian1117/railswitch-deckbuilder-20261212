const B=box,P=poly,D=disk
export function yard(dawn=false){
  B(0,0,1024,640,dawn?grad(0,500,'#442944','#ffa750','#fff0aa','#451e26'):grad(70,310,'#111933','#304877','#8984ac','#293955','#182136'),'',0)
  const mx=dawn?512:375,my=dawn?145:157
  glow(mx,my,154,dawn?'#ffcf64':'#799bf038')
  for(let i=0;i<96;i++)D(i*197%1024,80+i*i%131,i%4?.7:1.5,'#d9f4ff','')
  D(mx,my,dawn?90:42,dawn?'#fff5b6':'#404b6c',dawn?'':'#66759b',1.5)
  for(let i=0;i<13;i++)P([i*93-80,138+i%5*14,i*93+85,135+i%5*14,i*93+12,141+i%5*14],'#ffe6d936','')
  for(let i=-1;i<9;i++){
    const x=i*144+26,y=110+[40,0,74,21,59,10,39,60,15,40][i+1]
    P([x-142,270,x-50,y+43,x-38,y+39,x,y,x+32,y+33,x+40,y+32,x+142,270],dawn?'#904846':'#384e78','#202d50',2)
    P([x,y,x+40,y+36,x+109,253,x+28,y+74,x+17,y+78],dawn?'#713549':'#223153','')
    P([x-73,y+70,x-37,y+36,x,y,x+38,y+33,x+63,y+62,x+23,y+42,x+35,y+61,x,y+15,x-9,y+49,x-14,y+33,x-41,y+65,x-33,y+46],dawn?'#ffd591':'#46526a','')
  }
  for(let j=0;j<2;j++)for(let i=0;i<73;i++){
    const x=i*15,y=187+(i*71%39)+j*21+21*Math.sin(i*.26)
    for(let k=0;k<4;k++)P([x,y+k*13,x-8-k*4,y+24+k*14,x+8+k*4,y+24+k*14],j?'#101b32':'#253558','')
  }
  for(let i=0;i<18;i++){B(i*63,252,48,26,'#11192a','',0);for(let j=0;j<4;j++)B(i*63+6+j*10,257,4,6,j%3?'#f9ac59':'#af643d','',0)}
  for(const x of [14,308,490,744,1010]){
    P([x,283,x,165,x-14,165,x+14,165],'',ink,6);g.beginPath();g.moveTo(x,165);g.quadraticCurveTo(x+88,213,x+182,165);g.strokeStyle=ink;g.lineWidth=2;g.stroke()
    B(x-6,171,12,19,'#ffae39',ink,2);glow(x,180,32,'#ff9814bc')
  }
  B(0,277,1024,135,grad(277,130,'#435069','#242c46','#111627'),'',0)
  for(let i=0;i<3;i++){
    const center=512+(i-1)*347,col=colors[i]
    for(let k=0;k<8;k++){
      const t=(k/7)**1.65,x=512+(center-512)*t,y=277+128*t,b=14+150*t
      P([x-b,y,x+b,y],'',ink,4+t*11);P([x-b,y-2,x+b,y-2],'','#645560',2+t*4)
    }
    for(const d of [-1,1]){const a=512+d*8,b=center+132*d;P([a,277,b-10,410,b+10,410],'#879aaa',ink,3);P([a,277,b,410],'',col,3)}
    glow(center,372,96,col+'59')
  }
}
import {box,poly,grad,ink,g,glow,colors,disk} from './Ink.js'

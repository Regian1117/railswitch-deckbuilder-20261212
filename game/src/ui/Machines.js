export function train(x,y,scale=1){
  at(x,y,scale,0,()=>{
    box(-126,-39,236,31,steel,ink,6,4)
    for(const a of [-92,-28,35,89])wheel(a,-13,a===89?20:29)
    poly([-101,-14,34,-5,89,-13],'',ink,11)
    poly([-101,-14,34,-5,89,-13],'',brass,6)
    poly([-126,-37,-115,-95,-61,-104,35,-94,102,-58,86,-30],steel,ink,5)
    poly([-114,-85,-65,-95,-9,-86,-16,-47,-121,-47],'#202d44')
    for(let i=0;i<4;i++)poly([-104+i*13,-78,-109+i*13,-54],'',brass,5)
    poly([-91,-88,-83,-137,-23,-145,25,-117,46,-72],grad(-140,70,'#637ca1','#263953'))
    poly([-80,-92,-74,-128,-33,-135,-9,-94], '#ffbc51')
    poly([-106,-131,-85,-149,-24,-155,12,-143,6,-134,-72,-131],burg,ink,4)
    poly([-96,-143,-24,-153,10,-142],'','#ffcf77',4)
    glow(50,-87,69,'#ffad452e')
    // Hood, visor and lamp arm above the beveled side armor.
    poly([-56,-78,-47,-108,-57,-120,-37,-138,-10,-135,4,-113,-2,-99,16,-74], '#25656e',ink,4)
    poly([-36,-112,-19,-129,-5,-122,0,-111,-12,-99,-28,-100],ink)
    poly([-23,-115,-5,-118,-9,-112,-20,-110],gold,'')
    poly([-48,-99,-11,-102,9,-94,-28,-89],burg)
    poly([-21,-88,7,-81,33,-112],'',ink,18)
    poly([-21,-88,7,-81,33,-112],'','#488088',10)
    disk(33,-112,8,brass)
    poly([33,-112,50,-112,50,-99],'',ink,4)
    poly([-57,-79,49,-76,93,-53,62,-29,-41,-30],grad(-80,54,'#9ab0bf','#3a506b','#223047'),ink,4)
    poly([-44,-72,43,-69,73,-55],'','#f7d493',4)
    for(const a of [-38,24]){wheel(a,-54,21);disk(a,-54,9,brass)}
    lamp(50,-87,1.04)
    box(-124,-45,219,17,burg,ink,3,4)
    for(let a=-115;a<86;a+=17)disk(a,-36,2.4,gold,ink,1)
    poly([86,-42,111,-37,139,6,71,6],burg,ink,4)
    for(let k=0;k<4;k++)poly([87+k*7,-30,81+k*15,2],'',brass,4)
    disk(91,-55,29,steel,ink,4)
    disk(91,-55,22,brass)
    disk(91,-55,15,'#ff9022')
    glow(91,-55,51,'#ffb51b');disk(91,-55,10,'#fffbc8','')
    poly([105,-64,259,-94,258,-30,104,-48],'#ffdd7830','')
    for(const a of [-112,63])lamp(a,-31,.62)
  })
}
import {box,poly,grad,ink,gold,glow,disk,at,white,colors} from './Ink.js'
const steel='#536b89',brass='#efa644',burg='#bc4036'
function wheel(x,y,r){
  disk(x,y,r,steel,ink,4);disk(x,y,r*.77,'#27334a',brass,2)
  at(x,y,1,0,()=>{for(let i=0;i<8;i++)at(0,0,1,i*Math.PI/4,()=>poly([0,0,r*.71,0],'',steel,4))})
  disk(x,y,r*.3,brass)
}
export function lamp(x,y,s){
  at(x,y,s,0,()=>{
    box(-12,-15,24,32,'#ff9628',ink,4,4)
    box(-6,-12,12,25,'#fff5af','')
    poly([-16,-14,0,-29,16,-14],brass)
    box(-14,13,28,7,brass,ink,2)
    glow(0,0,50,'#ffab3266')
  })
}
export function lancer(x,y,s=1,tint=burg){
  at(x,y,s,0,()=>{
    for(const d of [-1,1]){
      const a=d*33
      poly([0,-52,a,-32,a+d*6,-6],'',ink,20)
      poly([0,-52,a,-32,a+d*6,-6],'',brass,11)
      disk(a,-32,12,steel);disk(a,-32,5,brass)
      box(a-18,-14,32,15,steel,ink,4,3)
    }
    poly([1,-99,73,-115,50,-96,88,-90,17,-79],tint)
    poly([-39,-87,18,-99,42,-66,12,-39,-16,-39],steel,ink,4)
    poly([-36,-85,15,-93,28,-79,-8,-66],brass)
    disk(-5,-63,15,tint);disk(-5,-63,7,gold)
    for(const d of [-1,1]){
      const a=d*39
      poly([a,-84,a+d*15,-57,a-16,-47],'',ink,19)
      poly([a,-84,a+d*15,-57,a-16,-47],'',steel,10)
      disk(a,-83,18,tint,ink,4);disk(a,-83,10,brass);disk(a,-83,4,steel)
    }
    poly([-31,-107,-38,-134,-17,-123,26,-132,10,-113],tint)
    box(-36,-117,49,34,steel,ink,9,4)
    poly([-46,-103,10,-108,6,-92,-37,-90],ink)
    poly([-37,-100,-8,-99,-29,-94],gold,'')
    poly([-37,-111,-15,-118,8,-114],'','#ffca72',3)
    poly([-32,-134,-18,-124,26,-132],'','#ffb651',2)
    poly([-111,-29,88,-74],'',ink,11);poly([-111,-29,88,-74],'',brass,5)
    poly([-154,-18,-99,-49,-81,-34,-92,-21],'#dde7f0')
    poly([-147,-21,-86,-36,-93,-24],redSteel,'')
    for(const a of [-51,32])disk(a,-54-a*.22,10,steel)
  })
}
const redSteel='#db4a34'
export function viaduct(x,y,s,phase,broken=false){
  at(x,y,s,0,()=>{
    const hot=phase===2?'#ff6028':colors[2]
    for(const d of [-1,1]){
      at(d*(broken?114:72),-62,1,d*(broken?.7:.21),()=>{
        box(-23,-33,46,88,steel,ink,8,5)
        for(let k=0;k<4;k++)box(-26,-10+k*14,52,8,brass,ink,2)
        wheel(0,-40,32)
        disk(0,-40,10,hot)
      })
    }
    poly([-70,-96,-41,-119,41,-119,70,-96,46,-9,-46,-9],steel,ink,5)
    for(let i=-2;i<=2;i++)box(i*19-6,-66,12,46,hot,ink,4,3)
    wheel(0,-52,29)
    glow(0,-52,51,hot+'99')
    at(broken?-18:0,-103,1,broken?-.31:0,()=>{
      box(-43,-24,86,58,'#272840',ink,10,5)
      poly([-38,-4,-7,3,-11,13,-32,8],hot)
      poly([38,-4,7,3,11,13,32,8],hot)
      poly([-47,-10,-55,-42,-22,-25,0,-47,22,-25,55,-42,47,-10],brass,ink,4)
      for(let j=-2;j<=2;j++)disk(j*14,24,4,gold,ink,1)
    })
    if(broken)poly([0,-143,-16,-104,8,-93,-9,-71,21,-55,9,-28],'',ink,6)
  })
}
export function phantom(x,y,s=1,tilt=0,tint='#7865c5'){
  at(x,y,s,tilt,()=>{
    glow(0,-60,100,'#68c7ff55')
    poly([-38,-83,30,-93,51,-50,78,-30,55,-30,86,-5,38,-17,48,0,6,-20,-14,-6,-7,-38,-45,-20,-27,-56],tint,ink,4)
    poly([-23,-66,22,-72,49,-29,21,-40,30,-17,-3,-35], '#292447')
    for(let i=0;i<3;i++)poly([-12,-62+i*11,5,-55+i*11,23,-62+i*11],'',brass,4)
    poly([-47,-84,-35,-114,-9,-134,30,-121,46,-80,18,-68,-14,-71],tint,ink,4)
    poly([-36,-86,-15,-112,7,-109,19,-84,2,-72,-21,-72],ink)
    for(const a of [-20,1])disk(a,-91,5,colors[2],'')
    poly([-35,-114,-9,-134,27,-122],'','#ffce83',3)
    for(const d of [-1,1]){
      const a=34*d
      poly([a,-73,57*d,-54,74*d,-76],'',ink,14)
      poly([a,-73,57*d,-54,74*d,-76],'',brass,6)
      disk(a,-73,10,brass);disk(57*d,-54,7,steel)
      disk(74*d,-76,8,steel)
    }
    poly([-74,-74,-74,-44],'',ink,4);lamp(-74,-38,1.15)
  })
}

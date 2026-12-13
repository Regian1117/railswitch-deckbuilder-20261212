export function box(x,y,w,h,fill,edge='',r=6,lw=2){
  g.beginPath();g.roundRect(x,y,w,h,r);paint(fill,edge,lw)
}
export const canvas=document.querySelector('canvas'),g=canvas.getContext('2d')
export const ink='#090f20',white='#fff4d6',gold='#ffbf48',muted='#a9bfd2',red='#ff7057'
export const colors=['#54efad',gold,'#5eeafa']
export function paint(fill,edge,lw){
  if(fill){g.fillStyle=fill;g.fill()}
  if(edge){g.strokeStyle=edge;g.lineWidth=lw;g.stroke()}
}
export function poly(points,fill,edge=ink,lw=3){
  g.beginPath();g.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
  if(fill)g.closePath()
  paint(fill,edge,lw)
}
export function disk(x,y,r,fill,edge=ink,lw=3){
  g.beginPath();g.arc(x,y,r,0,7);paint(fill,edge,lw)
}
export function label(str,x,y,size=14,color=white,max=1024,align='center',outline=0){
  g.font='900 '+size+'px Arial, sans-serif';g.textAlign=align;g.textBaseline='middle'
  if(outline){g.strokeStyle=ink;g.lineWidth=outline;g.strokeText(str,x,y,max)}
  g.fillStyle=color;g.fillText(str,x,y,max)
}
export function grad(y,h,...stops){
  const f=g.createLinearGradient(0,y,0,y+h)
  stops.forEach((c,i)=>f.addColorStop(i/(stops.length-1),c))
  return f
}
export function glow(x,y,r,color){
  const f=g.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,color);f.addColorStop(1,color.slice(0,7)+'00')
  disk(x,y,r,f,'')
}
export function at(x,y,scale,angle,fn){
  g.save();g.translate(x,y);g.scale(scale,scale);g.rotate(angle);fn();g.restore()
}
export const zones=[]
export function glyph(kind,x,y,size=1,col=gold){
  at(x,y,size,0,()=>{
    const sword=()=>{
      poly([-5,7,-5,-14,0,-22,5,-14,5,7],col,ink,2)
      poly([0,-14,0,6],'',white,2)
      box(-3,7,6,13,gold,ink,1)
      box(-11,5,22,5,gold,ink,1)
    }
    if(kind==='SWORD'||kind==='BATTLE'){
      at(0,0,1,.74,sword)
      if(kind==='BATTLE')at(0,0,1,-.74,sword)
    }else if(kind==='BOLT'){
      poly([-4,-20,14,-20,3,-4,14,-4,-11,22,-5,4,-16,4],col,ink,2)
    }else if(kind==='LOCK'){
      disk(0,-6,11,ink,col,5)
      box(-16,-4,32,23,col,ink,4,3);disk(0,5,4,ink,'')
      box(-2,6,4,8,ink,'',1)
    }else if(kind==='MINE'){
      for(let j=0;j<4;j++)at(0,0,1,j*Math.PI/4,()=>poly([-21,0,21,0],'',col,5))
      disk(0,0,15,'#6329a7',ink,3);disk(0,0,10,'#8b43cc',col,3)
      disk(-2,-2,5,white,'')
    }else if(kind==='FORGE'){
      poly([-23,-13,22,-13,15,-3,6,0,7,8,17,12,17,17,-16,17,-16,12,-8,8,-6,0,-16,-3],col)
      poly([-16,-9,16,-9],'',white,2)
    }else if(kind==='DEPOT'){
      at(0,0,1,.73,()=>{
        box(-5,-9,10,30,col,ink,4)
        poly([-10,-7,-10,-18,-4,-22,-4,-12,4,-12,4,-22,10,-18,10,-7,4,-2,-4,-2],col,ink,2)
        disk(0,15,2,ink,'')
      })
    }else if(kind==='SHRINE'){
      poly([-18,4,-13,-11,-8,-5,1,-23,10,-8,15,-12,18,5,10,14,-11,14],col)
      poly([-8,10,1,-6,8,10],white,'')
      box(-20,13,40,6,col,ink,2)
    }else if(kind==='ELITE'){
      disk(0,-4,17,col)
      box(-10,5,20,13,col,'',2)
      for(const d of [-1,1]){disk(7*d,-3,5,ink,'');box(4*d-1,11,3,7,ink,'',0)}
    }else if(kind==='BOSS'){
      poly([-21,-13,-10,-4,0,-21,10,-4,21,-13,17,14,-17,14],col)
      box(-18,12,36,6,col,ink,1);disk(0,3,4,ink,'')
    }else if(kind==='FLAG'){
      poly([-12,18,-12,-18],'',col,5)
      poly([-10,-17,18,-17,9,-7,18,3,-10,3],col,'')
    }else{
      poly([0,-21,18,0,0,21,-18,0],col)
      disk(0,0,6,ink,'')
    }
  })
}
export function relic(x,y,i,r=10){
  const col=[gold,colors[2],colors[0],'#c69bff',red][i%5]
  disk(x,y,r,ink,col,1.7)
  glyph(['FLAG','BOLT','EVENT','MINE','SHRINE'][i%5],x,y,r/26,col)
}
export function zone(x,y,w,h,action,id=0){zones.push({x,y,w,h,action,id})}
export function button(x,y,w,h,str,action,id=0,color=gold,hot=false){
  box(x,y,w,h,hot?color:'#152638',color,6,1.6)
  label(str,x+w/2,y+h/2+1,Math.min(17,h*.53),hot?ink:color,w-12)
  zone(x,y,w,h,action,id)
}

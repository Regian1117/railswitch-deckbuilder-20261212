export function box(x,y,w,h,f,e='',r=6,lw=2){g.beginPath();g.roundRect(x,y,w,h,r);paint(f,e,lw)}
export const canvas=document.querySelector('canvas'),g=canvas.getContext('2d')
export const ink='#090f20',white='#fff4d6',gold='#ffbf48',muted='#a9bfd2',red='#ff7057',colors=['#54efad',gold,'#5eeafa'],zones=[]
export function paint(f,e,lw){if(f){g.fillStyle=f;g.fill()}if(e){g.strokeStyle=e;g.lineWidth=lw;g.stroke()}}
export function poly(pts,f,e=ink,lw=3){
  g.beginPath();g.moveTo(pts[0],pts[1])
  for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1])
  if(f)g.closePath();paint(f,e,lw)
}
export function disk(x,y,r,f,e=ink,lw=3){g.beginPath();g.arc(x,y,r,0,7);paint(f,e,lw)}
export function label(s,x,y,sz=14,col=white,max=1024,al='center',out=0){
  g.font='900 '+sz+'px Arial, sans-serif';g.textAlign=al;g.textBaseline='middle'
  if(out){g.strokeStyle=ink;g.lineWidth=out;g.strokeText(s,x,y,max)}
  g.fillStyle=col;g.fillText(s,x,y,max)
}
export function grad(y,h,...st){
  const f=g.createLinearGradient(0,y,0,y+h)
  st.forEach((c,i)=>f.addColorStop(i/(st.length-1),c));return f
}
export function glow(x,y,r,c){
  const f=g.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,c);f.addColorStop(1,c.slice(0,7)+'00');disk(x,y,r,f,'')
}
export function at(x,y,sc,ang,fn){g.save();g.translate(x,y);g.scale(sc,sc);g.rotate(ang);fn();g.restore()}
export function glyph(k,x,y,sz=1,col=gold){
  at(x,y,sz,0,()=>{
    const sw=()=>{poly([-5,7,-5,-14,0,-22,5,-14,5,7],col,ink,2);poly([0,-14,0,6],'',white,2);box(-3,7,6,13,gold,ink,1);box(-11,5,22,5,gold,ink,1)}
    if(k==='SWORD'||k==='BATTLE'){at(0,0,1,.74,sw);if(k==='BATTLE')at(0,0,1,-.74,sw)}
    else if(k==='BOLT')poly([-4,-20,14,-20,3,-4,14,-4,-11,22,-5,4,-16,4],col,ink,2)
    else if(k==='LOCK'){disk(0,-6,11,ink,col,5);box(-16,-4,32,23,col,ink,4,3);disk(0,5,4,ink,'');box(-2,6,4,8,ink,'',1)}
    else if(k==='MINE'){
      for(let j=0;j<4;j++)at(0,0,1,j*Math.PI/4,()=>poly([-21,0,21,0],'',col,5))
      disk(0,0,15,'#6329a7',ink,3);disk(0,0,10,'#8b43cc',col,3);disk(-2,-2,5,white,'')
    }else if(k==='FORGE'){poly([-23,-13,22,-13,15,-3,6,0,7,8,17,12,17,17,-16,17,-16,12,-8,8,-6,0,-16,-3],col);poly([-16,-9,16,-9],'',white,2)}
    else if(k==='DEPOT')at(0,0,1,.73,()=>{box(-5,-9,10,30,col,ink,4);poly([-10,-7,-10,-18,-4,-22,-4,-12,4,-12,4,-22,10,-18,10,-7,4,-2,-4,-2],col,ink,2);disk(0,15,2,ink,'')})
    else if(k==='SHRINE'){poly([-18,4,-13,-11,-8,-5,1,-23,10,-8,15,-12,18,5,10,14,-11,14],col);poly([-8,10,1,-6,8,10],white,'');box(-20,13,40,6,col,ink,2)}
    else if(k==='ELITE'){disk(0,-4,17,col);box(-10,5,20,13,col,'',2);for(const d of [-1,1]){disk(7*d,-3,5,ink,'');box(4*d-1,11,3,7,ink,'',0)}}
    else if(k==='BOSS'){poly([-21,-13,-10,-4,0,-21,10,-4,21,-13,17,14,-17,14],col);box(-18,12,36,6,col,ink,1);disk(0,3,4,ink,'')}
    else if(k==='FLAG'){poly([-12,18,-12,-18],'',col,5);poly([-10,-17,18,-17,9,-7,18,3,-10,3],col,'')}
    else{poly([0,-21,18,0,0,21,-18,0],col);disk(0,0,6,ink,'')}
  })
}
export function relic(x,y,i,r=10){const c=[gold,colors[2],colors[0],'#c69bff',red][i%5];disk(x,y,r,ink,c,1.7);glyph(['FLAG','BOLT','EVENT','MINE','SHRINE'][i%5],x,y,r/26,c)}
export function zone(x,y,w,h,a,id=0){zones.push({x,y,w,h,action:a,id})}
export function button(x,y,w,h,str,a,id=0,col=gold,hot=false){
  box(x,y,w,h,hot?col:'#152638',col,6,1.6);label(str,x+w/2,y+h/2+1,Math.min(22,h*.48),hot?ink:col,w-12);zone(x,y,w,h,a,id)
}

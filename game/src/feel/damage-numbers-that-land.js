export function impact(k,x,y,v,dead,t,od){
  const {at,glow,poly,label,white,gold,ink,g}=k
  g.save();g.globalAlpha*=fade(t)
  at(x,y-14*t,1+.06*Math.sin(t*6),-.12,()=>{
    glow(0,0,110,'#ff9531')
    for(let j=0;j<2;j++)poly(star(j),j?'#ffed87':'#ff672d',j?'':ink,3)
    label('-'+v,0,-4,46,white,92,'center',7)
    if(od||dead)label(od?'OVERDRIVE!':'DERAILED!',0,25,18,gold,129,'center',5)
    if(dead&&t>.32)label('KO!',60,-30-(t-.32)*32,23,white,64,'center',5)
  })
  g.restore()
}
export function shield(k,blk,t){
  if(!blk||t>.78)return
  const {at,poly,glow,label,ink,white,colors,g}=k,sc=.8+.26*Math.sin(Math.min(1,t*4)*Math.PI)
  g.save();g.globalAlpha*=fade(t/.78)
  at(244,224-23*t,sc,0,()=>{
    glow(0,0,69,'#47e8bd')
    poly([-31,-26,0,-34,31,-26,26,13,0,35,-26,13],ink,colors[0],4)
    label('+'+blk,0,-7,23,white,50)
    label('BLOCK',0,12,12,colors[0],42)
  })
  g.restore()
}
function star(layer){
  const pts=[]
  for(let i=0;i<32;i++){
    const out=58+17*Math.sin(i*37),r=(i%2?35:out)*(1-layer*.26),a=i*Math.PI/16
    pts.push(Math.cos(a)*r*1.42,Math.sin(a)*r*.84)
  }
  return pts
}
export function fade(t){
  return t<=.6?1:Math.max(0,(1-t)/.4)
}

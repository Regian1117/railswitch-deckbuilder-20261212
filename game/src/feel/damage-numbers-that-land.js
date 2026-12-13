export function impact(inkKit,x,y,value,dead,t,overdrive){
  const {at,glow,poly,label,white,gold,ink,g}=inkKit
  g.save()
  g.globalAlpha*=fade(t)
  at(x,y-14*t,1+.06*Math.sin(t*6),-.12,()=>{
    glow(0,0,110,'#ff9531')
    for(let j=0;j<2;j++){
      const points=star(j)
      poly(points,j?'#ffed87':'#ff672d',j?'':ink,3)
    }
    label('-'+value,0,-4,46,white,92,'center',7)
    if(overdrive||dead){
      const title=overdrive?'OVERDRIVE!':'DERAILED!'
      label(title,0,25,18,gold,129,'center',5)
    }
    // Delay the KO tag until the damage number has landed.
    const landed=t>.32
    if(dead&&landed){
      const lift=(t-.32)*32
      label('KO!',60,-30-lift,23,white,64,'center',5)
    }
  })
  g.restore()
}

export function shield(inkKit,block,t){
  if(!block||t>.78)return
  const {at,poly,glow,label,ink,white,colors,g}=inkKit
  const scale=.8+.26*Math.sin(Math.min(1,t*4)*Math.PI)
  g.save()
  g.globalAlpha*=fade(t/.78)
  at(244,224-23*t,scale,0,()=>{
    glow(0,0,69,'#47e8bd')
    poly([-31,-26,0,-34,31,-26,26,13,0,35,-26,13],ink,colors[0],4)
    label('+'+block,0,-7,23,white,50)
    label('BLOCK',0,12,12,colors[0],42)
  })
  g.restore()
}

function star(layer){
  const points=[]
  for(let i=0;i<32;i++){
    const outer=58+17*Math.sin(i*37)
    const radius=(i%2?35:outer)*(1-layer*.26)
    const angle=i*Math.PI/16
    points.push(Math.cos(angle)*radius*1.42,Math.sin(angle)*radius*.84)
  }
  return points
}

function fade(t){
  if(t<=.6)return 1
  return Math.max(0,(1-t)/.4)
}

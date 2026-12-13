export function lift(view,index,selected){
  const hover=view.hover
  const goal=selected===index?19:hover?.action==='card'&&hover.id===index?11:0
  view.springs??=new Map()
  if(!view.springs.has(index)){
    view.springs.set(index,{y:0,speed:0,time:view.time})
  }
  const spring=view.springs.get(index)
  let dt=Math.min(.08,(view.time-spring.time)/1000)
  spring.time=view.time
  while(dt>0){
    const step=Math.min(dt,1/120)
    const force=580*(goal-spring.y)-38*spring.speed
    spring.speed+=force*step
    spring.y+=spring.speed*step
    dt-=step
  }
  return spring.y
}

export function snap(g,from,to,target,t,enemy){
  const path=[
    [from,438,from,385,from,370,to,364]
  ]
  if(enemy)path.push([to,364,to-195,208,target-213,137,target,220])
  g.save()
  g.beginPath()
  g.moveTo(from,438)
  for(const curve of path)g.bezierCurveTo(...curve.slice(2))
  g.lineCap='round'
  g.shadowColor='#ff9200'
  g.shadowBlur=12
  g.strokeStyle='#ff8f164c'
  g.lineWidth=14
  g.stroke()
  g.setLineDash([12,12])
  g.lineDashOffset=-t*172
  g.strokeStyle='#ffac22'
  g.lineWidth=7
  g.stroke()
  g.strokeStyle='#fff4a6'
  g.lineWidth=3
  g.stroke()
  const progress=Math.min(.999,t*3)*path.length
  const curve=path[Math.floor(progress)]
  const u=progress%1
  const x=cubic(curve,0,u),y=cubic(curve,1,u)
  g.beginPath()
  g.arc(x,y,5,0,2*Math.PI)
  g.fillStyle='#fffbe0'
  g.fill()
  g.restore()
}

function cubic(points,i,u){
  const v=1-u
  return v*v*v*points[i]+3*v*v*u*points[i+2]+
    3*v*u*u*points[i+4]+u*u*u*points[i+6]
}

export function lift(view,idx,sel){
  const hv=view.hover,goal=sel===idx?19:hv?.action==='card'&&hv.id===idx?11:0
  view.springs??=new Map()
  if(!view.springs.has(idx))view.springs.set(idx,{y:0,speed:0,time:view.time})
  const sp=view.springs.get(idx);let dt=Math.min(.08,(view.time-sp.time)/1000);sp.time=view.time
  while(dt>0){
    const st=Math.min(dt,1/120),f=580*(goal-sp.y)-38*sp.speed
    sp.speed+=f*st;sp.y+=sp.speed*st;dt-=st
  }
  return sp.y
}
export function snap(g,from,to,tgt,t,en){
  const p=[[from,438,from,385,from,370,to,364]]
  if(en)p.push([to,364,to-195,208,tgt-213,137,tgt,220])
  g.save();g.beginPath();g.moveTo(from,438)
  for(const c of p)g.bezierCurveTo(...c.slice(2))
  g.lineCap='round';g.shadowColor='#ff9200';g.shadowBlur=12
  g.strokeStyle='#ff8f164c';g.lineWidth=14;g.stroke()
  g.setLineDash([12,12]);g.lineDashOffset=-t*172
  g.strokeStyle='#ffac22';g.lineWidth=7;g.stroke()
  g.strokeStyle='#fff4a6';g.lineWidth=3;g.stroke()
  const pr=Math.min(.999,t*3)*p.length,cv=p[Math.floor(pr)],u=pr%1
  const x=cubic(cv,0,u),y=cubic(cv,1,u)
  g.beginPath();g.arc(x,y,5,0,2*Math.PI);g.fillStyle='#fffbe0';g.fill();g.restore()
}
export function cubic(pts,i,u){
  const v=1-u
  return v*v*v*pts[i]+3*v*v*u*pts[i+2]+3*v*u*u*pts[i+4]+u*u*u*pts[i+6]
}

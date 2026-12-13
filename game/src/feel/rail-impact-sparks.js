export function railSparks(g,fx,t){
  if(!fx||t>=.85)return
  const x=169+343*fx.lane
  const count=fx.overdrive?32:fx.damage?18:10
  const seed=fx.c.id*17+fx.lane*11+fx.target
  g.save()
  g.lineCap='round'
  for(let i=0;i<count;i++){
    const k=seed+i*37
    const age=t-sample(k)*.09
    if(age<0)continue
    const type=i%5
    const side=i%2?1:-1
    const speed=48+sample(k+1)*137
    const dx=speed*side
    const origin=x+side*sample(k+2)*48
    const px=origin+dx*age
    const py=341-(44+sample(k+3)*122)*age
    g.globalAlpha=Math.max(0,1-age/.76)
    if(type===0){
      dust(g,px,341-age*29,age)
    }else if(type===1){
      ember(g,px,py,age)
    }else{
      const y=py+210*age*age
      if(y>342)continue
      g.beginPath()
      g.moveTo(px,y)
      g.lineTo(px-dx*.05,y+4-age*14)
      g.lineWidth=type===2?3:2
      g.strokeStyle=type===2?'#ff9938':'#ffe58c'
      g.stroke()
    }
  }
  g.restore()
}

function dust(g,x,y,t){
  g.beginPath()
  g.arc(x,y,3+t*14,0,Math.PI*2)
  g.fillStyle='#d7ba8766'
  g.fill()
}

function ember(g,x,y,t){
  g.beginPath()
  g.arc(x+6*Math.sin(t*19),y,2,0,Math.PI*2)
  g.fillStyle='#ffb13e'
  g.fill()
}

// Sample by particle index so replay never advances the deck RNG.
function sample(index){
  const n=Math.sin((index+1)*91.73)*43758.5453
  return n-Math.floor(n)
}

export function impactClock(now,start,fx){
  if(!fx)return 1
  const elapsed=Math.max(0,now-start)
  const freeze=freezeFrames(fx)*FRAME
  const contact=CONTACT*DURATION
  if(elapsed<contact)return elapsed/DURATION
  if(elapsed<contact+freeze)return CONTACT
  return Math.min(1,(elapsed-freeze)/DURATION)
}

export function freezeFrames(fx){
  if(fx.overdrive)return 5
  if(fx.ko)return 4
  if(fx.damage>=20)return 3
  if(fx.damage)return 2
  return fx.block?1:0
}

export function recoil(fx,t){
  if(!fx||t>=.56)return rest
  const strength=magnitude(fx)
  const direction=fx.lane===0?-1:1
  const elapsed=Math.max(0,t-CONTACT)
  const falloff=Math.exp(-elapsed*10)
  const push=Math.sin(elapsed*32)*falloff
  const shake=oscillation(t,strength)
  return {
    x:direction*(shake+push*strength*.65),
    y:Math.sin(t*72)*strength*.3*falloff,
    kick:strength*push*1.7
  }
}

function oscillation(t,strength){
  const duration=.24+strength*.012
  if(t>=duration)return 0
  const remaining=1-t/duration
  return Math.sin(88*t)*strength*remaining*remaining
}

function magnitude(fx){
  const weight=fx.damage||fx.block*.55||0
  const base=Math.sqrt(weight)*.94
  const accent=fx.overdrive?2:fx.ko?1:0
  return Math.min(8,base+accent)
}

const rest={
  x:0,
  y:0,
  kick:0
}
const FRAME=1000/60
const DURATION=700
const CONTACT=.12

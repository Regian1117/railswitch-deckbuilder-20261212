export function viaductFoes(){
  return viaduct
}
const m=(move,v)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v}
const f=(name,hull,power,actions,armor=0)=>({
  name,hull,power,...(armor?{armor}:{}),actions,
})
export const viaduct=[
f('CABLE THIEF',23,7,
  [m('mine',0),m('double',2),m('guard',6)]),
f('TOLL COLLECTOR',32,6,
  [m('lock',1),m('jam',2),m('attack',5)],2),
f('SPAN MOTH',21,5,
  [m('triple',1),m('hex'),m('mine',2)]),
f('ARCH SENTINEL',34,7,
  [m('guard',12),m('blockade',0),m('double',3)],6),
f('ROPE WALKER',26,6,
  [m('double',3),m('lock',2),m('jam',1)]),
f('GLASS DIVER',24,8,
  [m('attack',5),m('mine',1),m('guard',4)]),
f('PYLON CRAB',31,5,
  [m('blockade',1),m('guard',10),m('triple',2)],4),
f('BELL KEEPER',27,7,
  [m('hex'),m('double',2),m('lock',0)]),
]
export function viaductCount(){return viaduct.length}

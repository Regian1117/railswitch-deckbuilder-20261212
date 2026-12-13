export function foothillFoes(){
  return foothill
}
const m=(move,v)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v}
const f=(name,hull,power,actions,armor=0)=>({
  name,hull,power,...(armor?{armor}:{}),actions,
})
export const foothill=[
f('SWITCH-LANCER',26,6,
  [m('lock',1),m('guard',8),m('attack',4)]),
f('SIGNAL-PHANTOM',22,5,
  [m('mine',2),m('hex'),m('attack',2)]),
f('RIFT JACKAL',24,6,
  [m('double',2),m('attack',1),m('guard',5)]),
f('CRAG HAUNT',28,5,
  [m('blockade',0),m('guard',7),m('double',1)],3),
f('ICE DRONE',21,5,
  [m('mine',1),m('jam',0),m('attack',3)]),
f('GULLY JUDGE',30,7,
  [m('guard',9),m('lock',2),m('attack',2)]),
f('VAULT JACKAL',25,5,
  [m('double',1),m('mine',0),m('hex')]),
f('STORM HAUNT',23,6,
  [m('jam',1),m('guard',6),m('lock',0)]),
]
export function foothillCount(){return foothill.length}

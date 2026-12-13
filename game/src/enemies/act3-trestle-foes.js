export function trestleFoes(){
  return trestle
}
const m=(move,v)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v}
const f=(name,hull,power,actions,armor=0)=>({
  name,hull,power,...(armor?{armor}:{}),actions,
})
export const trestle=[
f('CEDAR WOLF',28,8,
  [m('double',4),m('attack',3),m('mine',2)]),
f('RIVET CROW',23,7,
  [m('jam',3),m('triple',2),m('lock',1)]),
f('WOODEN GIANT',36,8,
  [m('guard',14),m('blockade',2),m('attack',6)],7),
f('SAWTOOTH',26,6,
  [m('triple',3),m('mine',0),m('double',2)]),
f('TAR PHANTOM',25,7,
  [m('mine',1),m('hex'),m('jam',0)]),
f('BEAM BEETLE',33,6,
  [m('blockade',0),m('double',4),m('guard',13)],5),
f('SCAFFOLD FOX',27,8,
  [m('lock',2),m('attack',4),m('hex')]),
f('ASH PORTER',31,7,
  [m('guard',8),m('jam',4),m('mine',2)],3),
]
export function trestleCount(){return trestle.length}

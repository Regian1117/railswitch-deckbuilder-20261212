export function tunnelFoes(){
  return tunnel
}
const m=(move,v)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v}
const f=(name,hull,power,actions,armor=0)=>({
  name,hull,power,...(armor?{armor}:{}),actions,
})
export const tunnel=[
f('BORE WORM',32,8,
  [m('mine',2),m('triple',3),m('jam',3)],3),
f('PIT CANARY',24,6,
  [m('hex'),m('lock',1),m('double',5)]),
f('BLIND MINER',29,8,
  [m('jam',5),m('mine',0),m('attack',6)],2),
f('BASALT OX',38,9,
  [m('blockade',1),m('guard',16),m('double',4)],8),
f('SOOT BAT',23,7,
  [m('triple',4),m('hex'),m('lock',0)]),
f('COAL HOUND',30,9,
  [m('double',3),m('mine',1),m('attack',4)]),
f('LAMP SNUFFER',26,8,
  [m('lock',2),m('jam',0),m('triple',3)]),
f('DRILL MOLE',35,7,
  [m('guard',13),m('double',5),m('blockade',2)],6),
]
export function tunnelCount(){return tunnel.length}

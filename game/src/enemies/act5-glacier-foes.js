export function glacierFoes(){
  return glacier
}
const m=(move,v)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v}
const f=(name,hull,power,actions,armor=0)=>({
  name,hull,power,...(armor?{armor}:{}),actions,
})
export const glacier=[
f('RIME STAG',31,9,
  [m('lock',0),m('double',6),m('mine',1)],4),
f('CREVASSE EEL',26,8,
  [m('mine',2),m('jam',1),m('triple',4)]),
f('WHITEOUT',29,7,
  [m('hex'),m('blockade',1),m('attack',8)]),
f('CRYSTAL YAK',40,9,
  [m('guard',18),m('double',5),m('lock',2)],9),
f('SHARD KITE',25,8,
  [m('triple',5),m('mine',0),m('guard',10)]),
f('FLOE RUNNER',30,9,
  [m('double',4),m('jam',2),m('mine',1)],3),
f('SNOW BINDER',33,8,
  [m('blockade',2),m('hex'),m('triple',4)],5),
f('ICICLE CHOIR',28,7,
  [m('jam',5),m('lock',1),m('double',7)],2),
]
export function glacierCount(){return glacier.length}

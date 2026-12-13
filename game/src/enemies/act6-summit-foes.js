export function summitFoes(){
  return summit
}
const m=(move,v)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v}
const f=(name,hull,power,actions,armor=0)=>({
  name,hull,power,...(armor?{armor}:{}),actions,
})
export const summit=[
f('ALTITUDE HAWK',27,9,
  [m('triple',6),m('lock',1),m('jam',3)]),
f('PEAK INSPECTOR',35,10,
  [m('lock',2),m('guard',16),m('double',6)],5),
f('CROWN COURIER',30,8,
  [m('mine',0),m('triple',5),m('hex')],3),
f('THUNDER GOAT',36,10,
  [m('double',6),m('blockade',0),m('attack',7)],6),
f('SKY WRAITH',29,9,
  [m('hex'),m('mine',1),m('jam',4)]),
f('SUMMIT SENTRY',41,9,
  [m('guard',20),m('lock',0),m('triple',6)],10),
f('LAST STOKER',34,10,
  [m('jam',0),m('double',6),m('mine',2)],4),
f('AURORA LYNX',32,9,
  [m('mine',1),m('attack',7),m('double',5)],2),
]
export function summitCount(){return summit.length}

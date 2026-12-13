export function gatekeeperProfile(phase=1){
  return gatekeeper[0].phases[phase-1]
}
const m=(move,v,s)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v,...(s?{sunder:s}:{})}
const p=(power,guard,actions)=>({
  power,guard,actions,
})
export const gatekeeper=[
{
  name:'GATEKEEPER',
  hull:42,secondHull:36,
  phases:[
    p(7,1,[m('lock',1),m('guard',9),m('attack',4)]),
    p(11,6,[m('blockade',0),m('double',6,2),m('jam',0)]),
  ],
},
{
  name:'TOLL REVENANT',
  hull:38,secondHull:34,
  phases:[
    p(6,1,[m('mine',2),m('hex'),m('double',3)]),
    p(10,4,[m('mine',1),m('triple',5),m('lock',2)]),
  ],
},
]
export function gatekeeperTotalHull(index=0){
  const b=gatekeeper[index]
  return b?b.hull+b.secondHull:0
}

export function sovereignProfile(phase=1){
  return sovereign[0].phases[phase-1]
}
const m=(move,v,s)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v,...(s?{sunder:s}:{})}
const p=(power,guard,actions)=>({
  power,guard,actions,
})
export const sovereign=[
{
  name:'SOVEREIGN',
  hull:64,secondHull:72,
  phases:[
    p(12,6,[m('lock',1),m('guard',20),m('triple',6,2)]),
    p(18,16,[m('mine',2),m('double',10,3),m('blockade',0)]),
  ],
},
{
  name:'TERMINUS REX',
  hull:60,secondHull:68,
  phases:[
    p(11,6,[m('mine',0),m('double',6,2),m('hex')]),
    p(17,12,[m('triple',10,3),m('lock',2),m('jam',4)]),
  ],
},
]
export function sovereignTotalHull(index=0){
  const b=sovereign[index]
  return b?b.hull+b.secondHull:0
}

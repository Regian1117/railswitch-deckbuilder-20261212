export function frostengineProfile(phase=1){
  return frostengine[0].phases[phase-1]
}
const m=(move,v,s)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v,...(s?{sunder:s}:{})}
const p=(power,guard,actions)=>({
  power,guard,actions,
})
export const frostengine=[
{
  name:'FROST ENGINE',
  hull:58,secondHull:63,
  phases:[
    p(10,5,[m('blockade',2),m('guard',18),m('double',6,2)]),
    p(15,14,[m('lock',1),m('triple',8,2),m('mine',0)]),
  ],
},
{
  name:'GLACIER MAW',
  hull:54,secondHull:58,
  phases:[
    p(11,5,[m('double',6,2),m('mine',0),m('jam',1)]),
    p(16,9,[m('triple',9,3),m('blockade',0),m('attack',10,3)]),
  ],
},
]
export function frostengineTotalHull(index=0){
  const b=frostengine[index]
  return b?b.hull+b.secondHull:0
}

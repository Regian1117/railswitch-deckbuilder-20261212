export function trestlewardenProfile(phase=1){
  return trestlewarden[0].phases[phase-1]
}
const m=(move,v,s)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v,...(s?{sunder:s}:{})}
const p=(power,guard,actions)=>({
  power,guard,actions,
})
export const trestlewarden=[
{
  name:'TRESTLE WARDEN',
  hull:51,secondHull:50,
  phases:[
    p(9,3,[m('blockade',0),m('guard',14),m('double',4)]),
    p(15,10,[m('triple',7,2),m('lock',2),m('guard',18)]),
  ],
},
{
  name:'TIMBER TITAN',
  hull:48,secondHull:44,
  phases:[
    p(8,3,[m('double',4),m('jam',3),m('mine',2)]),
    p(14,7,[m('mine',0),m('attack',9,3),m('double',7,2)]),
  ],
},
]
export function trestlewardenTotalHull(index=0){
  const b=trestlewarden[index]
  return b?b.hull+b.secondHull:0
}

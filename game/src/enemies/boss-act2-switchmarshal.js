export function switchmarshalProfile(phase=1){
  return switchmarshal[0].phases[phase-1]
}
const m=(move,v,s)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v,...(s?{sunder:s}:{})}
const p=(power,guard,actions)=>({
  power,guard,actions,
})
export const switchmarshal=[
{
  name:'SWITCHMARSHAL',
  hull:46,secondHull:43,
  phases:[
    p(8,2,[m('lock',2),m('jam',2),m('double',4)]),
    p(13,8,[m('lock',0),m('triple',6,2),m('mine',1)]),
  ],
},
{
  name:'CROWN OF HAIL',
  hull:43,secondHull:39,
  phases:[
    p(7,2,[m('mine',0),m('guard',10),m('triple',3)]),
    p(12,5,[m('double',6,2),m('blockade',1),m('jam',1)]),
  ],
},
]
export function switchmarshalTotalHull(index=0){
  const b=switchmarshal[index]
  return b?b.hull+b.secondHull:0
}

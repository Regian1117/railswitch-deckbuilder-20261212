export function borecolossusProfile(phase=1){
  return borecolossus[0].phases[phase-1]
}
const m=(move,v,s)=>move==='hex'?{move}:move==='jam'?{move,jam:v}:['lock','mine','blockade'].includes(move)?{move,lane:v}:{move,amount:v,...(s?{sunder:s}:{})}
const p=(power,guard,actions)=>({
  power,guard,actions,
})
export const borecolossus=[
{
  name:'BORE COLOSSUS',
  hull:55,secondHull:57,
  phases:[
    p(10,4,[m('guard',16),m('attack',6,2),m('lock',1)]),
    p(14,12,[m('blockade',2),m('double',8,2),m('triple',5)]),
  ],
},
{
  name:'COAL LEVIATHAN',
  hull:50,secondHull:53,
  phases:[
    p(9,4,[m('mine',1),m('hex'),m('triple',5)]),
    p(13,8,[m('jam',5),m('mine',2),m('double',9,3)]),
  ],
},
]
export function borecolossusTotalHull(index=0){
  const b=borecolossus[index]
  return b?b.hull+b.secondHull:0
}

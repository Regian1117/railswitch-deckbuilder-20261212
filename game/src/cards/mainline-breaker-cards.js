export function mainlineBreakerCards(maxCost=9){
  return breaker.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:1,cost,type,value,trait,tracks,...extra})
export const breaker=[
c('TEETH OF ICE',1,'DMG',12,'Pierce',
  [{armor:2},
  {shatter:8},
  {scry:2}]),
c('CRACK GAUGE',1,'DMG',8,'Derailed',
  [{reflect:3},
  {shatter:10},
  {draw:1}],{fortified:4}),
c('TUNNEL PUNCH',2,'DMG',19,'Derailed',
  [{armor:7},
  {proc:'Vulnerable'},{coins:6}],{pierce:5}),
c('SPIKE DRIVER',2,'DMG',20,'Pierce',
  [{barrier:6},
  {strike:4},{shunt:1}]),
c('FAULT LINE',1,'DMG',10,'Stun',
  [{retainBlock:3},
  {shatter:5},{discount:1}],{pierce:2,fortified:4}),
c('ROCK DRILL',3,'DMG',28,'Pierce',
  [{reflect:8},
  {proc:'Burn'},{draw:2}],{retain:true,fortified:8}),
]

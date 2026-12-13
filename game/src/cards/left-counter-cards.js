export function leftCounterCards(maxCost=9){
  return counter.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:0,cost,type,value,trait,tracks,...extra})
export const counter=[
c('BACKLASH',1,'BLOCK',7,'',
  [{reflect:8},
  {strike:6},
  {coins:3}],{fortified:4}),
c('SPRING STEEL',1,'DMG',8,'+3 Block',
  [{reflect:5},
  {shatter:4},
  {draw:1}],{pierce:3}),
c('MIRROR ICE',2,'BLOCK',13,'Weak',
  [{reflect:12},
  {proc:'Weak'},{scry:2}],{retain:true}),
c('KICKBACK',0,'DMG',3,'Exhaust',
  [{reflect:4},
  {strike:3},{shunt:1}],{exhaustDraw:1}),
c('REBOUND RAIL',2,'DMG',13,'Draw 1',
  [{reflect:7},
  {proc:'Burn'},{discount:1}]),
c('RAIL SPIKE',1,'DMG',8,'+4 Block',
  [{armor:4},
  {strike:3},{coins:2}]),
]

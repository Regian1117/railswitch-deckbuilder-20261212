export function hazardCards(lane){
  return lane===undefined?hazard:hazard.filter(c=>c.lane===lane)
}
const c=(name,lane,cost,type,value,tracks)=>({
  name,lane,cost,type,value,trait:'Exhaust',curse:true,onDraw:'curse',tracks,
})
export const hazard=[
c('SOOT JAM',0,1,'BLOCK',1,
  [{armor:2},
  {strike:1},{coins:1}]),
c('FROZEN VALVE',1,1,'DMG',2,
  [{barrier:1},
  {shatter:2},{scry:1}]),
c('BENT TRACK',2,0,'BLOCK',1,
  [{retainBlock:1},
  {strike:1},{shunt:1}]),
c('CINDER BITE',0,1,'DRAW',1,
  [{armor:1},
  {proc:'Weak'},{coins:1}]),
c('DEAD WEIGHT',1,2,'BLOCK',5,
  [{armor:3},
  {strike:3},{draw:1}]),
c('SNAPPED WIRE',2,1,'DMG',3,
  [{reflect:1},
  {strike:1},{discount:1}]),
]

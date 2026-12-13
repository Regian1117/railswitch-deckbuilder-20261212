export function rightTempoCards(maxCost=9){
  return tempo.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:2,cost,type,value,trait,tracks,...extra})
export const tempo=[
c('RIDGE DASH',1,'DMG',8,'Draw 1',
  [{armor:2},
  {strike:3},
  {discount:1}]),
c('QUICK RELEASE',1,'DMG',5,'+1 Energy',
  [{reflect:2},
  {shatter:3},
  {coins:3}]),
c('LOOSE COUPLER',0,'BLOCK',4,'Exhaust',
  [{barrier:4},
  {strike:3},{discount:1}],{exhaustDraw:1}),
c('PASSING LOOP',2,'DMG',14,'+1 Energy',
  [{armor:5},
  {strike:6},{velocity:2}],{fortified:5}),
c('WIND SPRINT',1,'DMG',9,'Weak',
  [{retainBlock:2},
  {proc:'Weak'},{velocity:3}],{pierce:4}),
c('SLIPSTREAM',2,'BLOCK',12,'Draw 2',
  [{depot:6},
  {strike:7},{discount:1}],{retain:true}),
]

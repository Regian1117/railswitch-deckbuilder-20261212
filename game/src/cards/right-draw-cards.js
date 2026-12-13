export function rightDrawCards(maxCost=9){
  return draw.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:2,cost,type,value,trait,tracks,...extra})
export const draw=[
c('MANIFEST',1,'DRAW',3,'',
  [{armor:4},
  {strike:6},
  {coins:4}]),
c('MAIL HOOK',1,'DMG',7,'Draw 2',
  [{barrier:2},
  {strike:4},
  {scry:3}],{pierce:2}),
c('SCOUT GLASS',0,'DRAW',1,'Exhaust',
  [{retainBlock:3},
  {proc:'Weak'},{draw:2}],{exhaustDraw:1}),
c('TICKET ROLL',2,'DRAW',4,'+1 Energy',
  [{armor:8},
  {shatter:8},{discount:1}]),
c('FLURRY',2,'DMG',16,'Draw 2',
  [{reflect:5},
  {strike:6},{coins:7}]),
c('LOOKOUT',1,'BLOCK',9,'Draw 1',
  [{armor:4},
  {proc:'Vulnerable'},{scry:2}],{retain:true}),
]

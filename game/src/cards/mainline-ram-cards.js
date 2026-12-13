export function mainlineRamCards(maxCost=9){
  return ram.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:1,cost,type,value,trait,tracks,...extra})
export const ram=[
c('COUPLER SLAM',1,'DMG',21,'Derailed',
  [{armor:2},
  {shatter:4},
  {coins:2}]),
c('SPLIT AXLE',1,'DMG',9,'',
  [{barrier:2},
  {shatter:4},
  {scry:1}]),
c('PILOT BEAM',2,'DMG',21,'',
  [{armor:6},
  {strike:5},{draw:1}],{fortified:6}),
c('GRANITE NOSE',2,'DMG',18,'Pierce',
  [{retainBlock:4},
  {strike:6},{discount:1}]),
c('COAL HAMMER',1,'DMG',11,'Weak',
  [{reflect:3},
  {proc:'Weak'},{coins:4}],{pierce:4}),
c('SNOWPLOW',3,'DMG',31,'Exhaust',
  [{armor:12},
  {shatter:15},{draw:2}],{exhaustDraw:2,fortified:8}),
]

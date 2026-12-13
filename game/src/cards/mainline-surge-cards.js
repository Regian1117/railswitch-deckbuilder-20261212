export function mainlineSurgeCards(maxCost=9){
  return surge.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:1,cost,type,value,trait,tracks,...extra})
export const surge=[
c('VOLT PIKE',2,'DMG',16,'Draw 1',
  [{armor:5},
  {surge:8},
  {discount:1}]),
c('STEAM VENT',0,'DMG',2,'Weak',
  [{barrier:2},
  {proc:'Burn'},
  {coins:1}],{exhaustDraw:1}),
c('ARC DRIVER',2,'DMG',15,'Pierce',
  [{reflect:5},
  {surge:14},{draw:1}]),
c('DYNAMO WHEEL',1,'DMG',8,'+1 Energy',
  [{retainBlock:2},
  {strike:3},{scry:3}],{fortified:3}),
c('LIVE WIRE',1,'DMG',11,'Exhaust',
  [{armor:8},
  {proc:'Burn'},{draw:2}],{exhaustDraw:1,pierce:3}),
c('THUNDERHEAD',3,'DMG',24,'+1 Energy',
  [{barrier:7},
  {surge:15},{shunt:1}],{retain:true}),
]

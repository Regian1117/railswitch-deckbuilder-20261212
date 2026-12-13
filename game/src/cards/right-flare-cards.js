export function rightFlareCards(maxCost=9){
  return flare.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:2,cost,type,value,trait,tracks,...extra})
export const flare=[
c('SIGNAL FLARE',0,'DRAW',2,'+1 Energy',
  [{armor:1},
  {strike:2},
  {forge:3}]),
c('AMBER FLASH',1,'DMG',10,'',
  [{barrier:3},
  {proc:'Burn'},
  {forge:7}]),
c('BLUE LANTERN',1,'BLOCK',8,'Draw 2',
  [{retainBlock:3},
  {shatter:4},{forge:5}],{retainUntilPlayed:true}),
c('ROCKET WHISTLE',2,'DMG',18,'Stun',
  [{reflect:4},
  {strike:4},{forge:8}],{pierce:5,fortified:4}),
c('MAGNESIUM',0,'DMG',5,'Exhaust',
  [{armor:4},
  {proc:'Burn'},{forge:4}],{exhaustDraw:1}),
c('NIGHT BEACON',2,'DRAW',3,'Repair 2',
  [{depot:8},
  {proc:'Weak'},{forge:10}],{retain:true}),
]

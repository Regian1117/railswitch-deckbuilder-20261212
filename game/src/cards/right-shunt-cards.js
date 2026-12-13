export function rightShuntCards(maxCost=9){
  return shunt.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:2,cost,type,value,trait,tracks,...extra})
export const shunt=[
c('SHUNT+',1,'DMG',6,'Draw 1',
  [{armor:3},
  {strike:4},
  {shunt:1}]),
c('SWITCH GUARD',1,'BLOCK',9,'Draw 1',
  [{barrier:3},
  {shatter:6},
  {shunt:1}]),
c('LOOP SWITCH',0,'DMG',3,'',
  [{armor:1},
  {strike:2},{shunt:1}]),
c('YARD RUNNER',2,'DMG',14,'Draw 2',
  [{reflect:4},
  {proc:'Weak'},{shunt:1}]),
c('TAIL CAR',1,'DMG',9,'Repair 2',
  [{retainBlock:4},
  {strike:5},{shunt:1}],{retainUntilPlayed:true}),
c('TRANSFER ARM',2,'BLOCK',14,'+1 Energy',
  [{depot:6},
  {proc:'Burn'},{shunt:1}],{retain:true}),
]

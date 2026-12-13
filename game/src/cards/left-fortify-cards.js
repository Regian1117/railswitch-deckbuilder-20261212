export function leftFortifyCards(maxCost=9){
  return fortify.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:0,cost,type,value,trait,tracks,...extra})
export const fortify=[
c('BALLAST BED',1,'BLOCK',13,'',
  [{retainBlock:4},
  {strike:3},
  {coins:2}]),
c('STONE APRON',2,'BLOCK',20,'+3 Block',
  [{barrier:8},
  {proc:'Weak'},
  {draw:1}]),
c('RIVET LINE',1,'BLOCK',8,'+1 Energy',
  [{barrier:2},
  {shatter:3},{scry:2}]),
c('COLD WELD',1,'BLOCK',9,'Weak',
  [{retainBlock:5},
  {proc:'Burn'},{coins:5}]),
c('RESCUE SHED',2,'BLOCK',15,'Repair 2',
  [{depot:8},
  {strike:9},{shunt:1}],{retainUntilPlayed:true}),
c('IRON TRUSS',1,'DMG',9,'+3 Block',
  [{armor:5},
  {strike:3},{discount:1}]),
]

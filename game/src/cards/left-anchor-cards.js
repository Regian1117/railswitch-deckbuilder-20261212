export function leftAnchorCards(maxCost=9){
  return anchor.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:0,cost,type,value,trait,tracks,...extra})
export const anchor=[
c('BRAKE LOCK',2,'BLOCK',16,'Stun',
  [{retainBlock:6},
  {shatter:7},
  {draw:1}]),
c('MOORING PIN',1,'DMG',7,'Weak',
  [{depot:7},
  {proc:'Weak'},
  {scry:3}],{retainUntilPlayed:true}),
c('FREIGHT STOP',1,'BLOCK',9,'Repair 2',
  [{depot:5},
  {strike:4},{draw:1}]),
c('SLEEPER BOLT',0,'BLOCK',3,'',
  [{retainBlock:2},
  {strike:1},{coins:1}]),
c('YARD CLAMP',2,'DMG',15,'Stun',
  [{armor:6},
  {shatter:6},{discount:1}],{fortified:5}),
c('TERMINAL STAY',1,'BLOCK',11,'Exhaust',
  [{depot:10},
  {proc:'Vulnerable'},{shunt:1}],{exhaustDraw:2}),
]

export function rareViaductCards(lane){
  return lane===undefined?viaduct:viaduct.filter(c=>c.lane===lane)
}
const c=(name,lane,cost,type,value,trait,tracks,extra)=>({
  name,lane,cost,type,value,trait,tracks,...extra,
})
export const viaduct=[
c('VIADUCT RAM',0,2,'DMG',14,'',
  [{armor:9},
  {surge:16},{draw:2}]),
c('SKY BRACE',1,2,'BLOCK',22,'Draw 1',
  [{retainBlock:12},
  {strike:10},{coins:8}],{retain:true}),
c('CABLE SNAP',2,1,'DMG',15,'Derailed',
  [{reflect:6},
  {shatter:12},{shunt:1}]),
c('CLOUD STEP',0,0,'DRAW',2,'Exhaust',
  [{barrier:6},
  {strike:8},{discount:1}],{exhaustDraw:1}),
c('SPAN RUNNER',1,1,'DMG',11,'Draw 2',
  [{armor:6},
  {surge:9},{velocity:3}]),
c('ARCH KEYSTONE',2,2,'BLOCK',16,'Stun',
  [{depot:14},
  {proc:'Vulnerable'},{forge:12}]),
c('ABYSS LEAP',0,3,'DMG',34,'Pierce',
  [{barrier:10},
  {surge:20},{draw:3}]),
]

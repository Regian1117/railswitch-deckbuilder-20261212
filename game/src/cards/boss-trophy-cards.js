export function bossTrophyCards(lane){
  return lane===undefined?trophy:trophy.filter(c=>c.lane===lane)
}
const c=(name,lane,cost,type,value,trait,tracks,extra)=>({
  name,lane,cost,type,value,trait,tracks,...extra,
})
export const trophy=[
c('KINGPIN',0,2,'DMG',24,'Pierce',
  [{reflect:8},
  {strike:10},{forge:9}],{fortified:10}),
c('MARSHAL STAR',1,1,'DRAW',3,'+1 Energy',
  [{depot:9},
  {proc:'Vulnerable'},{velocity:4}]),
c('WARDEN SEAL',2,2,'BLOCK',24,'Weak',
  [{retainBlock:14},
  {shatter:14},{draw:2}]),
c('BORE FANG',0,1,'DMG',16,'Derailed',
  [{armor:8},
  {proc:'Burn'},{discount:1}]),
c('FROST CROWN',1,2,'BLOCK',18,'Repair 2',
  [{reflect:16},
  {proc:'Weak'},{shunt:1}],{retainUntilPlayed:true}),
c('ROYAL DECREE',2,3,'DMG',30,'Overdrive',
  [{barrier:12},
  {surge:24},{draw:3}],{pierce:10,retain:true,ignite:true}),
c('LAST TOLL',0,0,'DMG',8,'Exhaust',
  [{depot:10},
  {strike:9},{coins:15}],{exhaustDraw:2}),
]

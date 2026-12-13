export function rareForgeCards(lane){
  return lane===undefined?forge:forge.filter(c=>c.lane===lane)
}
const c=(name,lane,cost,type,value,trait,tracks,extra)=>({
  name,lane,cost,type,value,trait,tracks,...extra,
})
export const forge=[
c('RAILBREAKER',0,1,'BLOCK',14,'',
  [{reflect:10},
  {shatter:16},{draw:1}]),
c('MOLTEN SHOE',1,2,'DMG',22,'Derailed',
  [{armor:7},
  {proc:'Burn'},{forge:12}]),
c('GOLDEN TONGS',2,1,'DMG',13,'Repair 2',
  [{depot:8},
  {strike:8},{coins:12}],{pierce:4}),
c('WELD SPARK',0,0,'DMG',7,'Exhaust',
  [{barrier:5},
  {proc:'Burn'},{draw:2}],{exhaustDraw:2}),
c('ANVIL DROP',1,3,'DMG',32,'Stun',
  [{reflect:10},
  {surge:18},{discount:1}],{fortified:12}),
c('BLAST FURNACE',2,2,'DMG',18,'Overdrive',
  [{retainBlock:8},
  {proc:'Burn'},{shunt:1}],{ignite:true}),
c('SILVER CAST',0,1,'BLOCK',12,'+1 Energy',
  [{barrier:6},
  {strike:7},{forge:9}]),
]

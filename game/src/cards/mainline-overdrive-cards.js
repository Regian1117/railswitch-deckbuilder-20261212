export function mainlineOverdriveCards(maxCost=9){
  return overdrive.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:1,cost,type,value,trait,tracks,...extra})
export const overdrive=[
c('RED GOVERNOR',2,'DMG',12,'Overdrive',
  [{armor:4},
  {surge:6},
  {coins:5}],{fortified:3,ignite:true}),
c('STEAM LANCE',1,'DMG',9,'Pierce',
  [{barrier:3},
  {surge:9},
  {draw:1}]),
c('BOILER RUSH',2,'DMG',17,'+1 Energy',
  [{reflect:4},
  {surge:7},{scry:2}]),
c('PEAK PRESSURE',3,'DMG',27,'Overdrive',
  [{retainBlock:8},
  {surge:12},{discount:1}],{retain:true,ignite:true}),
c('FLYWHEEL',1,'DMG',10,'Draw 1',
  [{armor:3},
  {surge:5},{shunt:1}]),
c('HOT BEARINGS',0,'DMG',4,'Exhaust',
  [{barrier:1},
  {surge:10},{coins:3}],{exhaustDraw:1}),
]

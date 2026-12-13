export function leftBulwarkCards(maxCost=9){
  return bulwark.filter(c=>c.cost<=maxCost)
}
const c=(name,cost,type,value,trait,tracks,extra)=>({name,lane:0,cost,type,value,trait,tracks,...extra})
export const bulwark=[
c('IRON BUFFER',1,'BLOCK',12,'',
  [{armor:3},
  {strike:2},
  {coins:2}]),
c('SNOW FENCE',0,'BLOCK',4,'Exhaust',
  [{barrier:3},
  {shatter:5},
  {scry:2}],{exhaustDraw:1}),
c('TIMBER WALL',2,'BLOCK',19,'Repair 2',
  [{retainBlock:7},
  {strike:7},{draw:1}],{retain:true}),
c('COWCATCHER',1,'BLOCK',8,'Draw 1',
  [{reflect:4},
  {strike:5},{discount:1}]),
c('SANDBAG ROW',1,'BLOCK',10,'Weak',
  [{barrier:4},
  {proc:'Weak'},{coins:4}]),
c('ARC PLATE',2,'BLOCK',14,'+1 Energy',
  [{reflect:6},
  {proc:'Burn'},{shunt:1}]),
]

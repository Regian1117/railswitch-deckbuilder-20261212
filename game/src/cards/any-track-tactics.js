export function anyTrackCards(lane){
  return lane===undefined?track:track.filter(c=>c.lane===lane)
}
const c=(name,lane,cost,type,value,trait,tracks)=>({
  name,lane,cost,type,value,trait,tracks,
})
export const track=[
c('BRASS HOOK',0,1,'DMG',10,'Draw 1',
  [{reflect:4},{shatter:7},{shunt:1}]),
c('HORN HOOK',1,1,'DMG',12,'Weak',
  [{armor:3},{proc:'Weak'},{velocity:2}]),
c('GILT PLATE',2,1,'BLOCK',10,'Repair 2',
  [{barrier:5},{strike:5},{coins:8}]),
c('BLIND BEND',0,0,'BLOCK',2,'Exhaust',
  [{depot:6},{proc:'Vulnerable'},{forge:6}]),
c('CREW SWAP',1,1,'DRAW',2,'Repair 2',
  [{retainBlock:6},{strike:6},{discount:1}]),
c('CROSSING BELL',2,2,'DMG',17,'Stun',
  [{reflect:7},{surge:8},{draw:1}]),
c('WATER TOWER',0,2,'BLOCK',17,'Draw 1',
  [{depot:7},{shatter:10},{scry:4}]),
c('SWITCHBLADE',2,1,'DMG',11,'Draw 2',
  [{armor:2},{strike:2},{forge:5}]),
c('SPARE AXLE',2,1,'BLOCK',11,'+3 Block',
  [{reflect:5},{proc:'Burn'},{velocity:2}]),
]

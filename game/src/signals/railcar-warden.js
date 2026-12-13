export function wardenProfile(){
  return warden
}
const sig=(name,lane,cost,type,value,trait,tracks,x)=>({
  name,lane,cost,type,value,trait,tracks,...x,
})
export const warden={
id:1,name:'NORTH AXLE',chassis:'WARDEN',hp:78,
passive:'Retain up to 3 Block',retention:3,
signatures:[
  sig('WATCH HOUSE',0,1,'BLOCK',14,'Repair 2',
    [{depot:8},{shatter:7},{scry:3}],{retain:true}),
  sig('GATE BOLT',1,2,'DMG',17,'Stun',
    [{retainBlock:6},{strike:6},{coins:5}]),
  sig('PATROL LOOP',2,1,'DMG',8,'Draw 1',
    [{reflect:5},{proc:'Weak'},{shunt:1}]),
],
starters:[
  ['BACKLASH',4],['SPLIT AXLE',3],['IRON BUFFER',3],
  ['MANIFEST',2],['STONE APRON',1],['RIVET LINE',2],
],
}
export function wardenSignatureNames(){
  return warden.signatures.map(c=>c.name)
}
export function wardenMaxHp(){
  return warden.hp
}

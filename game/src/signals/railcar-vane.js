export function vaneProfile(){
  return vane
}
const sig=(name,lane,cost,type,value,trait,tracks)=>({
  name,lane,cost,type,value,trait,tracks,
})
export const vane={
id:0,name:'RIDGE RUNNER',chassis:'VANE',hp:64,
passive:'Start with 6 Block',openingBlock:6,
signatures:[
  sig('WIND SHIELD',0,1,'BLOCK',10,'Draw 1',
    [{reflect:6},{strike:6},{coins:4}]),
  sig('VANE CUTTER',1,1,'DMG',12,'Pierce',
    [{barrier:4},{surge:7},{draw:1}]),
  sig('TAILWIND',2,0,'DRAW',1,'Exhaust',
    [{armor:5},{proc:'Weak'},{velocity:3}]),
],
starters:[
  ['SHUNT+',4],['COUPLER SLAM',2],['IRON BUFFER',3],
  ['SIGNAL FLARE',2],['BRAKE LOCK',2],['SPLIT AXLE',2],
],
}
export function vaneSignatureNames(){
  return vane.signatures.map(c=>c.name)
}
export function vaneMaxHp(){
  return vane.hp
}

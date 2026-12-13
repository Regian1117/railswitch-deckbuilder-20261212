export function couplerProfile(){
  return coupler
}
const sig=(name,lane,cost,type,value,trait,tracks,x)=>({
  name,lane,cost,type,value,trait,tracks,...x,
})
export const coupler={
id:2,name:'QUICK SILVER',chassis:'COUPLER',hp:60,
passive:'Right strikes +3',rightDamage:3,
signatures:[
  sig('CHAIN GUARD',0,1,'BLOCK',9,'+1 Energy',
    [{barrier:3},{strike:4},{forge:5}]),
  sig('SLING LINK',1,1,'DMG',10,'Derailed',
    [{armor:3},{surge:6},{draw:1}],{fortified:4,pierce:3}),
  sig('HOOK TURN',2,1,'DMG',8,'Draw 2',
    [{reflect:3},{shatter:7},{velocity:3}]),
],
starters:[
  ['RIDGE DASH',4],['QUICK RELEASE',3],['SPRING STEEL',3],
  ['COUPLER SLAM',2],['MAIL HOOK',1],['TRANSFER ARM',2],
],
}
export function couplerSignatureNames(){
  return coupler.signatures.map(c=>c.name)
}
export function couplerMaxHp(){
  return coupler.hp
}

export function expressProfile(){
  return express
}
const sig=(name,lane,cost,type,value,trait,tracks,x)=>({
  name,lane,cost,type,value,trait,tracks,...x,
})
export const express={
id:3,name:'STAR RELAY',chassis:'EXPRESS',hp:62,
passive:'Start with +1 energy',openingEnergy:1,
signatures:[
  sig('FAST FREIGHT',0,2,'BLOCK',15,'Draw 1',
    [{retainBlock:7},{strike:6},{discount:1}],{retain:true}),
  sig('EXPRESS RAM',1,2,'DMG',20,'Pierce',
    [{armor:7},{surge:9},{coins:6}],{fortified:6}),
  sig('GREEN LIGHT',2,1,'DRAW',2,'+1 Energy',
    [{depot:5},{proc:'Burn'},{forge:7}],{retainUntilPlayed:true}),
],
starters:[
  ['VOLT PIKE',4],['COUPLER SLAM',3],['SHUNT+',3],
  ['SIGNAL FLARE',2],['IRON BUFFER',1],['ARC DRIVER',2],
],
}
export function expressSignatureNames(){
  return express.signatures.map(c=>c.name)
}
export function expressMaxHp(){
  return express.hp
}

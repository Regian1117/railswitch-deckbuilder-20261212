export function rightSignals(t){
  return t?right.filter(x=>x.trigger===t):right
}
const s=(id,name,stat,power,trigger)=>({
  id,name,lane:2,stat,power,trigger,
})
export const right=[
  s(15,'COPPER SHUNT','damage',3,'play'),
  s(16,'SWITCH BELL','block',4,'lock'),
  s(17,'BLUE VANE','block',2,'play'),
  s(18,'QUICKSILVER','heal',1,'play'),
  s(19,'WING NUT','damage',6,'chain'),
  s(20,'VELOCITY DIAL','gold',2,'play'),
  s(21,'STAR ARC','damage',5,'drive'),
]
export function rightSignalById(id){
  return right.find(x=>x.id===id)||null
}
export function rightSignalNames(){
  return right.map(x=>x.name)
}
export function rightSignalCount(){
  return right.length
}
export function rightDamageSignals(){
  return right.filter(x=>x.stat==='damage')
}

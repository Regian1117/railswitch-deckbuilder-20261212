export function leftSignals(t){
  return t?siding.filter(x=>x.trigger===t):siding
}
const s=(id,name,stat,power,trigger)=>({
  id,name,lane:0,stat,power,trigger,
})
export const siding=[
  s(0,'STEEL GASKET','block',2,'play'),
  s(1,'SNOW BELL','heal',1,'play'),
  s(2,'GUARD TOWER','block',5,'lock'),
  s(3,'COAL SCREEN','resistance',4,'play'),
  s(4,'IRON CHIME','damage',3,'play'),
  s(5,'BRAKE DRUM','block',4,'first'),
  s(6,'WHITE BEACON','heal',3,'low'),
]
export function sidingById(id){
  return siding.find(x=>x.id===id)||null
}
export function sidingNames(){
  return siding.map(x=>x.name)
}
export function sidingCount(){
  return siding.length
}
export function sidingStats(){
  return siding.map(x=>x.stat)
}

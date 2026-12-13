export function mainlineSignals(t){
  return t?main.filter(x=>x.trigger===t):main
}
const s=(id,name,stat,power,trigger)=>({
  id,name,lane:1,stat,power,trigger,
})
export const main=[
  s(7,'VIADUCT COMPASS','damage',2,'play'),
  s(8,'AMBER RELAY','damage',7,'drive'),
  s(9,'SUMMIT LENS','block',3,'play'),
  s(10,'TUNNEL LAMP','resistance',3,'play'),
  s(11,'ECHO CHAMBER','damage',4,'chain'),
  s(12,'PRESSURE DIAL','heal',2,'drive'),
  s(13,'GOLD SPIKE','gold',3,'first'),
  s(14,'BRASS SEMAPHORE','heal',1,'play'),
]
export function mainSignalById(id){
  return main.find(x=>x.id===id)||null
}
export function mainSignalNames(){
  return main.map(x=>x.name)
}
export function mainSignalCount(){
  return main.length
}
export function mainSignalStats(){
  return main.map(x=>x.stat)
}

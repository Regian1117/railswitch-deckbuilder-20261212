export function bossSignals(t){
  return t?boss.filter(x=>x.trigger===t):boss
}
const s=(id,name,lane,stat,power,trigger,hook)=>({
  id,name,lane,stat,power,trigger,...(hook?{hook}:{}),
})
export const boss=[
  s(30,'ASH CROWN',1,'damage',4,'first','exhaust'),
  s(31,'CROWN MINT',2,'gold',2,'station'),
  s(32,'FROZEN SEAL',0,'block',6,'drive','retain'),
  s(33,'ROYAL WRIT',1,'damage',3,'chain','discount'),
  s(34,'GLACIER HEART',0,'heal',3,'station'),
  s(35,'STORM CELL',2,'block',5,'drive','bank'),
]
export function bossSignalById(id){
  return boss.find(x=>x.id===id)||null
}
export function bossSignalNames(){
  return boss.map(x=>x.name)
}
export function bossSignalHooks(){
  return boss.filter(x=>x.hook).map(x=>x.hook)
}
export function bossSignalCount(){
  return boss.length
}

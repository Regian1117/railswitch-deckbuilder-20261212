export function economySignals(t){
  return t?economy.filter(x=>x.trigger===t):economy
}
const s=(id,name,lane,stat,power,trigger,hook)=>({
  id,name,lane,stat,power,trigger,...(hook?{hook}:{}),
})
export const economy=[
  s(22,'TOLL PUNCH',0,'gold',4,'lock'),
  s(23,'BRIDGE TAX',1,'gold',2,'play'),
  s(24,'FREIGHT SEAL',2,'gold',6,'lock'),
  s(25,'FIRST AID',0,'heal',2,'station'),
  s(26,'COPPER MESH',2,'resistance',2,'play'),
  s(27,'SCRAP BIN',0,'gold',1,'play','discarded'),
  s(28,'WIND CATCHER',2,'block',3,'first','paired'),
  s(29,'PAYROLL',1,'gold',4,'station'),
]
export function economySignalById(id){
  return economy.find(x=>x.id===id)||null
}
export function economySignalNames(){
  return economy.map(x=>x.name)
}
export function economySignalCount(){
  return economy.length
}
export function economyStats(){
  return economy.map(x=>x.stat)
}

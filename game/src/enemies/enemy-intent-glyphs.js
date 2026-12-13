export function telegraph(foe,offset=0,hazard){
  if(!offset&&foe.stun)return {label:'STUN',hit:0}
  const script=foe.boss?foe.phases[foe.phase-1].actions:foe.actions
  const action=script[(foe.step+offset)%script.length],{move,amount=0}=action
  if(move==='guard')return {label:'GUARD '+amount,guard:amount,hit:0}
  if(move==='hex')return {label:'HEX',hex:true,hit:0}
  if(move==='jam')return {label:'JAM',jam:action.jam,hit:0}
  const count=counts[move]||1
  const base=!foe.boss||foe.phase===1?foe.power:foe.power+(foe.phases[1].power-foe.phases[0].power)
  const raw=base+amount,total=(foe.status?.Weak||0)>offset?Math.floor(raw*0.75):raw
  const each=Math.ceil(total/count),hit=each*count
  const label=count===1?(move==='mine'?'ZAP ':'ATK ')+hit:count+'×'+each
  return {hit,count,each,label,sunder:action.sunder||0,...hazard?.(foe,offset),...(action.sunder?{threat:'STATIC +'+action.sunder}:{})}
}
const counts={double:2,triple:3}
export function pattern(actions){
  return actions.map(a=>{
    if(a.lane!==undefined)return a.move+' '+['L','M','R'][a.lane]
    if(a.move==='guard')return 'guard '+a.amount
    if(a.move==='jam')return 'jam '+(a.jam+1)
    return a.amount?a.move+' +'+a.amount:a.move
  }).join(' → ')
}
export function isDisruptiveAction(action){
  return action?.move==='jam'||action?.move==='hex'
}
export function intentGlyphKind(action){
  return action?.move==='mine'?'BOLT':'SWORD'
}

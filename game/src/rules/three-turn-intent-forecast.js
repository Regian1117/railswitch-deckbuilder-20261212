export function forecast(enemy,hazard){
  return windows.map((when,offset)=>{
    const action=intent(enemy,offset,hazard)
    return {...action,when,text:when+'  '+action.label}
  })
}
function foeMove(foe,offset=0){
  const script=foe.boss?foe.phases[foe.phase-1].actions:foe.actions
  return script[(foe.step+offset)%script.length]
}
function foePower(foe){
  if(!foe.boss||foe.phase===1)return foe.power
  return foe.power+(foe.phases[1].power-foe.phases[0].power)
}
function afterBurn(foe){
  if((foe.status?.Burn||0)<foe.hp)return foe
  if(!foe.boss||foe.phase!==1)return null
  const max=Math.max(1,(foe.secondHull||foe.max)+Math.max(0,foe.max-(foe.baseHull||foe.max)))
  return {...foe,phase:2,max,hp:max,guard:foe.phases[1].guard,step:0,stun:false}
}
export function intent(e,offset=0,hazard){
  if(!offset&&e.stun)return {label:'STUN',hit:0}
  const a=foeMove(e,offset),{move,amount=0}=a
  if(move==='guard')return {label:'GUARD '+amount,guard:amount,hit:0}
  if(move==='hex')return {label:'HEX',hex:true,hit:0}
  if(move==='jam')return {label:'JAM',jam:a.jam,hit:0}
  const count=counts[move]||1,raw=foePower(e)+amount
  const total=(e.status?.Weak||0)>offset?Math.floor(raw*0.75):raw
  const each=Math.ceil(total/count),hit=each*count
  const label=count===1?(move==='mine'?'ZAP ':'ATK ')+hit:count+'×'+each
  return {hit,count,each,label,sunder:a.sunder||0,...hazard?.(e,offset),...(a.sunder?{threat:'STATIC +'+a.sunder}:{})}
}
export function attacks(s){
  let total=0
  for(const foe of s.foes){if(!foe.hp)continue;const actor=afterBurn(foe);if(actor)total+=incomingDamage(s,intent(actor).hit)}
  return total
}
export function incomingDamage(s,amount){return s.status?.Vulnerable?Math.floor(amount*1.5):amount}
export function incoming(s){return Math.max(0,attacks(s)-s.block-(s.barrier||0))}
export function nextLine(next,then){return next.text+'     ›     '+then.text}
const counts={double:2,triple:3},windows=['NOW','NEXT','THEN']

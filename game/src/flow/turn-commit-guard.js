export function ready(s,prev,inc,alert=defAlert){
  const r=turnRisk(s,prev,inc,alert)
  if(!r.reason){disarm(s);return true}
  const k=confirmationKey(s,r);if(s.guard===k){disarm(s);return true}
  s.guard=k;s.msg=r.reason+' · End again to '+(r.fatal?'accept':'confirm');return false
}
export function turnRisk(s,prev,inc,alert=defAlert){
  const take=inc(s),fatal=take>=s.hp
  let playable=false,overdrive=false,safe=false
  for(let i=0;i<s.hand.length;i++)for(let ln=0;ln<3;ln++){
    const p=prev(s,i,ln);if(p.error)continue
    const hp=Math.min(s.max,s.hp+p.heal)-p.mine;if(hp<=0)continue
    playable=true;if(p.overdrive)overdrive=true;if(hp>p.take)safe=true
  }
  let reason=''
  if(fatal)reason=safe?'FATAL HIT · A play can save you':'FATAL HIT'
  else if(overdrive)reason='Overdrive available'
  else if(playable)reason=alert(s,playable)
  return {take,fatal,playable,overdrive,safe,reason}
}
export function confirmationKey(s,r){
  return [s.mile,s.turn,s.played.length,s.energy,s.hp,s.block,s.target,s.tracks,r.take,r.reason].join('/')
}
function disarm(s){
  s.guard=false
  s.msg=''
}
function defAlert(s){
  return s.energy?'Energy remains':'Free card available'
}

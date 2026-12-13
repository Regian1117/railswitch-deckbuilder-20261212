export function ready(s,preview,incoming,energyAlert=defaultAlert){
  const risk=turnRisk(s,preview,incoming,energyAlert)
  if(!risk.reason){
    disarm(s)
    return true
  }
  const key=confirmationKey(s,risk)
  if(s.guard===key){
    disarm(s)
    return true
  }
  s.guard=key
  s.msg=risk.reason+' · End again to '+(risk.fatal?'accept':'confirm')
  return false
}

export function turnRisk(s,preview,incoming,energyAlert=defaultAlert){
  const take=incoming(s)
  const fatal=take>=s.hp
  let playable=false
  let overdrive=false
  let safe=false
  for(let i=0;i<s.hand.length;i++){
    for(let lane=0;lane<3;lane++){
      const p=preview(s,i,lane)
      if(p.error)continue
      const hp=Math.min(s.max,s.hp+p.heal)-p.mine
      if(hp<=0)continue
      playable=true
      if(p.overdrive)overdrive=true
      if(hp>p.take)safe=true
    }
  }
  let reason=''
  if(fatal)reason=safe?'FATAL HIT · A play can save you':'FATAL HIT'
  else if(overdrive)reason='Overdrive available'
  else if(playable)reason=energyAlert(s,playable)
  return {take,fatal,playable,overdrive,safe,reason}
}

function confirmationKey(s,risk){
  return [
    s.mile,s.turn,
    s.played.length,s.energy,
    s.hp,s.block,s.target,
    s.tracks,risk.take,
    risk.reason
  ].join('/')
}

function disarm(s){
  s.guard=false
  s.msg=''
}
function defaultAlert(s){return s.energy?'Energy remains':'Free card available'}

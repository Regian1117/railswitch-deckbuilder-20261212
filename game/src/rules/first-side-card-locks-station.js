export function routeChoice(s,lane,station){
  if(!rails.includes(lane))throw new RangeError('Unknown rail')
  const previous=s.locked
  const final=s.mile>=60
  const firstSide=previous===null&&lane!==MAIN
  const lock=firstSide?lane:previous
  const next=lock??MAIN
  return {
    previous,
    firstSide,
    lock,
    dest:final?'END':station(s,s.mile+1,next),
    mile:s.mile,
    turn:s.turn
  }
}

export function commitRoute(s,choice){
  if(choice.mile!==s.mile||choice.turn!==s.turn){
    throw new Error('Expired route choice')
  }
  if(s.locked!==choice.previous){
    throw new Error('Station already switched')
  }
  if(!choice.firstSide)return
  s.locked=choice.lock
  s.switches++
}

export function canTravel(s,lane){
  return s.screen==='route'&&s.mile<60&&
    rails.includes(lane)&&(s.locked===null||s.locked===lane)
}

// A lock inherited from a previous turn survives undoing the whole hand.
export function routeAnchor(s){
  return {
    mile:s.mile,
    turn:s.turn,
    locked:s.locked,
    switches:s.switches
  }
}

export function restoreRoute(s,anchor){
  if(anchor.mile!==s.mile||anchor.turn!==s.turn)return false
  s.locked=anchor.locked
  s.switches=anchor.switches
  return true
}

export function resetRoute(s){
  s.locked=null
  s.closed=-1
  s.blockades=[]
}

const rails=[0,1,2]
const MAIN=1

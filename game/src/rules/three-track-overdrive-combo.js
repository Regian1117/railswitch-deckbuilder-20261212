export function alignment(s,lane,card){
  const bit=1<<lane
  const tracks=s.tracks|bit
  const complete=tracks===ALL
  const overdrive=!s.boosted&&(complete||!!card.ignite)
  return {
    tracks,
    overdrive,
    burst:overdrive?14:0,
    refund:overdrive?1:0,
    mult:multiplier(s,lane),
    firstVisit:!(s.tracks&bit),
    drawBonus:lane===RIGHT&&!s.right?1:0
  }
}

export function multiplier(s,lane){
  if(lane!==MAIN)return 1
  return Math.min(4,s.combo+1)
}

export function completesSet(s,lane){
  if(s.boosted)return false
  const missing=ALL&~s.tracks
  return missing===(1<<lane)
}

export function spendEnergy(s,p){
  const gain=p.c.trait==='+1 Energy'?1:0
  s.energy=s.energy-(p.quote?.cost??p.c.cost)+gain+p.refund
}

export function activate(s,p){
  spendEnergy(s,p)
  s.tracks=p.tracks
  if(p.c.type==='DMG')s.combo++
  if(p.lane===RIGHT)s.right=true
  if(p.overdrive){
    s.boosted=true
    s.overdrives++
  }
}

export function resetCombo(s){
  s.combo=0
  s.tracks=0
  s.boosted=false
  s.right=false
}

// Bits follow the input order of the three switches.
const LEFT=0
const MAIN=1
const RIGHT=2
const ALL=(1<<LEFT)|(1<<MAIN)|(1<<RIGHT)

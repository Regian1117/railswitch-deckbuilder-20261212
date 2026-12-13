export function alignment(s,lane,card){
  const bit=1<<lane,tracks=s.tracks|bit
  const overdrive=!s.boosted&&(tracks===ALL||!!card.ignite)
  return {
    tracks,overdrive,
    burst:overdrive&&lane!==MAIN?14:0,
    refund:overdrive?1:0,
    mult:multiplier(s,lane),
    firstVisit:!(s.tracks&bit),
    drawBonus:lane===RIGHT&&!s.right?1:0,
  }
}
export function multiplier(s,lane){
  return lane!==MAIN?1:Math.min(4,s.combo+1)
}
export function completesSet(s,lane){
  if(s.boosted)return false
  return (ALL&~s.tracks)===(1<<lane)
}
export function spendEnergy(s,p){
  const gain=p.c.trait==='+1 Energy'?1:0
  s.energy=s.energy-(p.quote?.cost??p.c.cost)+gain+p.refund
}
export function activate(s,p){
  spendEnergy(s,p);s.tracks=p.tracks
  if(p.c.type==='DMG')s.combo++
  if(p.lane===RIGHT)s.right=true
  if(p.overdrive){s.boosted=true;s.overdrives++}
}
export function resetCombo(s){s.combo=0;s.tracks=0;s.boosted=false;s.right=false}
const LEFT=0,MAIN=1,RIGHT=2,ALL=(1<<LEFT)|(1<<MAIN)|(1<<RIGHT)

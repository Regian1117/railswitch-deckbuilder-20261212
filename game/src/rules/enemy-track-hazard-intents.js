export function hazardIntent(e,offset=0){
  const script=e.boss?e.phases[e.phase-1].actions:e.actions
  const action=script[(e.step+offset)%script.length],lane=(action.lane+(e.variant||0))%3
  const kind=kinds[action.move]
  if(kind)return {kind,lane,threat:kind+' '+rails[lane]}
  if(action.move==='mine')return {kind:'MINES',lane,threat:'MINES '+rails[lane]}
  return {}
}
const kinds={lock:'JAMS',blockade:'JAMS'},rails=['LEFT','MAIN','RIGHT']
const isClosed=(s,lane)=>s.closed===lane||Boolean(s.blockades?.includes(lane))
export function trackHazard(state,lane,resistance=0){
  const sources=[]
  for(const foe of state.foes){
    if(!foe.hp||foe.stun)continue
    const h=hazardIntent(foe);if(h.kind==='MINES'&&h.lane===lane)sources.push(foe.id)
  }
  const closed=isClosed(state,lane),raw=sources.length?4:0,prevented=Math.min(raw,Math.max(0,resistance))
  return {closed,sources,prevented,mine:raw-prevented,error:closed?'Track jammed this turn':''}
}
export function mineWarning(h){return !h.sources.length?'':h.mine?'  /  MINE −'+h.mine:'  /  DEFUSED'}
export function enforceHazard(s,action){
  if(!['JAMS','LOCKS','BLOCKADES'].includes(action.kind))return false
  if(!rails[action.lane])throw new RangeError('Invalid closure')
  if(isClosed(s,action.lane)||rails.filter((_,l)=>!isClosed(s,l)).length<=1)return false
  s.blockades.push(action.lane);s.closed=action.lane;return true
}
export function expireHazards(s){const prev=s.blockades||[];s.closed=-1;s.blockades=[];return prev}
export function applyPlacement(s,p){s.hp=Math.max(0,Math.min(s.max,s.hp+p.heal)-p.mine)}

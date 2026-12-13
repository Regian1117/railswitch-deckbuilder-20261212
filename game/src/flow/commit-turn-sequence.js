export function commitTurn(s,r,fin){
  if(!mayCommit(s))return
  movePhase(s,'COMMIT_GUARD')
  const dc=discardHand(s),bg=bankEnergy(s),tk=tickStatuses(s)
  const res={discard:dc,budget:bg,ticks:tk,strikes:[],taken:0,retained:0}
  if(fin(s,r.clear))return {...res,screen:s.screen}
  r.expireHazards(s)
  movePhase(s,'ENEMY_ACT')
  res.strikes=resolveEnemies(s,r)
  movePhase(s,'RESOLVE_END')
  res.taken=res.strikes.reduce((t,e)=>t+e.taken,0)
  res.retained=retainGuard(s)
  res.decay=decayCounters(s)
  if(!fin(s,r.clear)){
    s.turn++
    movePhase(s,'PLAYER_DRAW')
    r.startTurn(s)
    if(!s.hp)fin(s,r.clear)
  }
  return {...res,screen:s.screen}
}
import {mayCommit,movePhase} from './turn-state-machine.js'
import {discardHand} from './discard-phase-rules.js'
import {bankEnergy} from '../rules/energy-surge-budget.js'
import {tickStatuses,decayCounters} from '../rules/status-decay-rules.js'
import {resolveEnemies} from './enemy-phase-resolver.js'
import {retainGuard} from '../rules/block-and-guard-rules.js'

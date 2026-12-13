export function launchRun(create,seed,car=0,prev){
  const s=create(seed,car)
  s.previousBuild=prev?buildProfile(prev):null
  s.act=1
  return s
}
import {buildProfile} from './seeded-run-draw-variance.js'
import {scoreRun} from './run-score-ledger.js'
import {finishCombat} from './turn-state-machine.js'
import {terminusVictory} from '../enemies/two-phase-act-bosses.js'
export function progressRun(s,clear){
  if(s.screen!=='battle')return true
  if(s.hp<=0){s.hp=0;s.screen='lost'}
  else{
    if(s.foes.some(e=>e.hp>0))return false
    s.target=-1
    clear(s)
    if(terminusVictory(s))s.screen='victory'
  }
  finishCombat(s)
  if(s.screen!=='route')s.ledger=scoreRun(s)
  return true
}
export function advanceMile(s,ln){
  if(s.mile>=60||!Number.isInteger(ln)||ln<0||ln>2)return false
  s.history.push(ln);s.mile++;s.act=Math.ceil(s.mile/10)
  return true
}

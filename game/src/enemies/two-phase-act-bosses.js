export function resolveHit(e,c,damage){
  const absorb=c.trait==='Pierce'?0:Math.min(e.guard,damage)
  const hp=Math.max(0,e.hp-damage+absorb)
  const phase=hp===0&&e.boss&&e.phase===1
  const ko=hp===0&&!phase
  const after={
    ...e,
    guard:e.guard-absorb,
    hp,
    stun:e.stun||c.trait==='Stun'
  }
  if(phase)shiftPhase(after)
  return {after,phase,ko,absorb}
}

export function applyHit(s,p){
  Object.assign(p.e,p.after)
  if(p.ko||p.phase)s.derails++
}

export function terminusVictory(s){
  return s.mile===60&&s.kind==='BOSS'&&
    s.foes.some(e=>e.boss&&e.phase===2)&&
    s.foes.every(e=>e.hp===0)
}

import { shiftPhase } from './ai-phase-shift-rules.js'
export { spawn as enemy } from './enemies-registry.js'

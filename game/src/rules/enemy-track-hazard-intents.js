export function hazardIntent(e, offset = 0) {
  return closure(e, offset) || mineAt(e, offset) || {}
}

import {
  closure,
  closeRail,
  reopen,
} from '../enemies/ai-track-lock-planner.js'
import {
  mineAt,
  exposure,
  warning,
} from '../enemies/ai-rail-mine-planner.js'

export {
  exposure as trackHazard,
  warning as mineWarning,
  closeRail as enforceHazard,
  reopen as expireHazards,
}

export function applyPlacement(s,p){
  const repaired=Math.min(s.max,s.hp+p.heal)
  s.hp=Math.max(0,repaired-p.mine)
}

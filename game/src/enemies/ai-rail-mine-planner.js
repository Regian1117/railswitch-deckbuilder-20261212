export function mineAt(foe, offset = 0) {
  const action = moveAt(foe, offset)
  if (action.move !== 'mine') return null
  const lane = targetLane(foe, action)
  return {
    kind: 'MINES',
    lane,
    threat: 'MINES ' + rails[lane],
  }
}

import { moveAt } from './ai-phase-shift-rules.js'
import {
  targetLane,
  rails,
  isClosed,
} from './ai-track-lock-planner.js'

function activeSources(state, lane) {
  const sources = []
  for (const foe of state.foes) {
    if (!foe.hp || foe.stun) continue
    const mine = mineAt(foe)
    if (mine && mine.lane === lane)
      sources.push(foe.id)
  }
  return sources
}

const contactDamage = 4

export function exposure(state, lane, resistance = 0) {
  const sources = activeSources(state, lane)
  const closed = isClosed(state, lane)
  // Contact triggers once per placement even with overlapping fields.
  const raw = sources.length ? contactDamage : 0
  const prevented = Math.min(
    raw,
    Math.max(0, resistance),
  )
  return {
    closed,
    sources,
    prevented,
    mine: raw - prevented,
    error: closed ? 'Track locked this turn' : '',
  }
}

export function warning(hazard) {
  if (!hazard.sources.length) return ''
  if (!hazard.mine) return '  /  DEFUSED'
  return '  /  MINE −' + hazard.mine
}

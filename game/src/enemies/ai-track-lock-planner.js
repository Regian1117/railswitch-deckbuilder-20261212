export function closure(foe, offset = 0) {
  const action = moveAt(foe, offset)
  const kind = kinds[action.move]
  if (!kind) return null
  const lane = targetLane(foe, action)
  return {
    kind,
    lane,
    threat: kind + ' ' + rails[lane],
  }
}

import { moveAt } from './ai-phase-shift-rules.js'

const kinds = {
  lock: 'LOCKS',
  blockade: 'BLOCKADES',
}

export const rails = ['LEFT', 'MAIN', 'RIGHT']

export function targetLane(foe, action) {
  // Veteran variants rotate one rail clockwise.
  const rotation = foe.variant || 0
  return (action.lane + rotation) % rails.length
}

export function isClosed(s, lane) {
  if (s.closed === lane) return true
  return Boolean(s.blockades?.includes(lane))
}

export function closeRail(s, action) {
  if (!Object.values(kinds).includes(action.kind))
    return false
  if (!rails[action.lane])
    throw new RangeError('Invalid closure')
  if (isClosed(s, action.lane)) return false
  // Even a reinforced wave must leave one playable track.
  const open = rails.filter((_, lane) => !isClosed(s, lane))
  if (open.length <= 1) return false
  s.blockades.push(action.lane)
  s.closed = action.lane
  return true
}

export function reopen(s) {
  const previous = s.blockades || []
  s.closed = -1
  s.blockades = []
  return previous
}

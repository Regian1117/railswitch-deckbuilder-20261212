export function telegraph(foe, offset = 0, hazard) {
  if (!offset && foe.stun)
    return { label: 'STUN', hit: 0 }
  const action = moveAt(foe, offset)
  const { move, amount = 0 } = action
  if (move === 'guard')
    return { label: 'GUARD ' + amount, guard: amount, hit: 0 }
  if (move === 'hex')
    return { label: 'HEX', hex: true, hit: 0 }
  if (move === 'jam')
    return { label: 'JAM', jam: action.jam, hit: 0 }

  const count = counts[move] || 1
  const raw = attackPower(foe) + amount
  const weakened = (foe.status?.Weak || 0) > offset
  const total = weakened ? Math.floor(raw * 0.75) : raw
  const each = Math.ceil(total / count)
  const hit = each * count
  const prefix = move === 'mine' ? 'ZAP ' : 'ATK '
  const label = count === 1
    ? prefix + hit
    : count + '×' + each
  return {
    hit,
    count,
    each,
    label,
    sunder: action.sunder || 0,
    ...hazard?.(foe, offset),
    ...(action.sunder ? { threat: 'STATIC +' + action.sunder } : {}),
  }
}

import { attackPower, moveAt } from './ai-phase-shift-rules.js'

const counts = {
  double: 2,
  triple: 3,
}

export function pattern(actions) {
  return actions.map(action => {
    const { move, amount, lane } = action
    if (lane !== undefined)
      return move + ' ' + ['L', 'M', 'R'][lane]
    if (move === 'guard') return 'guard ' + amount
    if (move === 'jam') return 'jam ' + (action.jam + 1)
    if (amount) return move + ' +' + amount
    return move
  }).join(' → ')
}

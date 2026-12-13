export function energyBudget(s) {
  const opening = s.turn === 1
  const relay = opening ? chassis(s.railcar).openingEnergy || 0 : 0
  const penalty = s.hex ? 1 : 0
  const maximum = 3 + relay - penalty
  const stored = Math.min(
    2,
    Math.max(0, s.capacitor),
  )
  const surge = Math.max(0, s.surge)
  return {
    maximum,
    stored,
    surge,
    available: maximum + stored + surge,
    relay,
    penalty,
  }
}

import { chassis } from '../signals/signals-registry.js'

export function bankEnergy(s) {
  const capacity = s.signals.some(
    (signal) => signal.hook === 'bank',
  )
    ? 2
    : 0
  const room = Math.max(0, capacity - s.capacitor)
  const banked = Math.min(s.energy, room)
  s.capacitor += banked
  s.energy -= banked
  return {
    banked,
    wasted: s.energy,
    carry: s.capacitor,
  }
}

export function energyAlert(s, playable) {
  if (!playable) return ''
  if (!s.energy) return 'Free card available'
  const canStore = s.signals.some(
    (signal) => signal.hook === 'bank',
  )
  if (!canStore) return 'Energy remains'
  const stored = Math.min(
    s.energy,
    Math.max(0, 2 - s.capacitor),
  )
  return stored
    ? s.energy + ' left · bank ' + stored
    : 'Capacitor full'
}

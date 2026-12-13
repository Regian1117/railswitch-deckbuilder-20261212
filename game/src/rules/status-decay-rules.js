export function tickStatuses(s) {
  const events = []
  for (const [index, enemy] of s.foes.entries()) {
    if (!enemy.hp) continue
    const amount = stacks(enemy, 'Burn')
    if (!amount) continue
    const { ko, phase } = burnHit(enemy, amount)
    if (ko || phase) s.derails++
    events.push({ index, amount, ko, phase })
  }
  const playerBurn = stacks(s, 'Burn')
  if (playerBurn) {
    s.hp = Math.max(0, s.hp - playerBurn)
    events.push({
      index: -1,
      amount: playerBurn,
      ko: !s.hp,
    })
  }
  return events
}
import {
  changeStacks,
  stacks,
} from './status-stack-engine.js'

import { burnHit } from './apply-rail-damage.js'

export function decayCounters(s) {
  const changes = []
  for (const actor of [s, ...s.foes]) {
    for (const name of counters) {
      if (!stacks(actor, name)) continue
      const change = changeStacks(actor, name, -1)
      changes.push({
        ...change,
        actor: actor.id ?? 'player',
      })
    }
  }
  if (s.retainBlock > 0) s.retainBlock--
  return changes
}

const counters = [
  'Burn',
  'Weak',
  'Vulnerable',
  'Static',
  'Lock',
]

export function resolveEnemies(s, rules) {
  const strikes = []
  let pendingVulnerability = false
  for (const [index, foe] of s.foes.entries()) {
    const action = rules.intent(
      foe,
      0,
      rules.hazardIntent,
    )
    const id = foe.id
    if (!foe.hp || !s.hp) {
      strikes.push({
        id,
        index,
        negated: true,
        badge: 'NEGATED',
        hit: action.hit,
        blocked: 0,
        taken: 0,
      })
      continue
    }
    const damage = incomingDamage(s, action.hit)
    const result = resolveHits(s, damage, action.count || 1)
    injectJam(s, action.jam)
    if (action.sunder) changeStacks(s, 'Static', action.sunder)
    foe.guard = action.guard || 0
    if (action.hex) {
      s.hex = true
      if (foe.boss) changeStacks(s, 'Static', 2)
    }
    rules.enforceHazard(s, action)
    if (action.kind === 'LOCKS') {
      changeStacks(s, 'Lock', 2)
    }
    if (action.kind === 'MINES' && foe.boss) {
      // Apply after all strikes so the forecast for this phase stays valid.
      pendingVulnerability = true
    }
    foe.stun = false
    foe.step++
    strikes.push({
      id,
      index,
      ...result,
      badge: action.label,
      negated: false,
    })
  }
  if (pendingVulnerability) changeStacks(s, 'Vulnerable', 2)
  return strikes
}

import { incomingDamage } from '../rules/three-turn-intent-forecast.js'

import { applyAttack } from '../rules/block-and-guard-rules.js'

import { changeStacks } from '../rules/status-stack-engine.js'

import { injectJam } from '../enemies/encounter-wave-director.js'

function resolveHits(s, damage, count) {
  const hits = []
  let remaining = damage
  while (count > 0) {
    const amount = Math.ceil(remaining / count--)
    hits.push(applyAttack(s, amount))
    remaining -= amount
  }
  const sum = key => hits.reduce((total, hit) => total + hit[key], 0)
  return {
    ...hits.at(-1),
    hits,
    hit: damage,
    taken: sum('taken'),
    blocked: sum('blocked'),
    shielded: sum('shielded'),
  }
}

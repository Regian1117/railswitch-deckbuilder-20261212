export function railDamage(
  s,
  enemy,
  form,
  base,
  combo,
) {
  const scaled = base * combo.mult
  const raw = scaled + combo.burst + form.strike
  const weak = stacks(s, 'Weak') > 0
  const vulnerable =
    stacks(enemy, 'Vulnerable') > 0
  const power = weak
    ? Math.floor(raw * 0.75)
    : raw
  const amplified = vulnerable
    ? Math.floor(power * 1.5)
    : power
  const strike = armorStrike(
    enemy,
    form,
    amplified,
  )
  const exposed = {
    ...enemy,
    guard: strike.guard,
  }
  const hit = resolveHit(
    exposed,
    form,
    strike.damage,
  )
  return {
    ...restoreArmor(hit, strike),
    damage: strike.damage,
    raw,
    scaled,
    weak,
    vulnerable,
    hpLoss: hit.phase
      ? enemy.hp
      : enemy.hp - hit.after.hp,
  }
}
import {
  armorStrike,
  restoreArmor,
} from './pierce-and-shatter-rules.js'

import { stacks } from './status-stack-engine.js'

import { resolveHit } from '../enemies/two-phase-act-bosses.js'

export function burnHit(enemy, amount) {
  const hit = resolveHit(
    enemy,
    { trait: 'Pierce' },
    amount,
  )
  Object.assign(enemy, hit.after)
  return hit
}

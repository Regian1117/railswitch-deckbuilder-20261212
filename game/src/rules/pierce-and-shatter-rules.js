export function armorStrike(enemy, form, raw) {
  const guard = Math.max(0, enemy.guard || 0)
  const fortified = guard > 0
  const fullPierce = form.trait === 'Pierce'
  const attack = Math.max(0, Math.floor(raw))
  if (!attack || !fortified) {
    return {
      guard,
      shattered: 0,
      pierced: 0,
      damage: attack,
      bonus: 0,
      broken: false,
    }
  }
  const bonus = Math.max(0, form.fortified || 0)
  const shattered = Math.min(
    guard,
    form.shatter || 0,
  )
  const remaining = guard - shattered
  const broken = remaining === 0
  const burst = broken ? shattered : 0
  const damage = attack + bonus + burst
  const pierced = fullPierce
    ? remaining
    : Math.min(remaining, form.pierce || 0)
  return {
    guard: remaining - pierced,
    shattered,
    pierced,
    damage,
    bonus,
    burst,
    broken,
  }
}

export function restoreArmor(hit, strike) {
  const after = { ...hit.after }
  // Pierced armor is bypassed for this strike, not consumed.
  if (!hit.phase) after.guard += strike.pierced
  return {
    ...hit,
    after,
    shattered: strike.shattered,
    pierced: strike.pierced,
    armorBurst: strike.burst || 0,
  }
}

export function guardGain(form, bonus, lane) {
  const siding = lane === 0 ? 4 : 0
  const armor = lane === 0 ? form.armor : 0
  const printed = Math.max(
    0,
    form.block - siding - armor,
  )
  return {
    block: printed + siding + armor + bonus.block,
    armor,
    siding,
    barrier: form.barrier || 0,
    buffer: form.retainBlock || 0,
  }
}

export function grantGuard(s, p) {
  s.block += p.block
  s.barrier += p.barrier
  s.retainBlock = Math.max(
    s.retainBlock,
    p.buffer,
  )
}

export function absorbAttack(s, hit) {
  const damage = Math.max(0, hit)
  const blocked = Math.min(s.block, damage)
  const remainder = damage - blocked
  const shielded = Math.min(
    s.barrier || 0,
    remainder,
  )
  const taken = remainder - shielded
  return {
    hit: damage,
    blocked,
    shielded,
    taken,
    block: s.block - blocked,
    barrier: (s.barrier || 0) - shielded,
    hp: Math.max(0, s.hp - taken),
  }
}

export function applyAttack(s, hit) {
  const result = absorbAttack(s, hit)
  s.block = result.block
  s.barrier = result.barrier
  s.hp = result.hp
  return result
}

export function retainGuard(s) {
  const retained = Math.min(
    s.block,
    s.retainBlock,
  )
  s.block = retained
  s.barrier = 0
  return retained
}

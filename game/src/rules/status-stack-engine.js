export function stacks(actor, name) {
  if (!Object.hasOwn(limits, name))
    throw new RangeError('Unknown status ' + name)
  return clamp(actor.status?.[name], limits[name])
}

const limits = {
  Burn: 99,
  Vulnerable: 9,
  Static: 3,
  Lock: 3,
  Weak: 9,
}

function clamp(value, cap) {
  if (!Number.isFinite(value)) return 0
  return Math.max(
    0,
    Math.min(cap, Math.trunc(value)),
  )
}

export function changeStacks(actor, name, delta) {
  const before = stacks(actor, name)
  const after = clamp(
    before + delta,
    limits[name],
  )
  actor.status = { ...actor.status }
  if (after) actor.status[name] = after
  else delete actor.status[name]
  return {
    name,
    before,
    after,
    delta: after - before,
  }
}

export function procStatus(actor, form) {
  if (actor.hp <= 0 || !form.proc) return null
  const duration = form.proc === 'Burn' ? 3 : 2
  return changeStacks(actor, form.proc, duration)
}

export function statusSummary(actor) {
  const labels = []
  for (const name of Object.keys(limits)) {
    const count = stacks(actor, name)
    if (count) labels.push(name + ' ' + count)
  }
  return labels.join(' · ')
}

export function drawSalt(seed, encounter, cycle) {
  let hash = 2166136261
  for (const number of [seed, encounter, cycle]) {
    hash = Math.imul(
      hash ^ (number >>> 0),
      16777619,
    )
    hash ^= hash >>> 16
  }
  return hash >>> 0
}

export function buildProfile(s) {
  const counts = {}
  for (const card of s.deck) {
    const key =
      'card/' + card.id + '/' + card.rank
    counts[key] = (counts[key] || 0) + 1
  }
  for (const signal of s.signals) {
    counts['signal/' + signal.id] = 1
  }
  const lanes = [0, 0, 0]
  for (const card of s.deck) {
    lanes[card.lane]++
  }
  return {
    seed: s.seed,
    mile: s.mile,
    counts,
    lanes,
  }
}

export function divergence(previous, current) {
  if (!previous) return null
  const keys = new Set([
    ...Object.keys(previous.counts),
    ...Object.keys(current.counts),
  ])
  let shared = 0,
    total = 0
  for (const key of keys) {
    const a = previous.counts[key] || 0
    const b = current.counts[key] || 0
    shared += Math.min(a, b)
    total += Math.max(a, b)
  }
  return {
    previous: previous.seed,
    shared,
    total,
    distance: total ? 1 - shared / total : 0,
  }
}

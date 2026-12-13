export function evolve(card, profile) {
  const { track, effect } = profile
  const rank = card.rank || 0
  const left = track === 0
  const main = track === 1
  const armor = left ? rank + (effect.armor || 0) : 0
  const strike = main ? rank + (effect.strike || 0) : 0
  const coins = track === 2 ? rank + (effect.coins || 0) : 0
  const base = card.type === 'BLOCK' ? card.value : 0
  const draw = card.type === 'DRAW' ? card.value : 0
  const trait = card.trait
  return {
    ...card,
    ...effect,
    lane: track,
    armor,
    strike,
    coins,
    block: base + armor + (left ? 4 : 0) + (trait === '+3 Block' ? 3 : 0),
    draw: draw + (effect.draw || 0) + (drawTraits[trait] || 0),
    heal: trait === 'Repair 2' ? 2 : 0,
    proc: effect.proc || statuses[trait],
  }
}

const drawTraits = { 'Draw 1': 1, 'Draw 2': 2 }
const statuses = { Weak: 'Weak', Derailed: 'Vulnerable' }

export function contextualize(form, state, route, combo, incoming) {
  const result = { ...form }
  if (form.reflect)
    result.strike += Math.min(incoming, form.reflect)
  if (form.surge && combo.overdrive)
    result.strike += form.surge
  if (form.velocity)
    result.strike += form.velocity * Math.min(4, state.combo)
  if (route.firstSide && route.dest === 'DEPOT')
    result.block += form.depot || 0
  if (route.firstSide && route.dest === 'FORGE')
    result.coins += form.forge || 0
  return result
}

export function profiles(card) {
  return card.tracks.map((effect, track) => ({
    id: card.id,
    track,
    effect,
    armor: Number(track === 0),
    strike: Number(track === 1),
    coins: Number(track === 2),
  }))
}

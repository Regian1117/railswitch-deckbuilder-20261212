export function catalog() {
  return library
}

import { cardRegistry } from '../cards/cards-registry.js'
import { enemyRegistry } from '../enemies/enemies-registry.js'
import { signals, railcars } from '../signals/signals-registry.js'

const acts = [
  'FROST PASS',
  'ALPINE VIADUCT',
  'GLACIER LOOP',
  'PRISM RIDGE',
  'AURORA SPAN',
  'TERMINUS',
]

const library = {
  cards: cardRegistry.cards,
  forms: cardRegistry.forms,
  tags: cardRegistry.index,
  signals,
  railcars: railcars.map(car => car.name),
  chassis: railcars,
  foes: enemyRegistry.foes,
  bosses: enemyRegistry.bosses,
  acts,
  miles: acts.length * 10,
}

for (const [key, size] of Object.entries({
  cards: 120,
  forms: 360,
  signals: 36,
  chassis: 4,
  foes: 48,
  bosses: 12,
})) {
  const entries = library[key]
  if (entries.length !== size)
    throw new Error('Incomplete catalog: ' + key)
  if (key === 'forms') continue
  const names = new Set(entries.map(entry => entry.name))
  if (names.size !== size)
    throw new Error('Duplicate names: ' + key)
}

export function draftPools(s) {
  return {
    cards: cardRegistry.draft(s.bosses),
    rares: cardRegistry.rares(s.bosses),
    signals,
  }
}

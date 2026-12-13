export function tagCard(card) {
  const tags = new Set([card.type, card.family])
  if (card.cost === 0) tags.add('free')
  if (card.cost >= 2) tags.add('heavy')
  if (card.curse) tags.add('jam')
  if (card.ignite) tags.add('surge')
  if (card.trait) tags.add(card.trait)
  if (card.trait.startsWith('Draw')) tags.add('DRAW')
  if (card.trait === 'Derailed') tags.add('Vulnerable')
  for (const effect of card.tracks) {
    for (const [key, value] of Object.entries(effect)) {
      tags.add(key === 'proc' ? value : key)
      if (defensive.has(key)) tags.add('defense')
      if (movement.has(key)) tags.add('tempo')
      if (key === 'forge' || key === 'depot')
        tags.add('station')
    }
  }
  return [...tags]
}

const defensive = new Set([
  'reflect',
  'armor',
  'retainBlock',
  'barrier',
])

const movement = new Set([
  'velocity',
  'discount',
  'draw',
  'scry',
  'shunt',
])

export function synergyIndex(cards) {
  const index = new Map()
  for (const card of cards) {
    for (const tag of card.tags) {
      if (!index.has(tag)) index.set(tag, [])
      index.get(tag).push(card)
    }
  }
  return index
}

export function forgePool(index, bosses) {
  const rares = [
    ...index.get('rare-viaduct'),
    ...index.get('rare-forge'),
  ]
  if (bosses > 0) rares.push(...index.get('boss-trophy'))
  return rares
}

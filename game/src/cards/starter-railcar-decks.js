export function startingDeck(car, cards) {
  const index = new Map(cards.map(card => [card.name, card]))
  const deck = []
  for (const [name, copies] of car.starters) {
    const card = index.get(name)
    if (!card || card.curse)
      throw new Error('Invalid starter ' + name)
    if (!Number.isInteger(copies) || copies < 1)
      throw new RangeError('Invalid starter count')
    for (let i = 0; i < copies; i++) deck.push(card)
  }

  for (const signature of car.signatures) {
    const card = index.get(signature.name)
    if (card?.chassis !== car.chassis)
      throw new Error('Missing signature ' + signature.name)
    deck.push(card)
  }
  checkCoverage(deck)
  return deck
}

function checkCoverage(deck) {
  if (deck.length !== 18)
    throw new Error('Expected 18 starting cards')
  const affordable = deck.filter(card => card.cost <= 1)
  for (const lane of [0, 1, 2]) {
    if (!affordable.some(card => card.lane === lane))
      throw new Error('Missing cheap placement on track ' + lane)
  }
  if (!affordable.some(card => card.type === 'DMG'))
    throw new Error('Missing opening attack')
  if (!deck.some(card => card.type === 'BLOCK'))
    throw new Error('Missing defense')
}

export function signatures(cars) {
  const pool = []
  for (const car of cars) {
    const rails = new Set()
    for (const card of car.signatures) {
      rails.add(card.lane)
      pool.push({
        ...card,
        chassis: car.chassis,
        family: 'signature',
      })
    }
    if (rails.size !== 3)
      throw new Error('Incomplete signature set ' + car.name)
  }
  return pool
}

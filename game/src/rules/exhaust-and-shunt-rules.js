export function routePlayed(s, card, form, deal) {
  if (s.exhaust.includes(card) && card.unique) {
    throw new Error(
      'Unique card already exhausted',
    )
  }
  const exhaust =
    card.exhaust || card.trait === 'Exhaust'
  const shunt = form.shunt && s.discard.length > 0
  let recovered = null
  if (shunt) {
    const index = shuntIndex(s.discard, form.lane)
    if (index >= 0) {
      recovered = s.discard.splice(index, 1)[0]
      s.draw.push(recovered)
    }
  }
  if (!exhaust) {
    s.discard.push(card)
    return {
      pile: 'discard',
      recovered,
      drawn: [],
    }
  }
  s.exhaust.push(card)
  const count = exhaustBonus(s, card)
  const drawn = deal(s, count)
  s.exhaustDraws += drawn.length
  return { pile: 'exhaust', recovered, drawn }
}

function shuntIndex(discard, lane) {
  const matches = discard.findLastIndex(
    (card) => !card.curse && card.lane === lane,
  )
  if (matches >= 0) return matches
  return discard.findLastIndex(
    (card) => !card.curse,
  )
}

function exhaustBonus(s, card) {
  const signal = s.signals.some(
    (item) => item.hook === 'exhaust',
  )
  const base = card.exhaustDraw || 0
  return Math.min(
    10 - s.hand.length,
    base + Number(signal),
  )
}

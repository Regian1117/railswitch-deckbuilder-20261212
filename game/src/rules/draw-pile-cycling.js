export function cycleDraw(s, count) {
  if (!Number.isFinite(count) || count < 0) {
    throw new RangeError('Invalid draw count')
  }
  const drawn = []
  const limit = Math.min(
    10 - s.hand.length,
    Math.max(0, Math.trunc(count)),
  )
  while (drawn.length < limit) {
    if (!s.draw.length && !refill(s)) break
    const card = s.draw.pop()
    s.hand.push(card)
    drawn.push(card)
    if (card.onDraw) {
      s.drawTriggers.push({
        id: card.id,
        effect: card.onDraw,
      })
      if (card.onDraw === 'surge') s.energy++
      if (card.onDraw === 'curse')
        s.hp = Math.max(0, s.hp - 1)
    }
  }
  return drawn
}

import { shuffleDeck } from '../flow/shuffle-deck-seeded.js'

export function nextCycle(s) {
  return shuffleDeck(
    s.discard,
    s.seed,
    s.mile,
    s.cycle + 1,
  )
}

function refill(s) {
  if (!s.discard.length) return false
  s.draw = nextCycle(s)
  s.discard = []
  s.cycle++
  s.drawTriggers.push({
    effect: 'shuffle',
    cycle: s.cycle,
    size: s.draw.length,
  })
  return true
}

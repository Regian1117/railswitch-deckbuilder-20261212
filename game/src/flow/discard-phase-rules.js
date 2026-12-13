export function discardHand(s) {
  const kept = [],
    discarded = []
  for (const card of s.hand) {
    if (canRetain(s, card, kept)) {
      kept.push(card)
    } else {
      discarded.push(card)
    }
  }
  s.hand = []
  s.retained = kept
  s.discard.push(...discarded)
  s.selected = -1
  s.page = 0
  const triggers = []
  for (const signal of s.signals) {
    const matching = discarded.filter(
      (card) => card.lane === signal.lane,
    )
    if (!matching.length) continue
    if (signal.hook === 'discarded') {
      const coins = Math.min(3, matching.length)
      s.gold += coins
      triggers.push({ id: signal.id, coins })
    }
    if (
      signal.hook === 'paired' &&
      matching.length >= 2
    ) {
      s.surge++
      triggers.push({ id: signal.id, energy: 1 })
    }
  }
  return { kept, discarded, triggers }
}

function canRetain(s, card, kept) {
  if (card.curse) return false
  if (card.retainUntilPlayed) return true
  if (
    card.rank === 1 &&
    card.lane === 0 &&
    s.signals.some((signal) => signal.hook === 'retain')
  ) {
    return kept.length < 2
  }
  if (card.retain) return true
  if (kept.length) return false
  return card.rank === 2 && card.lane === s.locked
}

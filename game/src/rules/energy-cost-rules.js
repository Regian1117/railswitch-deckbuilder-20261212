export function energyCost(s, card, lane) {
  const printed = Math.max(0, card.cost)
  if (
    card.id === 3 ||
    card.flare ||
    s.freeLane === lane
  ) {
    return {
      printed,
      cost: 0,
      free: true,
      signal: null,
      reduction: printed,
      consumeLane: s.freeLane === lane,
    }
  }
  const overload =
    s.overload && card.type === 'DMG' ? 1 : 0
  const temporary = Math.max(0, s.discount || 0)
  const surcharge = s.status?.Static || 0
  let cost = Math.max(
    0,
    printed + surcharge - overload - temporary,
  )
  const signal = s.signals.find(
    (item) =>
      item.lane === lane &&
      (item.discount || item.hook === 'discount') &&
      !s.usedSignals.includes(item.id),
  )
  const use = cost > 0 && signal
  if (use)
    cost = Math.max(
      0,
      cost - (signal.discount || 1),
    )
  return {
    printed,
    cost,
    free: cost === 0,
    signal: use ? signal.id : null,
    reduction: printed + surcharge - cost,
    consumeLane: false,
    overload,
    temporary,
  }
}

export function consumeCost(s, quote) {
  if (quote.consumeLane) s.freeLane = null
  if (quote.signal !== null)
    s.usedSignals.push(quote.signal)
  if (quote.overload) s.overload = false
  if (quote.temporary) s.discount = 0
}

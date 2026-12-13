export function peekTrack(
  s,
  count,
  lane = s.locked,
) {
  const size = Math.min(count, 10 - s.hand.length)
  if (size <= 0) return []
  const top = s.draw.slice(-size).reverse()
  const missing = size - top.length
  if (missing > 0) {
    const recycled = nextCycle(s)
    top.push(
      ...recycled.slice(-missing).reverse(),
    )
  }
  return top.map((card, index) => ({
    card,
    index,
    aligned: lane === card.lane,
    recycled: index >= s.draw.length,
  }))
}

import { nextCycle } from './draw-pile-cycling.js'

export function scout(s, depth, lane) {
  if (!depth || !s.draw.length) return []
  const top = s.draw.splice(-depth).reverse()
  const keep = [],
    removed = []
  for (const card of top) {
    if (card.curse) removed.push(card)
    else keep.push(card)
  }
  keep.sort(
    (a, b) =>
      Number(b.lane === lane) -
      Number(a.lane === lane),
  )
  s.draw.push(...keep.reverse())
  s.discard.push(...removed)
  return removed
}

export function drawHint(s, lane) {
  const [next] = peekTrack(s, 1, lane)
  if (!next) return ''
  return (
    (next.aligned ? 'MATCH ' : 'NEXT ') +
    next.card.name
  )
}

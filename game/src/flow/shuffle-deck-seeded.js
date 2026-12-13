export function shuffleDeck(
  cards,
  seed,
  encounter,
  cycle = 0,
) {
  const result = cards.slice()
  const salt = drawSalt(seed, encounter, cycle)
  const next = stream(salt)
  for (
    let end = result.length - 1;
    end > 0;
    end--
  ) {
    const index = bounded(next, end + 1)
    const last = result[end]
    result[end] = result[index]
    result[index] = last
  }
  return result
}

import { drawSalt } from './seeded-run-draw-variance.js'
// The draw stream is isolated from station rewards and enemy rolls.

function stream(seed) {
  let state = seed >>> 0
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0
    let value = state
    value = Math.imul(
      value ^ (value >>> 15),
      value | 1,
    )
    value ^=
      value +
      Math.imul(value ^ (value >>> 7), value | 61)
    return (value ^ (value >>> 14)) >>> 0
  }
}

function bounded(next, size) {
  const span = 0x100000000
  const limit = span - (span % size)
  let sample = next()
  while (sample >= limit) {
    sample = next()
  }
  return sample % size
}

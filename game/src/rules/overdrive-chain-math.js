export function chainPlan(s, lane, form) {
  const combo = alignment(s, lane, form)
  // Only consecutive placements count toward precision.
  const previous = s.chain || []
  const chain = previous.concat(lane).slice(-3)
  const ordered =
    chain.length === 3 &&
    chain.every((rail, index) => rail === index)
  const precision = ordered && combo.overdrive
  const extra = precision
    ? Math.min(8, 2 + s.combo * 2)
    : 0
  const burst = combo.burst + extra
  return {
    ...combo,
    chain,
    ordered,
    precision,
    burst,
    extra,
    charge: precision ? 1 : 0,
  }
}
import {
  alignment,
  activate,
} from './three-track-overdrive-combo.js'

export function commitChain(s, p) {
  activate(s, p)
  s.chain = p.chain
  if (p.overdrive) {
    s.overload = true
    s.surge += p.charge
  }
  if (p.precision) {
    s.capacitor = Math.min(2, s.capacitor + 1)
  }
}

export function chainHint(s) {
  if (s.boosted) return 'Overdrive spent'
  const last = s.chain.at(-1)
  const prior = s.chain.at(-2)
  if (prior === 0 && last === 1)
    return 'Right completes precision chain'
  if (last === 0)
    return 'Main then Right for precision'
  return 'Left → Main → Right'
}

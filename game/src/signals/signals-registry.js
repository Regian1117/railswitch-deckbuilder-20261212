export const railcars = [vane, warden, coupler, express]

import { vane } from './railcar-vane.js'
import { warden } from './railcar-warden.js'
import { coupler } from './railcar-coupler.js'
import { express } from './railcar-express.js'

import { siding } from './signals-left-siding.js'
import { main } from './signals-mainline.js'
import { right } from './signals-right-switch.js'
import { economy } from './signals-economy.js'
import { boss } from './signals-boss-relics.js'

export const signals = [
  ...siding,
  ...main,
  ...right,
  ...economy,
  ...boss,
]

export function chassis(id) {
  const car = railcars[id]
  if (!car || car.id !== id)
    throw new RangeError('Unknown railcar ' + id)
  return car
}

function checkRegistry(entries) {
  const names = new Set()
  for (const [id, entry] of entries.entries()) {
    if (id !== entry.id || names.has(entry.name))
      throw new Error('Invalid registry entry ' + entry.name)
    names.add(entry.name)
  }
}

checkRegistry(railcars)
checkRegistry(signals)
for (const signal of signals) {
  if (![0, 1, 2].includes(signal.lane) || signal.power <= 0)
    throw new Error('Invalid signal ' + signal.name)
}

export function unclaimed(state) {
  const owned = new Set(state.signals.map(item => item.id))
  const candidates = signals.filter(item => !owned.has(item.id))
  const trophies = candidates.filter(item => boss.includes(item))
  if (state.kind === 'BOSS' && trophies.length)
    return trophies
  return candidates
}

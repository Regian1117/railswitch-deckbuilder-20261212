export function wave(state, kind, random) {
  const { mile } = state
  const act = Math.ceil(mile / 10)
  const roll = size => random(state, size)
  if (kind === 'BOSS') {
    const pool = enemyRegistry.bosses.filter(unit => unit.act === act)
    const boss = pool[roll(pool.length)]
    return [spawn(boss.id, mile)]
  }

  const elite = kind === 'ELITE'
  const ids = elite
    ? elitePair(act, roll)
    : patrol(act, mile, roll)
  return ids.map((id, slot) =>
    spawn(id, mile, elite && slot === 0, roll(2)))
}

import { enemyRegistry, spawn } from './enemies-registry.js'
import { elitePair } from './elite-encounter-tables.js'

function patrol(act, mile, roll) {
  const pool = enemyRegistry.foes.filter(unit => unit.act === act)
  const lead = pool[roll(pool.length)]
  if (mile <= 6) return [lead.id]
  const options = pool.filter(unit => compatible(lead, unit))
  const escort = options[roll(options.length)]
  return [lead.id, escort.id]
}

function compatible(lead, escort) {
  if (lead.id === escort.id) return false
  // Avoid two simultaneous hand disruptions.
  return lead.actions.every((action, step) => {
    const other = escort.actions[step]
    if (!disruptive(action)) return true
    return !disruptive(other)
  })
}

function disruptive(action) {
  return action.move === 'jam' || action.move === 'hex'
}

export function injectJam(state, jam) {
  if (jam === undefined) return
  const card = cardRegistry.jams[jam]
  if (!card) throw new RangeError('Unknown rail jam')
  state.discard.push(card)
}

import { cardRegistry } from '../cards/cards-registry.js'

export function launchRun(
  create,
  seed,
  railcar = 0,
  previous,
) {
  const state = create(seed, railcar)
  state.previousBuild = previous
    ? buildProfile(previous)
    : null
  state.act = 1
  return state
}

import { buildProfile } from './seeded-run-draw-variance.js'

import { scoreRun } from './run-score-ledger.js'

import { finishCombat } from './turn-state-machine.js'

import { terminusVictory } from '../enemies/two-phase-act-bosses.js'

export function progressRun(s, clear) {
  if (s.screen !== 'battle') return true
  if (s.hp <= 0) {
    s.hp = 0
    s.screen = 'lost'
  } else {
    if (s.foes.some((enemy) => enemy.hp > 0))
      return false
    s.target = -1
    clear(s)
    if (terminusVictory(s)) s.screen = 'victory'
  }
  finishCombat(s)
  if (s.screen !== 'route') {
    s.ledger = scoreRun(s)
  }
  return true
}

export function advanceMile(s, lane) {
  if (s.mile >= 60) return false
  if (
    !Number.isInteger(lane) ||
    lane < 0 ||
    lane > 2
  )
    return false
  s.history.push(lane)
  s.mile++
  s.act = Math.ceil(s.mile / 10)
  return true
}

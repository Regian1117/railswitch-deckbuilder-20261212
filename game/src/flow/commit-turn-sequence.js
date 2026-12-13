export function commitTurn(s, rules, finish) {
  if (!mayCommit(s)) return
  movePhase(s, 'COMMIT_GUARD')
  const discard = discardHand(s)
  const budget = bankEnergy(s)
  const ticks = tickStatuses(s)
  const result = {
    discard,
    budget,
    ticks,
    strikes: [],
    taken: 0,
    retained: 0,
  }
  if (finish(s, rules.clear)) {
    return { ...result, screen: s.screen }
  }
  rules.expireHazards(s)
  movePhase(s, 'ENEMY_ACT')
  result.strikes = resolveEnemies(s, rules)
  movePhase(s, 'RESOLVE_END')
  result.taken = result.strikes.reduce(
    (total, event) => total + event.taken,
    0,
  )
  result.retained = retainGuard(s)
  result.decay = decayCounters(s)
  if (!finish(s, rules.clear)) {
    s.turn++
    movePhase(s, 'PLAYER_DRAW')
    rules.startTurn(s)
    if (!s.hp) finish(s, rules.clear)
  }
  return { ...result, screen: s.screen }
}
import {
  mayCommit,
  movePhase,
} from './turn-state-machine.js'

import { discardHand } from './discard-phase-rules.js'

import { bankEnergy } from '../rules/energy-surge-budget.js'
import {
  tickStatuses,
  decayCounters,
} from '../rules/status-decay-rules.js'

import { resolveEnemies } from './enemy-phase-resolver.js'

import { retainGuard } from '../rules/block-and-guard-rules.js'

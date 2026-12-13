export function beginTurn(s, services) {
  const {
    resetCombo,
    beginHistory,
    energyBudget,
    deal,
  } = services
  const opening = s.turn === 1
  if (opening) {
    s.exhaust = []
    s.retained = []
    s.status = {}
    s.capacitor = 0
    s.surge = 0
    s.barrier = 0
    s.retainBlock = 0
    s.cycle = 0
    s.closed = -1
    s.blockades = []
  } else {
    // Guard was settled before its retention counter decayed.
    s.block = Math.max(0, s.block)
  }
  s.retainBlock = Math.max(s.retainBlock, chassis(s.railcar).retention || 0)
  resetCombo(s)
  beginHistory(s)
  s.chain = []
  s.discount = 0
  s.freeLane = null
  s.usedSignals = []
  s.drawTriggers = []
  s.exhaustDraws = 0
  s.overload = false
  s.hand = s.retained.splice(0)
  s.target = s.foes.findIndex((foe) => foe.hp > 0)
  const budget = energyBudget(s)
  s.energyMax = budget.maximum
  s.energy = budget.available
  s.capacitor = 0
  s.surge = 0
  s.hex = false
  const count = Math.max(0, 5 - s.hand.length)
  const drawn = deal(s, count)
  services.movePhase(s, 'PLAYER_ACT')
  return {
    opening,
    budget,
    drawn,
    retained: s.hand.length - drawn.length,
    target: s.target,
  }
}

import { chassis } from '../signals/signals-registry.js'

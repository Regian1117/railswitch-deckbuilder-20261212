export function signalBonus(s,lane,firstSide,overdrive){
  return evaluate(s, {
    lane,
    firstSide,
    overdrive,
  })
}

import { evaluate, describe } from './signal-trigger-bus.js'
import { signals } from './signals-registry.js'

export function stationSignals(s){
  const rewards = evaluate(s, { station: true })
  s.gold += rewards.gold
  const before = s.hp
  s.hp = Math.min(s.max, s.hp + rewards.heal)
  return {
    gold: rewards.gold,
    repaired: s.hp - before,
  }
}

export function effect(signal){
  return describe(signal)
}

export function signalCatalog(){
  return signals
}

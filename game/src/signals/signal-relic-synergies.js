export function signalBonus(s,lane,firstSide,overdrive){
  return evaluate(s,{lane,firstSide,overdrive})
}
import {evaluate,describe} from './signal-trigger-bus.js'
import {signals} from './signals-registry.js'
export function stationSignals(s){
  const rw=evaluate(s,{station:true})
  s.gold+=rw.gold
  const bf=s.hp
  s.hp=Math.min(s.max,s.hp+rw.heal)
  return {
    gold:rw.gold,
    repaired:s.hp-bf,
  }
}
export function effect(sg){
  return describe(sg)
}
export function signalCatalog(){
  return signals
}
export function ownedSignalCount(s){
  return s.signals?.length||0
}
export function hasSignalHook(s,hook){
  return Boolean(s.signals?.some(x=>x.hook===hook))
}

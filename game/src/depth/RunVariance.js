export function run(seed,railcar=0){
  const {hp}=chassis(railcar)
  const s={seed,rng:seed,railcar,max:hp,hp,gold:60,mile:1,
    deck:cardRegistry.deck(railcar),
    signals:[],bosses:0,derails:0,switches:0,overdrives:0,history:[],overlay:'',page:0}
  battle(s)
  return s
}
import {forge} from '../cards/track-form-card-catalog.js'
import {stationSignals} from '../signals/signal-relic-synergies.js'
import {wave} from '../enemies/encounter-wave-director.js'
import {cardRegistry} from '../cards/cards-registry.js'
import {chassis,unclaimed} from '../signals/signals-registry.js'
import {catalog,draftPools} from '../data/Catalog.js'
export {catalog}
import {station} from '../map/viaduct-branching-route-map.js'
import {resetRoute,canTravel} from '../rules/first-side-card-locks-station.js'
import {resetCombo} from '../rules/three-track-overdrive-combo.js'
import {beginHistory} from '../flow/undo-last-card-snap.js'
export {station,forge}
export const numerals=['I','II','III','IV','V','VI']
export const miles=catalog().miles
export function random(s,n){
  s.rng=(Math.imul(1664525,s.rng)+1013904223)>>>0
  return Math.floor(s.rng/4294967296*n)
}
function shuffle(s,list){
  const pool=list.slice(),result=[]
  while(pool.length)result.push(...pool.splice(random(s,pool.length),1))
  return result
}
import * as rules from '../rules/rules-registry.js'
import * as flow from '../flow/flow-registry.js'
export const deal=rules.cycleDraw
export function startTurn(s){
  return rules.beginTurn(s,{resetCombo,beginHistory,deal,
    energyBudget:rules.energyBudget,movePhase:flow.movePhase})
}
export function battle(s,kind='BATTLE'){
  const foes=wave(s,kind,random)
  resetRoute(s)
  Object.assign(s,{screen:'battle',kind,foes,block:chassis(s.railcar).openingBlock||0,
    workshop:false,draw:flow.shuffleDeck(s.deck,s.seed,s.mile),discard:[],hex:false,turn:1})
  flow.openCombat(s)
  startTurn(s)
  if(!s.hp)clear(s)
}
export function advance(s,lane){
  return flow.visit(s,lane,{station,stationSignals,battle,canTravel,shuffle,...draftPools(s)})
}
export function choose(s,i){
  return flow.selectOffer(s,i,random)
}
export function clear(s){
  return flow.progressRun(s,reward)
}
function reward(s){
  s.gold+=s.kind==='ELITE'?60:25
  s.hp=Math.min(s.max,s.hp+(s.kind==='BOSS'?30:6))
  if(s.kind==='BOSS')s.bosses++
  if(s.kind!=='BATTLE'){
    const candidates=unclaimed(s)
    if(candidates.length)s.signals.push(candidates[random(s,candidates.length)])
  }
  s.screen='route'
}

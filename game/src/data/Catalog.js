export function catalog(){
  return library
}
import {cardRegistry} from '../cards/cards-registry.js'
import {enemyRegistry} from '../enemies/enemies-registry.js'
import {signals,railcars} from '../signals/signals-registry.js'
const acts=['FROST PASS','ALPINE VIADUCT','GLACIER LOOP','PRISM RIDGE','AURORA SPAN','TERMINUS']
const library={
  cards:cardRegistry.cards,forms:cardRegistry.forms,tags:cardRegistry.index,signals,
  railcars:railcars.map(c=>c.name),chassis:railcars,
  foes:enemyRegistry.foes,bosses:enemyRegistry.bosses,acts,miles:acts.length*10,
}
for(const [k,size] of Object.entries({cards:120,forms:360,signals:36,chassis:4,foes:48,bosses:12})){
  const entries=library[k]
  if(entries.length!==size)throw new Error('Incomplete catalog: '+k)
  if(k==='forms')continue
  if(new Set(entries.map(e=>e.name)).size!==size)throw new Error('Duplicate names: '+k)
}
export function draftPools(s){
  return {
    cards:cardRegistry.draft(s.bosses),
    rares:cardRegistry.rares(s.bosses),
    signals,
  }
}
export function actTitle(mile){
  return acts[Math.floor((mile-1)/10)]||acts[0]
}

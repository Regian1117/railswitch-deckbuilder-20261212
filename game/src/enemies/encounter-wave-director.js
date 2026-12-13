export function wave(state,kind,random){
  const {mile}=state,act=Math.ceil(mile/10),roll=n=>random(state,n)
  if(kind==='BOSS'){
    const pool=enemyRegistry.bosses.filter(u=>u.act===act)
    return [spawn(pool[roll(pool.length)].id,mile)]
  }
  const elite=kind==='ELITE'
  const ids=elite?elitePair(act,roll):patrol(act,mile,roll)
  return ids.map((id,slot)=>spawn(id,mile,elite&&slot===0,roll(2)))
}
import {enemyRegistry,spawn} from './enemies-registry.js'
import {elitePair} from './elite-encounter-tables.js'
import {cardRegistry} from '../cards/cards-registry.js'
function patrol(act,mile,roll){
  const pool=enemyRegistry.foes.filter(u=>u.act===act)
  const lead=pool[roll(pool.length)]
  if(mile<=6)return [lead.id]
  const options=pool.filter(u=>compatible(lead,u))
  return [lead.id,options[roll(options.length)].id]
}
function compatible(lead,escort){
  if(lead.id===escort.id)return false
  return lead.actions.every((a,step)=>{
    const b=escort.actions[step]
    return !disruptive(a)||!disruptive(b)
  })
}
function disruptive(action){
  return action.move==='jam'||action.move==='hex'
}
export function injectJam(state,jam){
  if(jam===undefined)return
  const card=cardRegistry.jams[jam]
  if(!card)throw new RangeError('Unknown rail jam')
  state.discard.push(card)
}

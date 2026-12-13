export function cardById(id){
  const c=cards[id]
  if(!c)throw new RangeError('Unknown card '+id)
  return c
}
export function cardForms(){
  return {cards,forms}
}
export function trackForm(c,ln){
  const p=c.tracks&&forms[c.id*3+ln]
  return evolve(c,p||{track:ln,effect:{}})
}
import {evolve} from './track-form-evolutions.js'
import {cardRegistry} from './cards-registry.js'
const {cards,forms}=cardRegistry
export function forge(c,mode=1){
  if(c.rank||c.curse)return c
  const hv=mode===1,gn=c.type==='DRAW'?1:hv?(c.id===7?8:5):2
  return {
    ...c,
    name:c.name+(hv?'+':' II'),
    rank:mode,
    ignite:!!c.ignite||(hv&&[5,7].includes(c.id)),
    value:c.value+gn,
    cost:Math.max(0,c.cost-(hv?0:1)),
  }
}

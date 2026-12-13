export function cardById(id){
  const card=cards[id]
  if(!card)throw new RangeError('Unknown card '+id)
  return card
}

export function cardForms(){
  return {cards,forms}
}

export function trackForm(card,lane){
  const profile = card.tracks && forms[card.id * 3 + lane]
  return evolve(card, profile || { track: lane, effect: {} })
}

import { evolve } from './track-form-evolutions.js'
import { cardRegistry } from './cards-registry.js'
const { cards, forms } = cardRegistry

export function forge(card,mode=1){
  if(card.rank || card.curse)return card
  const heavy = mode === 1
  const gain = card.type === 'DRAW' ? 1 :
    heavy ? (card.id === 7 ? 8 : 5) : 2
  return {
    ...card,
    name: card.name + (heavy ? '+FORGED' : ' II'),
    rank: mode,
    ignite: !!card.ignite || (heavy && [5,7].includes(card.id)),
    value: card.value + gain,
    cost: Math.max(0, card.cost - (heavy ? 0 : 1)),
  }
}

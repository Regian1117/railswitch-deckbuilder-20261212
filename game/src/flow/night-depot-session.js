export function openDepot(s, { cards, shuffle }) {
  const before = s.hp
  s.hp = Math.min(s.max, s.hp + 12)
  s.repaired = s.hp - before
  s.offers = [0, 1, 2].map((lane) => {
    const pool = cards.filter(
      (card) => card.lane === lane,
    )
    const [choice] = shuffle(s, pool)
    return lane === 1
      ? upgradeTrack(choice)
      : choice
  })
}

import { upgradeTrack } from '../rules/track-upgrade-rules.js'

export function depotChoice(s, index) {
  if (!s.workshop) {
    const draft = s.offers[index]
    if (!draft) {
      s.msg = 'Choose a card or skip'
      return
    }
    s.deck.push(draft)
    return
  }
  const card = s.deck[index]
  if (!card) {
    s.msg = 'Select a card to remove'
    return
  }
  if (s.deck.length <= 5) {
    s.msg = 'Keep at least five cards'
    return
  }
  const price = card.curse ? 0 : 15
  if (s.gold < price) {
    s.msg = 'Pruning costs 15 gold'
    return
  }
  s.gold -= price
  s.deck.splice(index, 1)
  s.cursor = 0
  s.book = 0
  s.pruned = (s.pruned || 0) + 1
  if (card.curse) {
    s.cleansed = (s.cleansed || 0) + 1
  }
}

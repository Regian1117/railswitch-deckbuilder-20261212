export function openShrine(
  s,
  { signals, shuffle },
) {
  const available = signals.filter(
    (item) =>
      !s.signals.some(
        (signal) => signal.id === item.id,
      ),
  )
  const rare = available.filter(
    (signal) => signal.power >= 2,
  )
  const pool = rare.length ? rare : available
  s.offers = shuffle(s, pool)
    .slice(0, 3)
    .map((signal, index) => ({
      ...signal,
      price: prices[index],
    }))
}
import {
  upgradeTrack,
  upgradeCandidates,
} from '../rules/track-upgrade-rules.js'

const prices = [
  '8 HP',
  '45 gold',
  '14 HP · forge two tracks',
]

export function shrineChoice(s, index) {
  const offer = s.offers[index]
  if (!offer) {
    s.msg = 'No pact available'
    return
  }
  const hp = [8, 0, 14][index]
  const gold = index === 1 ? 45 : 0
  if (s.hp <= hp || s.gold < gold) {
    s.msg = 'Cannot afford this pact'
    return
  }
  const upgrades = []
  if (index === 2) {
    const candidates = upgradeCandidates(s.deck)
    for (const option of candidates) {
      if (
        upgrades.some(
          (item) => item.lane === option.lane,
        )
      )
        continue
      upgrades.push(option)
      if (upgrades.length === 2) break
    }
    if (upgrades.length !== 2) {
      s.msg = 'Requires base cards on two tracks'
      return
    }
  }
  s.hp -= hp
  s.gold -= gold
  s.signals.push(offer)
  for (const { card, index } of upgrades) {
    s.deck[index] = upgradeTrack(card)
  }
}

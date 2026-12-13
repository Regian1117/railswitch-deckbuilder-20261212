export function upgradeTrack(card, mode = 1) {
  if (!card || card.rank || card.curse)
    return card
  if (![1, 2].includes(mode))
    throw new RangeError('Invalid forge mode')
  const upgraded = forge(card, mode)
  const effects = [
    {
      retainBlock: mode === 1 ? 3 : 1,
      barrier: mode === 2 ? 2 : 0,
    },
    {
      shatter: mode === 1 ? 3 : 1,
      fortified: mode === 2 ? 3 : 0,
    },
    { scry: mode, shunt: mode === 2 },
  ]
  return {
    ...upgraded,
    forged: true,
    trackEffects: effects,
  }
}
import {
  forge,
  trackForm,
} from '../cards/track-form-card-catalog.js'

export function upgradedForm(card, lane) {
  const base = trackForm(card, lane)
  const perks = card.trackEffects?.[lane]
  if (!perks) return base
  const form = { ...base }
  for (const [key, value] of Object.entries(perks)) {
    if (typeof value === 'number') form[key] = (form[key] || 0) + value
    else if (value) form[key] = value
  }
  if (lane === 1 && card.type === 'DMG') {
    form.proc ||= card.rank === 1 ? 'Burn' : 'Vulnerable'
  }
  if (lane === 0 && card.type === 'BLOCK') {
    form.proc ||= 'Weak'
  }
  if (lane === 2 && card.rank === 1) {
    form.discount = 1
  }
  return form
}

export function upgradeCandidates(deck) {
  return deck.flatMap((card, index) =>
    card.rank || card.curse
      ? []
      : [{ index, card, lane: card.lane }],
  )
}

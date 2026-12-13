export const cardRegistry = build()

import { bulwark } from './left-bulwark-cards.js'
import { anchor } from './left-anchor-cards.js'
import { counter } from './left-counter-cards.js'
import { fortify } from './left-fortify-cards.js'
import { ram } from './mainline-ram-cards.js'
import { overdrive } from './mainline-overdrive-cards.js'
import { breaker } from './mainline-breaker-cards.js'
import { surge } from './mainline-surge-cards.js'
import { shunt } from './right-shunt-cards.js'
import { draw } from './right-draw-cards.js'
import { tempo } from './right-tempo-cards.js'
import { flare } from './right-flare-cards.js'
import { track } from './any-track-tactics.js'
import { viaduct } from './rare-viaduct-cards.js'
import { forge } from './rare-forge-cards.js'
import { trophy } from './boss-trophy-cards.js'
import { hazard } from './derail-hazard-cards.js'
import { railcars } from '../signals/signals-registry.js'
import { signatures, startingDeck } from './starter-railcar-decks.js'
import { profiles } from './track-form-evolutions.js'
import { tagCard, synergyIndex, forgePool } from './card-synergy-tags.js'

function build() {
  const families = {
    'left-bulwark': bulwark,
    'left-anchor': anchor,
    'left-counter': counter,
    'left-fortify': fortify,
    'mainline-ram': ram,
    'mainline-overdrive': overdrive,
    'mainline-breaker': breaker,
    'mainline-surge': surge,
    'right-shunt': shunt,
    'right-draw': draw,
    'right-tempo': tempo,
    'right-flare': flare,
    'any-track': track,
    'rare-viaduct': viaduct,
    'rare-forge': forge,
    'boss-trophy': trophy,
    'derail-hazard': hazard,
  }
  const pool = Object.entries(families).flatMap(([family, list]) =>
    list.map(card => ({ ...card, family })))
  pool.push(...signatures(railcars))
  const priority = [
    'SHUNT+', 'COUPLER SLAM', 'IRON BUFFER', 'SIGNAL FLARE',
    'BRAKE LOCK', 'SPLIT AXLE', 'RAILBREAKER', 'VIADUCT RAM',
    'SWITCHBLADE', 'GILT PLATE', 'ARC DRIVER', 'RIDGE DASH',
  ]
  const order = name => priority.includes(name) ? priority.indexOf(name) : 12
  pool.sort((a,b) => order(a.name) - order(b.name))
  const cards = pool.map((card, id) => ({
    ...card, id, rank: 0, tags: tagCard(card),
  }))
  const index = synergyIndex(cards)
  return {
    cards,
    forms: cards.flatMap(profiles),
    index,
    jams: index.get('jam'),
    deck: id => startingDeck(railcars[id], cards),
    rares: bosses => forgePool(index, bosses),
    draft: bosses => cards.filter(card =>
      !card.curse && (bosses || card.family !== 'boss-trophy')),
  }
}

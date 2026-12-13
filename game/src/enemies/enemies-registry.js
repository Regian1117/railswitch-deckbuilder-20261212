export const enemyRegistry = assemble()

import { foothill } from './act1-foothill-foes.js'
import { viaduct } from './act2-viaduct-foes.js'
import { trestle } from './act3-trestle-foes.js'
import { tunnel } from './act4-tunnel-foes.js'
import { glacier } from './act5-glacier-foes.js'
import { summit } from './act6-summit-foes.js'
import { gatekeeper } from './boss-act1-gatekeeper.js'
import { switchmarshal } from './boss-act2-switchmarshal.js'
import { trestlewarden } from './boss-act3-trestlewarden.js'
import { borecolossus } from './boss-act4-borecolossus.js'
import { frostengine } from './boss-act5-frostengine.js'
import { sovereign } from './boss-act6-sovereign.js'

function assemble() {
  const regions = [foothill, viaduct, trestle, tunnel, glacier, summit]
  const crowns = [gatekeeper, switchmarshal, trestlewarden, borecolossus, frostengine, sovereign]
  const foes = regions.flatMap((list, region) =>
    list.map((unit, slot) => ({
      ...unit,
      act: region + 1,
      id: region * 8 + slot,
      boss: false,
    })))
  const bosses = crowns.flatMap((list, region) =>
    list.map((unit, slot) => ({
      ...unit,
      act: region + 1,
      id: 48 + region * 2 + slot,
      boss: true,
    })))
  return { foes, bosses, all: [...foes, ...bosses] }
}

export function spawn(id, mile, elite = false, variant = 0) {
  const unit = enemyRegistry.all[id]
  if (!unit) throw new RangeError('Unknown opponent ' + id)
  const { boss, hull, name } = unit
  const scale = Math.floor(mile * (boss ? 0.75 : 0.55))
  const max = hull + scale + (elite ? 12 : 0)
  const power = boss ? unit.phases[0].power : unit.power
  return {
    id, boss, variant, elite,
    name: (variant ? 'RIME ' : '') + name,
    hp: max,
    max,
    power: power + Math.floor(mile / 8) + (elite ? 3 : 0) + variant,
    guard: boss ? unit.phases[0].guard : (unit.armor || 0) + variant,
    phase: 1,
    step: 0,
    stun: false,
  }
}

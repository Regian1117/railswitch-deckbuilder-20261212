export function renderCombatFeel(g,s,view,intent,hazardIntent){
  lanterns(g,s,view)
  pulseIntents(g,s,view,intent,hazardIntent)
  leverArc(g,view)
  shieldPop(g,view)
  overdriveFlash(g,view)
  bossAlarm(g,view)
}

export function clearFeelEffects(view){
  view.fx=null
  view.alarm=undefined
  view.throwStart=undefined
}

import { lanterns } from './track-lantern-glow.js'
import { pulseIntents } from './intent-telegraph-pulse.js'
import { leverArc } from './switch-lever-throw.js'
import { shieldPop } from './block-shield-pop.js'
import { overdriveFlash } from './overdrive-screen-flash.js'
import { bossAlarm } from './boss-phase-transition-fx.js'

export * from './tween-easing-pool.js'
export * from './card-hover-lift.js'
export * from './track-lantern-glow.js'
export * from './intent-telegraph-pulse.js'
export * from './block-shield-pop.js'
export * from './overdrive-screen-flash.js'
export * from './switch-lever-throw.js'
export * from './boss-phase-transition-fx.js'
export * from './station-wipe-transition.js'
export * from './victory-dawn-sparks.js'

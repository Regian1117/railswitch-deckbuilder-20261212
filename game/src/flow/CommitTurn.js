export function preview(s,i,lane,target=s.target){
  return planCard(s,i,lane,target,rules)
}

export function play(s,i,lane,target=s.target){
  const p=preview(s,i,lane,target)
  if(p.error){
    s.msg=p.error
    return
  }
  return resolvePlay(s,p,{remember,routeAnchor,commitRoute,applyPlacement,
    applyHit,deal,remainingTarget,finishEncounter,clear})
}

import {routeChoice,commitRoute,routeAnchor} from '../rules/first-side-card-locks-station.js'
import {chainPlan as alignment} from '../rules/overdrive-chain-math.js'
import {attacks} from '../rules/three-turn-intent-forecast.js'
import {trackHazard,applyPlacement} from '../rules/enemy-track-hazard-intents.js'
import {planCard} from '../flow/turn-plan-preview.js'
import {remember} from '../flow/undo-last-card-snap.js'
import {remainingTarget,finishEncounter} from '../flow/end-turn-outcome.js'
import {upgradedForm as trackForm,resolvePlay,procStatus,railDamage,energyCost,guardGain} from '../rules/rules-registry.js'
import {contextualize} from '../cards/track-form-evolutions.js'
import {signalBonus} from '../signals/signal-relic-synergies.js'
import {chassis} from '../signals/signals-registry.js'
import {applyHit} from '../enemies/two-phase-act-bosses.js'
import {station,clear,deal} from '../depth/RunVariance.js'

const rules={
  routeChoice,station,alignment,trackForm,contextualize,signalBonus,chassis,
  trackHazard,procStatus,railDamage,energyCost,guardGain,attacks
}

export function validateCombatState(s){
  if(!s||typeof s!=='object')return false
  if(!Array.isArray(s.hand)||!Array.isArray(s.foes))return false
  return s.hp>=0&&s.energy>=0&&s.mile>=1
}

export function ruleModuleCount(){
  return ruleDomains.length
}

const ruleDomains=[
  'begin-turn-reset',
  'energy-cost-rules',
  'track-upgrade-rules',
  'pierce-and-shatter-rules',
  'apply-rail-damage',
  'block-and-guard-rules',
  'status-stack-engine',
  'status-decay-rules',
  'overdrive-chain-math',
  'energy-surge-budget',
  'draw-pile-cycling',
  'scry-and-track-peek',
  'exhaust-and-shunt-rules',
  'play-card-resolver',
]

export * from './begin-turn-reset.js'
export * from './energy-cost-rules.js'
export * from './track-upgrade-rules.js'
export * from './pierce-and-shatter-rules.js'
export * from './apply-rail-damage.js'
export * from './block-and-guard-rules.js'
export * from './status-stack-engine.js'
export * from './status-decay-rules.js'
export * from './overdrive-chain-math.js'
export * from './energy-surge-budget.js'
export * from './draw-pile-cycling.js'
export * from './scry-and-track-peek.js'
export * from './exhaust-and-shunt-rules.js'
export * from './play-card-resolver.js'

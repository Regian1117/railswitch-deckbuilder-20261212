export function flowPhases(){
  return ['PLAYER_ACT','COMMIT_GUARD','ENEMY_ACT','RESOLVE_END','PLAYER_DRAW']
}

export function isCombatActive(s,view){
  return Boolean(s&&!view?.pose&&s.screen==='battle'&&!s.overlay)
}

export function deckPartition(s){
  return {
    hand:s.hand?.length||0,
    draw:s.draw?.length||0,
    discard:s.discard?.length||0,
    exhaust:s.exhaust?.length||0,
  }
}

export function nextRouteOptions(s){
  if(!s||s.mile>=60)return []
  return s.locked===null?[0,1,2]:[s.locked]
}

export * from './turn-state-machine.js'
export * from './commit-turn-sequence.js'
export * from './enemy-phase-resolver.js'
export * from './discard-phase-rules.js'
export * from './shuffle-deck-seeded.js'
export * from './seeded-run-draw-variance.js'
export * from './run-score-ledger.js'
export * from './run-lifecycle-loop.js'
export * from './station-visit-router.js'
export * from './coupler-forge-session.js'
export * from './night-depot-session.js'
export * from './signal-shrine-session.js'

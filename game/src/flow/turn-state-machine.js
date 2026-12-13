export function movePhase(s, next) {
  if (
    s.screen !== 'battle' &&
    next !== 'FINISHED'
  ) {
    throw new Error('Combat is inactive')
  }
  const current = s.phase
  if (!transitions[current]?.includes(next)) {
    throw new Error(
      'Invalid turn transition ' +
        current +
        ' → ' +
        next,
    )
  }
  s.phase = next
  s.phaseLog.push({ turn: s.turn, phase: next })
  if (s.phaseLog.length > 15) s.phaseLog.shift()
  return next
}

const transitions = {
  PLAYER_DRAW: ['PLAYER_ACT'],
  PLAYER_ACT: ['COMMIT_GUARD', 'FINISHED'],
  COMMIT_GUARD: ['ENEMY_ACT', 'FINISHED'],
  ENEMY_ACT: ['RESOLVE_END'],
  RESOLVE_END: ['PLAYER_DRAW', 'FINISHED'],
  FINISHED: [],
}

export function openCombat(s) {
  s.phase = 'PLAYER_DRAW'
  s.phaseLog = [{ turn: 1, phase: s.phase }]
}

export function mayCommit(s) {
  return (
    s.screen === 'battle' &&
    !s.overlay &&
    s.phase === 'PLAYER_ACT' &&
    s.hp > 0
  )
}

export function finishCombat(s) {
  if (s.phase === 'FINISHED') return
  movePhase(s, 'FINISHED')
  s.guard = false
  s.selected = -1
  s.undo = []
}

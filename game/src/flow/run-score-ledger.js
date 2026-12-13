export function scoreRun(s) {
  const entries = [
    line('Bosses', s.bosses, 750),
    line('Switches', s.switches, 60),
    line('Overdrives', s.overdrives, 35),
  ]
  const score = entries.reduce(
    (sum, item) => sum + item.points,
    0,
  )
  const win = s.screen === 'victory'
  const rank = grade(win, score)
  const profile = buildProfile(s)
  const variance = divergence(
    s.previousBuild,
    profile,
  )
  const nextRank = score < 5000 ? 5000 : 6400
  const gap = Math.max(0, nextRank - score)
  return {
    score,
    gap,
    entries,
    rank,
    profile,
    variance,
    win,
    act: Math.ceil(s.mile / 10),
    derails: s.derails,
  }
}
import {
  buildProfile,
  divergence,
} from './seeded-run-draw-variance.js'

function line(label, count, rate) {
  return {
    label,
    count,
    rate,
    points: count * rate,
  }
}

function grade(win, points) {
  if (!win) return 'B'
  if (points >= 6400) return 'S'
  if (points >= 5000) return 'A'
  return 'B'
}

export function updateHover(v, s, preview) {
  const index =
    v.hover?.action === 'card' ? v.hover.id : -1
  const focus = index >= 0 ? index : s.selected
  const now = v.time
  const previous = v.handMotion || []
  v.compatible = []
  if (focus >= 0 && s.hand[focus]) {
    for (let lane = 0; lane < 3; lane++) {
      const plan = preview(s, focus, lane)
      if (!plan.error) v.compatible.push(lane)
    }
  }
  v.handMotion = s.hand.map((card, i) => {
    const distance = i - focus
    const adjacent =
      focus >= 0 && Math.abs(distance) === 1
    const tilt = adjacent
      ? Math.sign(distance) * 0.045
      : 0
    const height =
      i === s.selected ? 19 : i === index ? 12 : 0
    let motion = previous[i]
    if (!motion || motion.card !== card) {
      motion = { card, height: 0, angle: 0 }
    }
    if (
      height !== motion.to ||
      tilt !== motion.tilt
    ) {
      motion.start = now
      motion.from = motion.height
      motion.initial = motion.angle
      motion.to = height
      motion.tilt = tilt
    }
    const t = progress(now, motion.start, 145)
    motion.height =
      motion.from +
      (height - motion.from) * backOut(t, 0.8)
    motion.angle =
      motion.initial +
      (tilt - motion.initial) * cubic(t)
    return motion
  })
}
import {
  progress,
  cubic,
  backOut,
} from './tween-easing-pool.js'

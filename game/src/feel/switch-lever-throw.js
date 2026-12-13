export function leverPosition(s, v) {
  const center = 335
  const travel = 24
  const stop =
    center + travel * ((s.locked ?? 1) - 1)
  if (v.frozen || v.pose) return stop
  if (
    v.fx?.firstSide &&
    v.throwStart !== v.start
  ) {
    v.throwStart = v.start
    v.throwLane = s.locked
  }
  if (
    s.locked === null ||
    s.locked !== v.throwLane
  ) {
    v.throwStart = undefined
    return stop
  }
  if (v.throwStart === undefined) return stop
  const t = progress(v.time, v.throwStart, 420)
  const direction = s.locked - 1
  const displacement = spring(t, 5.8, 11)
  return (
    center + direction * travel * displacement
  )
}
import {
  spring,
  progress,
  envelope,
} from './tween-easing-pool.js'

export function leverArc(g, v) {
  if (v.throwStart === undefined) return
  const t = progress(v.time, v.throwStart, 380)
  if (t >= 1) return
  const center = -Math.PI / 2
  const sweep = (v.throwLane - 1) * 0.55
  g.save()
  g.globalAlpha = envelope(t)
  g.strokeStyle = '#ffcf72'
  g.lineWidth = 3
  g.beginPath()
  g.arc(
    335,
    324,
    52,
    center,
    center + sweep,
    sweep < 0,
  )
  g.stroke()
  g.restore()
}

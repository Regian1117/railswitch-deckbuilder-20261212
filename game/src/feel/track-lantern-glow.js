export function lanterns(g, s, v) {
  const palette = [
    '#41efb0',
    '#ffbe41',
    '#b395ff',
  ]
  g.save()
  g.globalCompositeOperation = 'lighter'
  for (let lane = 0; lane < 3; lane++) {
    const active = !!(s.tracks & (1 << lane))
    const compatible =
      v.compatible?.includes(lane)
    if (!active && !compatible) continue
    const beat = pulse(v.time, 1350, lane / 3)
    const color = palette[lane]
    const x = 68 + 343 * lane
    g.globalAlpha =
      (compatible ? 0.58 : 0.29) + beat * 0.18
    pool(g, x, 369, 24 + beat * 7, color)
    if (compatible) {
      g.strokeStyle = color
      g.lineWidth = 2
      g.beginPath()
      g.roundRect(x - 56, 347, 314, 41, 7)
      g.stroke()
    }
  }
  g.restore()
}

import { pulse } from './tween-easing-pool.js'

function pool(g, x, y, radius, color) {
  const glow = g.createRadialGradient(
    x,
    y,
    2,
    x,
    y,
    radius,
  )
  glow.addColorStop(0, color)
  glow.addColorStop(0.38, color + '80')
  glow.addColorStop(1, color + '00')
  g.fillStyle = glow
  g.fillRect(
    x - radius,
    y - radius,
    radius * 2,
    radius * 2,
  )
}

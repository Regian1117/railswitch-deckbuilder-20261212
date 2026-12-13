export function overdriveFlash(g, v) {
  if (!v.fx?.overdrive) return
  const t = progress(v.time, v.start, 490)
  if (t >= 1) return
  g.save()
  g.globalCompositeOperation = 'lighter'
  g.globalAlpha = 0.52 * envelope(t, 0.12)
  const vignette = g.createRadialGradient(
    512,
    320,
    180,
    512,
    320,
    610,
  )
  vignette.addColorStop(0, '#ffca4600')
  vignette.addColorStop(0.64, '#ff982944')
  vignette.addColorStop(1, '#ffcc54')
  g.fillStyle = vignette
  g.fillRect(0, 0, 1024, 640)
  const distance = cubic(t)
  const focus = 169 + 343 * v.fx.lane
  g.fillStyle = '#ffe797'
  g.beginPath()
  g.arc(
    focus,
    366,
    8 + distance * 42,
    0,
    Math.PI * 2,
  )
  g.strokeStyle = '#fff4bd'
  g.lineWidth = 4 * (1 - t)
  g.stroke()
  for (let lane = 0; lane < 3; lane++) {
    const x = 169 + 343 * lane
    for (let offset = -2; offset <= 2; offset++) {
      const dx = 512 - x + offset * 48
      const head = distance
      const tail = Math.max(0, head - 0.44)
      g.beginPath()
      g.moveTo(x + dx * tail, 366 - 245 * tail)
      g.lineTo(x + dx * head, 366 - 245 * head)
      g.lineWidth = offset === 0 ? 5 : 2
      g.strokeStyle =
        offset === 0 ? '#fff5c0' : '#ffaf34'
      g.stroke()
    }
  }
  g.restore()
}
import {
  progress,
  cubic,
  envelope,
} from './tween-easing-pool.js'

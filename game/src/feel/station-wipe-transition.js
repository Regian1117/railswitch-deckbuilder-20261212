export function stationWipe(g, s, v) {
  const scene =
    s.overlay || s.screen + '/' + s.kind
  if (scene !== v.scene) {
    if (v.scene) v.wipe = v.time
    v.scene = scene
  }
  if (v.wipe === undefined) return
  const t = progress(v.time, v.wipe, 315)
  if (t === 1) {
    delete v.wipe
    return
  }
  const edge = -85 + cubic(t) * 1194
  g.save()
  g.globalAlpha = envelope(t, 0.23)
  g.fillStyle = '#101b2b'
  const trail = g.createLinearGradient(
    edge - 570,
    0,
    edge,
    0,
  )
  trail.addColorStop(0, '#101b2b00')
  trail.addColorStop(0.75, '#101b2bcc')
  trail.addColorStop(1, '#101b2b')
  g.fillStyle = trail
  g.fillRect(edge - 570, 0, 570, 640)
  g.fillStyle = '#32435b'
  g.fillRect(edge - 28, 0, 28, 640)
  g.fillStyle = '#eab95c'
  g.fillRect(edge - 7, 0, 3, 640)
  for (let y = 55; y < 640; y += 106) {
    const glow = g.createRadialGradient(
      edge - 15,
      y,
      2,
      edge - 15,
      y,
      43,
    )
    glow.addColorStop(0, '#fff6c8')
    glow.addColorStop(0.18, '#ffb538')
    glow.addColorStop(1, '#ff921000')
    g.fillStyle = glow
    g.fillRect(edge - 58, y - 43, 86, 86)
  }
  g.restore()
}
import {
  progress,
  cubic,
  envelope,
} from './tween-easing-pool.js'

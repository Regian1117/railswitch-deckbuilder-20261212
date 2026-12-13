export function dawnSparks(g, time, seed) {
  g.save()
  g.beginPath()
  g.rect(0, 40, 1024, 242)
  g.clip()
  const sun = g.createRadialGradient(
    512,
    180,
    8,
    512,
    180,
    255,
  )
  sun.addColorStop(0, '#ffd67255')
  sun.addColorStop(1, '#ff7f2200')
  g.fillStyle = sun
  g.fillRect(257, 40, 510, 242)
  g.globalCompositeOperation = 'lighter'
  for (let i = 0; i < 58; i++) {
    const period = 2600 + ((i * 97) % 1850)
    const phase =
      (time / period +
        ((seed + i * 71) % 103) / 103) %
      1
    const origin = 94 + ((i * 193 + seed) % 836)
    const drift = 22 * Math.sin(i + phase * 5)
    const x = origin + drift
    const y = 285 - 263 * phase
    const radius = 1 + (i % 3)
    g.globalAlpha = envelope(phase, 0.35) * 0.82
    ember(g, x, y, radius, phase)
  }
  g.restore()
}

import { envelope } from './tween-easing-pool.js'

function ember(g, x, y, radius, phase) {
  g.save()
  g.translate(x, y)
  g.rotate(phase * 4)
  g.shadowBlur = 7
  g.shadowColor = '#ff9228'
  g.fillStyle =
    radius === 1 ? '#ffad3d' : '#fff1ac'
  g.beginPath()
  g.moveTo(0, -radius * 2)
  g.lineTo(radius, 0)
  g.lineTo(0, radius * 2)
  g.lineTo(-radius, 0)
  g.closePath()
  g.fill()
  g.restore()
}

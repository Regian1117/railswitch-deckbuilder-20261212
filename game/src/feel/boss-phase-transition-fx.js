export function bossAlarm(g, v) {
  if (v.alarm === undefined) return
  const t = progress(v.time, v.alarm, 960)
  if (t === 1) {
    delete v.alarm
    return
  }
  g.save()
  const light = pulse(t, 0.35)
  g.globalAlpha =
    envelope(t) * (0.18 + 0.32 * light)
  const alarm = g.createLinearGradient(
    0,
    84,
    0,
    302,
  )
  alarm.addColorStop(0, '#ff372a')
  alarm.addColorStop(1, '#ff4a2900')
  g.fillStyle = alarm
  g.fillRect(0, 84, 1024, 220)
  g.translate(732, 232)
  g.shadowColor = '#ff7831'
  g.shadowBlur = 5 * light
  g.lineCap = 'round'
  for (let i = 0; i < 34; i++) {
    const angle = i * 2.399
    const velocity = 80 + ((i * 47) % 143)
    const dx = Math.cos(angle) * velocity
    const dy = Math.sin(angle) * velocity - 105
    const x = dx * t
    const y = dy * t + 182 * t * t
    g.globalAlpha = 1 - t
    g.strokeStyle = i % 2 ? '#ff9143' : '#fff3a8'
    g.lineWidth = 1 + (i % 3)
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(
      x + dx * 0.07,
      y + (dy + 364 * t) * 0.07,
    )
    g.stroke()
  }
  g.restore()
}
import {
  pulse,
  progress,
  envelope,
} from './tween-easing-pool.js'

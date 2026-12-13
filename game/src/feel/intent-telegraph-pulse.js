export function pulseIntents(
  g,
  s,
  v,
  intent,
  hazard,
) {
  if (v.hover?.action !== 'card') return
  let health = s.hp + s.block + s.barrier
  g.save()
  for (const [index, enemy] of s.foes.entries()) {
    if (!enemy.hp) continue
    const action = intent(enemy, 0, hazard)
    health -= incomingDamage(s, action.hit)
    const lethal = health <= 0 && action.hit > 0
    const locks = ['LOCKS', 'BLOCKADES'].includes(
      action.kind,
    )
    if (!lethal && !locks) continue
    const x =
      s.foes.length === 1
        ? 732
        : 611 + 253 * index
    const beat = pulse(
      v.time,
      lethal ? 495 : 940,
      index * 0.2,
    )
    const color = lethal ? '#ff5542' : '#cc9aff'
    g.strokeStyle = color
    g.shadowColor = color
    g.shadowBlur = 8
    g.lineWidth = 2 + beat
    g.globalAlpha = 0.45 + 0.5 * beat
    g.beginPath()
    g.roundRect(x - 96, 93, 192, 33, 14)
    g.stroke()
    if (locks) {
      g.beginPath()
      g.arc(
        306 + 343 * action.lane,
        361,
        16 + beat * 4,
        0,
        Math.PI * 2,
      )
      g.stroke()
    }
  }
  g.restore()
}

import { pulse } from './tween-easing-pool.js'

import { incomingDamage } from '../rules/three-turn-intent-forecast.js'

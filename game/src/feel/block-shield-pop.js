export function shieldPop(g, v) {
  if (!v.defense) return
  const { start, strikes } = v.defense
  g.save()
  for (const [
    index,
    strike,
  ] of strikes.entries()) {
    const t = progress(
      v.time,
      start + index * 140,
      690,
    )
    if (!t || t === 1) continue
    const amount =
      strike.blocked + strike.shielded
    if (strike.negated) {
      const x =
        strikes.length === 1
          ? 732
          : 611 + 253 * index
      g.globalAlpha = 1 - t
      g.fillStyle = '#ffd273'
      g.font = 'bold 17px Arial'
      g.textAlign = 'center'
      g.fillText('NEGATED', x, 168 - t * 28)
      continue
    }
    if (!amount) continue
    g.save()
    g.translate(150, 214 - 52 * t)
    g.globalAlpha = envelope(t)
    const size = backOut(t * 4)
    g.scale(size, size)
    g.fillStyle = '#112e46'
    g.strokeStyle = '#8df8ff'
    g.lineWidth = 3
    g.beginPath()
    g.moveTo(-27, -19)
    g.lineTo(27, -19)
    g.lineTo(23, 9)
    g.lineTo(0, 25)
    g.lineTo(-23, 9)
    g.closePath()
    g.fill()
    g.stroke()
    g.fillStyle = '#defaff'
    g.font = 'bold 21px Arial'
    g.textAlign = 'center'
    g.fillText(amount, 0, 6)
    for (let i = 0; i < 11; i++) {
      const angle = i * 2.4
      const r = 34 + 42 * t
      g.beginPath()
      g.moveTo(
        Math.cos(angle) * r,
        Math.sin(angle) * r,
      )
      g.lineTo(
        Math.cos(angle) * (r + 8),
        Math.sin(angle) * (r + 8),
      )
      g.stroke()
    }
    g.restore()
  }
  g.restore()
  if (v.time - start > 1000) v.defense = null
}
import {
  progress,
  envelope,
  backOut,
} from './tween-easing-pool.js'

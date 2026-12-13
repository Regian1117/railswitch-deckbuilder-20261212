export function cubic(value) {
  const t = unit(value)
  if (t < 0.5) return 4 * t * t * t
  return 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function unit(value) {
  return Math.max(0, Math.min(1, value))
}

export function backOut(
  value,
  strength = 1.70158,
) {
  const t = unit(value) - 1
  return (
    1 +
    (strength + 1) * t * t * t +
    strength * t * t
  )
}

export function spring(
  value,
  damping = 7,
  frequency = 12,
) {
  const t = unit(value)
  if (t === 0 || t === 1) return t
  const wave = Math.cos(frequency * t)
  const decay = Math.exp(-damping * t)
  return 1 - wave * decay
}

export function pulse(time, period, offset = 0) {
  const phase = time / period + offset
  return 0.5 - 0.5 * Math.cos(phase * 2 * Math.PI)
}

export function progress(time, start, duration) {
  if (duration <= 0) return Number(time >= start)
  return unit((time - start) / duration)
}

export function envelope(t, peak = 0.2) {
  if (peak <= 0) return 1 - cubic(t)
  if (peak >= 1) return cubic(t)
  if (t <= peak) return cubic(t / peak)
  return 1 - cubic((t - peak) / (1 - peak))
}

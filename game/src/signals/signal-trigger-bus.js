export function evaluate(s, event) {
  const result = {
    block: 0,
    damage: 0,
    heal: 0,
    gold: 0,
    resistance: 0,
  }
  for (const signal of s.signals) {
    const stop = signal.trigger === 'station'
    if (stop !== Boolean(event.station)) continue
    if (!stop && event.lane !== signal.lane) continue
    if (!conditions[signal.trigger](s, event)) continue
    result[signal.stat] += signal.power
  }
  return result
}

const conditions = {
  station: () => true,
  play: () => true,
  drive: (_, event) => event.overdrive,
  lock: (_, event) => event.firstSide,
  first: (s, event) => !(s.tracks & (1 << event.lane)),
  low: s => s.hp * 2 <= s.max,
  chain: s => s.combo >= 2,
}

const captions = {
  station: 'Stop',
  play: '',
  drive: 'OD',
  lock: 'Lock',
  first: 'First',
  low: '≤½ HP',
  chain: 'Chain 2+',
}

const extras = {
  discarded: 'Sell Left discards',
  paired: 'Discard 2 Right for surge',
  exhaust: 'Exhaust draws 1',
  retain: 'Keep forged Left',
  discount: 'First paid Main −1',
  bank: 'Bank 2 energy',
}

export function describe(signal) {
  const { lane, trigger, stat, power, hook } = signal
  const rail = trigger === 'station' ? '' : rails[lane]
  const prefix = [rail, captions[trigger]].filter(Boolean).join(' ')
  const base = prefix + ' +' + power + ' ' + stat
  return hook ? base + ' · ' + extras[hook] : base
}

const rails = ['Left', 'Main', 'Right']

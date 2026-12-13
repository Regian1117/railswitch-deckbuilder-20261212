export const breaker = [
  {
    name: 'TEETH OF ICE',
    lane: 1, cost: 1,
    type: 'DMG', value: 12,
    trait: 'Pierce',
    tracks: [
      { armor: 2 },
      { shatter: 8 },
      { scry: 2 },
    ],
  },
  {
    name: 'CRACK GAUGE',
    fortified: 4,
    lane: 1, cost: 1,
    type: 'DMG', value: 8,
    trait: 'Derailed',
    tracks: [
      { reflect: 3 },
      { shatter: 10 },
      { draw: 1 },
    ],
  },
  {
    name: 'TUNNEL PUNCH',
    pierce: 5,
    lane: 1, cost: 2,
    type: 'DMG', value: 19,
    trait: 'Derailed',
    tracks: [
      { armor: 7 },
      { proc: 'Vulnerable' },
      { coins: 6 },
    ],
  },
  {
    name: 'SPIKE DRIVER',
    lane: 1, cost: 2,
    type: 'DMG', value: 20,
    trait: 'Pierce',
    tracks: [
      { barrier: 6 },
      { strike: 4 },
      { shunt: 1 },
    ],
  },
  {
    name: 'FAULT LINE',
    pierce: 2,
    fortified: 4,
    lane: 1, cost: 1,
    type: 'DMG', value: 10,
    trait: 'Stun',
    tracks: [
      { retainBlock: 3 },
      { shatter: 5 },
      { discount: 1 },
    ],
  },
  {
    name: 'ROCK DRILL',
    retain: true,
    fortified: 8,
    lane: 1, cost: 3,
    type: 'DMG', value: 28,
    trait: 'Pierce',
    tracks: [
      { reflect: 8 },
      { proc: 'Burn' },
      { draw: 2 },
    ],
  },
]

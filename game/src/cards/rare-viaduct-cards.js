export const viaduct = [
  {
    name: 'VIADUCT RAM',
    lane: 0, cost: 2,
    type: 'DMG', value: 14,
    trait: '',
    tracks: [
      { armor: 9 },
      { surge: 16 },
      { draw: 2 },
    ],
  },
  {
    name: 'SKY BRACE',
    retain: true,
    lane: 1, cost: 2,
    type: 'BLOCK', value: 22,
    trait: 'Draw 1',
    tracks: [
      { retainBlock: 12 },
      { strike: 10 },
      { coins: 8 },
    ],
  },
  {
    name: 'CABLE SNAP',
    lane: 2, cost: 1,
    type: 'DMG', value: 15,
    trait: 'Derailed',
    tracks: [
      { reflect: 6 },
      { shatter: 12 },
      { shunt: 1 },
    ],
  },
  {
    name: 'CLOUD STEP',
    exhaustDraw: 1,
    lane: 0, cost: 0,
    type: 'DRAW', value: 2,
    trait: 'Exhaust',
    tracks: [
      { barrier: 6 },
      { strike: 8 },
      { discount: 1 },
    ],
  },
  {
    name: 'SPAN RUNNER',
    lane: 1, cost: 1,
    type: 'DMG', value: 11,
    trait: 'Draw 2',
    tracks: [
      { armor: 6 },
      { surge: 9 },
      { velocity: 3 },
    ],
  },
  {
    name: 'ARCH KEYSTONE',
    lane: 2, cost: 2,
    type: 'BLOCK', value: 16,
    trait: 'Stun',
    tracks: [
      { depot: 14 },
      { proc: 'Vulnerable' },
      { forge: 12 },
    ],
  },
  {
    name: 'ABYSS LEAP',
    lane: 0, cost: 3,
    type: 'DMG', value: 34,
    trait: 'Pierce',
    tracks: [
      { barrier: 10 },
      { surge: 20 },
      { draw: 3 },
    ],
  },
]

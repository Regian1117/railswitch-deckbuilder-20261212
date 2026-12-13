export const tempo = [
  {
    name: 'RIDGE DASH',
    lane: 2, cost: 1,
    type: 'DMG', value: 8,
    trait: 'Draw 1',
    tracks: [
      { armor: 2 },
      { strike: 3 },
      { discount: 1 },
    ],
  },
  {
    name: 'QUICK RELEASE',
    lane: 2, cost: 1,
    type: 'DMG', value: 5,
    trait: '+1 Energy',
    tracks: [
      { reflect: 2 },
      { shatter: 3 },
      { coins: 3 },
    ],
  },
  {
    name: 'LOOSE COUPLER',
    exhaustDraw: 1,
    lane: 2, cost: 0,
    type: 'BLOCK', value: 4,
    trait: 'Exhaust',
    tracks: [
      { barrier: 4 },
      { strike: 3 },
      { discount: 1 },
    ],
  },
  {
    name: 'PASSING LOOP',
    fortified: 5,
    lane: 2, cost: 2,
    type: 'DMG', value: 14,
    trait: '+1 Energy',
    tracks: [
      { armor: 5 },
      { strike: 6 },
      { velocity: 2 },
    ],
  },
  {
    name: 'WIND SPRINT',
    pierce: 4,
    lane: 2, cost: 1,
    type: 'DMG', value: 9,
    trait: 'Weak',
    tracks: [
      { retainBlock: 2 },
      { proc: 'Weak' },
      { velocity: 3 },
    ],
  },
  {
    name: 'SLIPSTREAM',
    retain: true,
    lane: 2, cost: 2,
    type: 'BLOCK', value: 12,
    trait: 'Draw 2',
    tracks: [
      { depot: 6 },
      { strike: 7 },
      { discount: 1 },
    ],
  },
]

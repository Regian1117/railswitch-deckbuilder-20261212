export const bulwark = [
  {
    name: 'IRON BUFFER',
    lane: 0, cost: 1,
    type: 'BLOCK', value: 12,
    trait: '',
    tracks: [
      { armor: 3 },
      { strike: 2 },
      { coins: 2 },
    ],
  },
  {
    name: 'SNOW FENCE',
    exhaustDraw: 1,
    lane: 0, cost: 0,
    type: 'BLOCK', value: 4,
    trait: 'Exhaust',
    tracks: [
      { barrier: 3 },
      { shatter: 5 },
      { scry: 2 },
    ],
  },
  {
    name: 'TIMBER WALL',
    retain: true,
    lane: 0, cost: 2,
    type: 'BLOCK', value: 19,
    trait: 'Repair 2',
    tracks: [
      { retainBlock: 7 },
      { strike: 7 },
      { draw: 1 },
    ],
  },
  {
    name: 'COWCATCHER',
    lane: 0, cost: 1,
    type: 'BLOCK', value: 8,
    trait: 'Draw 1',
    tracks: [
      { reflect: 4 },
      { strike: 5 },
      { discount: 1 },
    ],
  },
  {
    name: 'SANDBAG ROW',
    lane: 0, cost: 1,
    type: 'BLOCK', value: 10,
    trait: 'Weak',
    tracks: [
      { barrier: 4 },
      { proc: 'Weak' },
      { coins: 4 },
    ],
  },
  {
    name: 'ARC PLATE',
    lane: 0, cost: 2,
    type: 'BLOCK', value: 14,
    trait: '+1 Energy',
    tracks: [
      { reflect: 6 },
      { proc: 'Burn' },
      { shunt: 1 },
    ],
  },
]

export const draw = [
  {
    name: 'MANIFEST',
    lane: 2, cost: 1,
    type: 'DRAW', value: 3,
    trait: '',
    tracks: [
      { armor: 4 },
      { strike: 6 },
      { coins: 4 },
    ],
  },
  {
    name: 'MAIL HOOK',
    pierce: 2,
    lane: 2, cost: 1,
    type: 'DMG', value: 7,
    trait: 'Draw 2',
    tracks: [
      { barrier: 2 },
      { strike: 4 },
      { scry: 3 },
    ],
  },
  {
    name: 'SCOUT GLASS',
    exhaustDraw: 1,
    lane: 2, cost: 0,
    type: 'DRAW', value: 1,
    trait: 'Exhaust',
    tracks: [
      { retainBlock: 3 },
      { proc: 'Weak' },
      { draw: 2 },
    ],
  },
  {
    name: 'TICKET ROLL',
    lane: 2, cost: 2,
    type: 'DRAW', value: 4,
    trait: '+1 Energy',
    tracks: [
      { armor: 8 },
      { shatter: 8 },
      { discount: 1 },
    ],
  },
  {
    name: 'FLURRY',
    lane: 2, cost: 2,
    type: 'DMG', value: 16,
    trait: 'Draw 2',
    tracks: [
      { reflect: 5 },
      { strike: 6 },
      { coins: 7 },
    ],
  },
  {
    name: 'LOOKOUT',
    retain: true,
    lane: 2, cost: 1,
    type: 'BLOCK', value: 9,
    trait: 'Draw 1',
    tracks: [
      { armor: 4 },
      { proc: 'Vulnerable' },
      { scry: 2 },
    ],
  },
]

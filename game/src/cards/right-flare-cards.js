export const flare = [
  {
    name: 'SIGNAL FLARE',
    lane: 2, cost: 0,
    type: 'DRAW', value: 2,
    trait: '+1 Energy',
    tracks: [
      { armor: 1 },
      { strike: 2 },
      { forge: 3 },
    ],
  },
  {
    name: 'AMBER FLASH',
    lane: 2, cost: 1,
    type: 'DMG', value: 10,
    trait: '',
    tracks: [
      { barrier: 3 },
      { proc: 'Burn' },
      { forge: 7 },
    ],
  },
  {
    name: 'BLUE LANTERN',
    retainUntilPlayed: true,
    lane: 2, cost: 1,
    type: 'BLOCK', value: 8,
    trait: 'Draw 2',
    tracks: [
      { retainBlock: 3 },
      { shatter: 4 },
      { forge: 5 },
    ],
  },
  {
    name: 'ROCKET WHISTLE',
    pierce: 5,
    fortified: 4,
    lane: 2, cost: 2,
    type: 'DMG', value: 18,
    trait: 'Stun',
    tracks: [
      { reflect: 4 },
      { strike: 4 },
      { forge: 8 },
    ],
  },
  {
    name: 'MAGNESIUM',
    exhaustDraw: 1,
    lane: 2, cost: 0,
    type: 'DMG', value: 5,
    trait: 'Exhaust',
    tracks: [
      { armor: 4 },
      { proc: 'Burn' },
      { forge: 4 },
    ],
  },
  {
    name: 'NIGHT BEACON',
    retain: true,
    lane: 2, cost: 2,
    type: 'DRAW', value: 3,
    trait: 'Repair 2',
    tracks: [
      { depot: 8 },
      { proc: 'Weak' },
      { forge: 10 },
    ],
  },
]

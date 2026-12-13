export const shunt = [
  {
    name: 'SHUNT+',
    lane: 2, cost: 1,
    type: 'DMG', value: 6,
    trait: 'Draw 1',
    tracks: [
      { armor: 3 },
      { strike: 4 },
      { shunt: 1 },
    ],
  },
  {
    name: 'REVERSE GEAR',
    lane: 2, cost: 1,
    type: 'BLOCK', value: 7,
    trait: 'Draw 1',
    tracks: [
      { barrier: 3 },
      { shatter: 6 },
      { shunt: 1 },
    ],
  },
  {
    name: 'LOOP SWITCH',
    lane: 2, cost: 0,
    type: 'DMG', value: 3,
    trait: '',
    tracks: [
      { armor: 1 },
      { strike: 2 },
      { shunt: 1 },
    ],
  },
  {
    name: 'YARD RUNNER',
    lane: 2, cost: 2,
    type: 'DMG', value: 14,
    trait: 'Draw 2',
    tracks: [
      { reflect: 4 },
      { proc: 'Weak' },
      { shunt: 1 },
    ],
  },
  {
    name: 'TAIL CAR',
    retainUntilPlayed: true,
    lane: 2, cost: 1,
    type: 'DMG', value: 9,
    trait: 'Repair 2',
    tracks: [
      { retainBlock: 4 },
      { strike: 5 },
      { shunt: 1 },
    ],
  },
  {
    name: 'TRANSFER ARM',
    retain: true,
    lane: 2, cost: 2,
    type: 'BLOCK', value: 14,
    trait: '+1 Energy',
    tracks: [
      { depot: 6 },
      { proc: 'Burn' },
      { shunt: 1 },
    ],
  },
]

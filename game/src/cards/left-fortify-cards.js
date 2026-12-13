export const fortify = [
  {
    name: 'BALLAST BED',
    lane: 0, cost: 1,
    type: 'BLOCK', value: 13,
    trait: '',
    tracks: [
      { retainBlock: 4 },
      { strike: 3 },
      { coins: 2 },
    ],
  },
  {
    name: 'STONE APRON',
    lane: 0, cost: 2,
    type: 'BLOCK', value: 20,
    trait: '+3 Block',
    tracks: [
      { barrier: 8 },
      { proc: 'Weak' },
      { draw: 1 },
    ],
  },
  {
    name: 'RIVET LINE',
    lane: 0, cost: 1,
    type: 'BLOCK', value: 8,
    trait: '+1 Energy',
    tracks: [
      { barrier: 2 },
      { shatter: 3 },
      { scry: 2 },
    ],
  },
  {
    name: 'COLD WELD',
    lane: 0, cost: 1,
    type: 'BLOCK', value: 9,
    trait: 'Weak',
    tracks: [
      { retainBlock: 5 },
      { proc: 'Burn' },
      { coins: 5 },
    ],
  },
  {
    name: 'RESCUE SHED',
    retainUntilPlayed: true,
    lane: 0, cost: 2,
    type: 'BLOCK', value: 15,
    trait: 'Repair 2',
    tracks: [
      { depot: 8 },
      { strike: 9 },
      { shunt: 1 },
    ],
  },
  {
    name: 'IRON TRUSS',
    lane: 0, cost: 1,
    type: 'DMG', value: 9,
    trait: '+3 Block',
    tracks: [
      { armor: 5 },
      { strike: 3 },
      { discount: 1 },
    ],
  },
]

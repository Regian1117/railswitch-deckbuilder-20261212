export const glacier = [
  {
    name: 'RIME STAG',
    hull: 31, power: 9,
    armor: 4,
    actions: [
      { move: 'lock', lane: 0 },
      { move: 'double', amount: 6 },
      { move: 'mine', lane: 1 },
    ],
  },
  {
    name: 'CREVASSE EEL',
    hull: 26, power: 8,
    actions: [
      { move: 'mine', lane: 2 },
      { move: 'jam', jam: 1 },
      { move: 'triple', amount: 4 },
    ],
  },
  {
    name: 'WHITEOUT',
    hull: 29, power: 7,
    actions: [
      { move: 'hex' },
      { move: 'blockade', lane: 1 },
      { move: 'attack', amount: 8 },
    ],
  },
  {
    name: 'CRYSTAL YAK',
    hull: 40, power: 9,
    armor: 9,
    actions: [
      { move: 'guard', amount: 18 },
      { move: 'double', amount: 5 },
      { move: 'lock', lane: 2 },
    ],
  },
  {
    name: 'SHARD KITE',
    hull: 25, power: 8,
    actions: [
      { move: 'triple', amount: 5 },
      { move: 'mine', lane: 0 },
      { move: 'guard', amount: 10 },
    ],
  },
  {
    name: 'FLOE RUNNER',
    hull: 30, power: 9,
    armor: 3,
    actions: [
      { move: 'double', amount: 4 },
      { move: 'jam', jam: 2 },
      { move: 'mine', lane: 1 },
    ],
  },
  {
    name: 'SNOW BINDER',
    hull: 33, power: 8,
    armor: 5,
    actions: [
      { move: 'blockade', lane: 2 },
      { move: 'hex' },
      { move: 'triple', amount: 4 },
    ],
  },
  {
    name: 'ICICLE CHOIR',
    hull: 28, power: 7,
    armor: 2,
    actions: [
      { move: 'jam', jam: 5 },
      { move: 'lock', lane: 1 },
      { move: 'double', amount: 7 },
    ],
  },
]

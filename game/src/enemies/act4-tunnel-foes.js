export const tunnel = [
  {
    name: 'BORE WORM',
    hull: 32, power: 8,
    armor: 3,
    actions: [
      { move: 'mine', lane: 2 },
      { move: 'triple', amount: 3 },
      { move: 'jam', jam: 3 },
    ],
  },
  {
    name: 'PIT CANARY',
    hull: 24, power: 6,
    actions: [
      { move: 'hex' },
      { move: 'lock', lane: 1 },
      { move: 'double', amount: 5 },
    ],
  },
  {
    name: 'BLIND MINER',
    hull: 29, power: 8,
    armor: 2,
    actions: [
      { move: 'jam', jam: 5 },
      { move: 'mine', lane: 0 },
      { move: 'attack', amount: 6 },
    ],
  },
  {
    name: 'BASALT OX',
    hull: 38, power: 9,
    armor: 8,
    actions: [
      { move: 'blockade', lane: 1 },
      { move: 'guard', amount: 16 },
      { move: 'double', amount: 4 },
    ],
  },
  {
    name: 'SOOT BAT',
    hull: 23, power: 7,
    actions: [
      { move: 'triple', amount: 4 },
      { move: 'hex' },
      { move: 'lock', lane: 0 },
    ],
  },
  {
    name: 'COAL HOUND',
    hull: 30, power: 9,
    actions: [
      { move: 'double', amount: 3 },
      { move: 'mine', lane: 1 },
      { move: 'attack', amount: 4 },
    ],
  },
  {
    name: 'LAMP SNUFFER',
    hull: 26, power: 8,
    actions: [
      { move: 'lock', lane: 2 },
      { move: 'jam', jam: 0 },
      { move: 'triple', amount: 3 },
    ],
  },
  {
    name: 'DRILL MOLE',
    hull: 35, power: 7,
    armor: 6,
    actions: [
      { move: 'guard', amount: 13 },
      { move: 'double', amount: 5 },
      { move: 'blockade', lane: 2 },
    ],
  },
]

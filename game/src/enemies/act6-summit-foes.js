export const summit = [
  {
    name: 'ALTITUDE HAWK',
    hull: 27, power: 9,
    actions: [
      { move: 'triple', amount: 6 },
      { move: 'lock', lane: 1 },
      { move: 'jam', jam: 3 },
    ],
  },
  {
    name: 'PEAK INSPECTOR',
    hull: 35, power: 10,
    armor: 5,
    actions: [
      { move: 'lock', lane: 2 },
      { move: 'guard', amount: 16 },
      { move: 'double', amount: 6 },
    ],
  },
  {
    name: 'CROWN COURIER',
    hull: 30, power: 8,
    armor: 3,
    actions: [
      { move: 'mine', lane: 0 },
      { move: 'triple', amount: 5 },
      { move: 'hex' },
    ],
  },
  {
    name: 'THUNDER GOAT',
    hull: 36, power: 10,
    armor: 6,
    actions: [
      { move: 'double', amount: 6 },
      { move: 'blockade', lane: 0 },
      { move: 'attack', amount: 7 },
    ],
  },
  {
    name: 'SKY WRAITH',
    hull: 29, power: 9,
    actions: [
      { move: 'hex' },
      { move: 'mine', lane: 1 },
      { move: 'jam', jam: 4 },
    ],
  },
  {
    name: 'SUMMIT SENTRY',
    hull: 41, power: 9,
    armor: 10,
    actions: [
      { move: 'guard', amount: 20 },
      { move: 'lock', lane: 0 },
      { move: 'triple', amount: 6 },
    ],
  },
  {
    name: 'LAST STOKER',
    hull: 34, power: 10,
    armor: 4,
    actions: [
      { move: 'jam', jam: 0 },
      { move: 'double', amount: 6 },
      { move: 'mine', lane: 2 },
    ],
  },
  {
    name: 'AURORA LYNX',
    hull: 32, power: 9,
    armor: 2,
    actions: [
      { move: 'mine', lane: 1 },
      { move: 'attack', amount: 7 },
      { move: 'double', amount: 5 },
    ],
  },
]

export const viaduct = [
  {
    name: 'CABLE THIEF',
    hull: 23, power: 7,
    actions: [
      { move: 'mine', lane: 0 },
      { move: 'double', amount: 2 },
      { move: 'guard', amount: 6 },
    ],
  },
  {
    name: 'TOLL COLLECTOR',
    hull: 32, power: 6,
    armor: 2,
    actions: [
      { move: 'lock', lane: 1 },
      { move: 'jam', jam: 2 },
      { move: 'attack', amount: 5 },
    ],
  },
  {
    name: 'SPAN MOTH',
    hull: 21, power: 5,
    actions: [
      { move: 'triple', amount: 1 },
      { move: 'hex' },
      { move: 'mine', lane: 2 },
    ],
  },
  {
    name: 'ARCH SENTINEL',
    hull: 34, power: 7,
    armor: 6,
    actions: [
      { move: 'guard', amount: 12 },
      { move: 'blockade', lane: 0 },
      { move: 'double', amount: 3 },
    ],
  },
  {
    name: 'ROPE WALKER',
    hull: 26, power: 6,
    actions: [
      { move: 'double', amount: 3 },
      { move: 'lock', lane: 2 },
      { move: 'jam', jam: 1 },
    ],
  },
  {
    name: 'GLASS DIVER',
    hull: 24, power: 8,
    actions: [
      { move: 'attack', amount: 5 },
      { move: 'mine', lane: 1 },
      { move: 'guard', amount: 4 },
    ],
  },
  {
    name: 'PYLON CRAB',
    hull: 31, power: 5,
    armor: 4,
    actions: [
      { move: 'blockade', lane: 1 },
      { move: 'guard', amount: 10 },
      { move: 'triple', amount: 2 },
    ],
  },
  {
    name: 'BELL KEEPER',
    hull: 27, power: 7,
    actions: [
      { move: 'hex' },
      { move: 'double', amount: 2 },
      { move: 'lock', lane: 0 },
    ],
  },
]

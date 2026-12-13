export const trestle = [
  {
    name: 'CEDAR WOLF',
    hull: 28, power: 8,
    actions: [
      { move: 'double', amount: 4 },
      { move: 'attack', amount: 3 },
      { move: 'mine', lane: 2 },
    ],
  },
  {
    name: 'RIVET CROW',
    hull: 23, power: 7,
    actions: [
      { move: 'jam', jam: 3 },
      { move: 'triple', amount: 2 },
      { move: 'lock', lane: 1 },
    ],
  },
  {
    name: 'WOODEN GIANT',
    hull: 36, power: 8,
    armor: 7,
    actions: [
      { move: 'guard', amount: 14 },
      { move: 'blockade', lane: 2 },
      { move: 'attack', amount: 6 },
    ],
  },
  {
    name: 'SAWTOOTH',
    hull: 26, power: 6,
    actions: [
      { move: 'triple', amount: 3 },
      { move: 'mine', lane: 0 },
      { move: 'double', amount: 2 },
    ],
  },
  {
    name: 'TAR PHANTOM',
    hull: 25, power: 7,
    actions: [
      { move: 'mine', lane: 1 },
      { move: 'hex' },
      { move: 'jam', jam: 0 },
    ],
  },
  {
    name: 'BEAM BEETLE',
    hull: 33, power: 6,
    armor: 5,
    actions: [
      { move: 'blockade', lane: 0 },
      { move: 'double', amount: 4 },
      { move: 'guard', amount: 13 },
    ],
  },
  {
    name: 'SCAFFOLD FOX',
    hull: 27, power: 8,
    actions: [
      { move: 'lock', lane: 2 },
      { move: 'attack', amount: 4 },
      { move: 'hex' },
    ],
  },
  {
    name: 'ASH PORTER',
    hull: 31, power: 7,
    armor: 3,
    actions: [
      { move: 'guard', amount: 8 },
      { move: 'jam', jam: 4 },
      { move: 'mine', lane: 2 },
    ],
  },
]

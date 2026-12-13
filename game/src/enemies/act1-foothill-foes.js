export const foothill = [
  {
    name: 'SWITCH-LANCER',
    hull: 26, power: 6,
    actions: [
      { move: 'lock', lane: 1 },
      { move: 'guard', amount: 8 },
      { move: 'attack', amount: 4 },
    ],
  },
  {
    name: 'SIGNAL-PHANTOM',
    hull: 22, power: 5,
    actions: [
      { move: 'mine', lane: 2 },
      { move: 'hex' },
      { move: 'attack', amount: 2 },
    ],
  },
  {
    name: 'RIFT JACKAL',
    hull: 24, power: 6,
    actions: [
      { move: 'double', amount: 2 },
      { move: 'attack', amount: 1 },
      { move: 'guard', amount: 5 },
    ],
  },
  {
    name: 'CRAG HAUNT',
    hull: 28, power: 5,
    armor: 3,
    actions: [
      { move: 'blockade', lane: 0 },
      { move: 'guard', amount: 7 },
      { move: 'double', amount: 1 },
    ],
  },
  {
    name: 'ICE DRONE',
    hull: 21, power: 5,
    actions: [
      { move: 'mine', lane: 1 },
      { move: 'jam', jam: 0 },
      { move: 'attack', amount: 3 },
    ],
  },
  {
    name: 'GULLY JUDGE',
    hull: 30, power: 7,
    actions: [
      { move: 'guard', amount: 9 },
      { move: 'lock', lane: 2 },
      { move: 'attack', amount: 2 },
    ],
  },
  {
    name: 'VAULT JACKAL',
    hull: 25, power: 5,
    actions: [
      { move: 'double', amount: 1 },
      { move: 'mine', lane: 0 },
      { move: 'hex' },
    ],
  },
  {
    name: 'STORM HAUNT',
    hull: 23, power: 6,
    actions: [
      { move: 'jam', jam: 1 },
      { move: 'guard', amount: 6 },
      { move: 'lock', lane: 0 },
    ],
  },
]

export const gatekeeper = [
  {
    name: 'GATEKEEPER',
    hull: 42,
    secondHull: 36,
    phases: [
      {
        power: 7,
        guard: 1,
        actions: [
          { move: 'lock', lane: 1 },
          { move: 'guard', amount: 9 },
          { move: 'attack', amount: 4 },
        ],
      },
      {
        power: 11,
        guard: 6,
        actions: [
          { move: 'blockade', lane: 0 },
          {
            move: 'double',
            amount: 6,
            sunder: 2,
          },
          { move: 'jam', jam: 0 },
        ],
      },
    ],
  },
  {
    name: 'TOLL REVENANT',
    hull: 38,
    secondHull: 34,
    phases: [
      {
        power: 6,
        guard: 1,
        actions: [
          { move: 'mine', lane: 2 },
          { move: 'hex' },
          { move: 'double', amount: 3 },
        ],
      },
      {
        power: 10,
        guard: 4,
        actions: [
          { move: 'mine', lane: 1 },
          { move: 'triple', amount: 5 },
          { move: 'lock', lane: 2 },
        ],
      },
    ],
  },
]

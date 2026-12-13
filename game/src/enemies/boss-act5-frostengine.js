export const frostengine = [
  {
    name: 'FROST ENGINE',
    hull: 58,
    secondHull: 63,
    phases: [
      {
        power: 10,
        guard: 5,
        actions: [
          { move: 'blockade', lane: 2 },
          { move: 'guard', amount: 18 },
          {
            move: 'double',
            amount: 6,
            sunder: 2,
          },
        ],
      },
      {
        power: 15,
        guard: 14,
        actions: [
          { move: 'lock', lane: 1 },
          {
            move: 'triple',
            amount: 8,
            sunder: 2,
          },
          { move: 'mine', lane: 0 },
        ],
      },
    ],
  },
  {
    name: 'GLACIER MAW',
    hull: 54,
    secondHull: 58,
    phases: [
      {
        power: 11,
        guard: 5,
        actions: [
          {
            move: 'double',
            amount: 6,
            sunder: 2,
          },
          { move: 'mine', lane: 0 },
          { move: 'jam', jam: 1 },
        ],
      },
      {
        power: 16,
        guard: 9,
        actions: [
          {
            move: 'triple',
            amount: 9,
            sunder: 3,
          },
          { move: 'blockade', lane: 0 },
          {
            move: 'attack',
            amount: 10,
            sunder: 3,
          },
        ],
      },
    ],
  },
]

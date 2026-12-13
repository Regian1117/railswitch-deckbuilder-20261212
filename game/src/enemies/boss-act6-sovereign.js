export const sovereign = [
  {
    name: 'SOVEREIGN',
    hull: 64,
    secondHull: 72,
    phases: [
      {
        power: 12,
        guard: 6,
        actions: [
          { move: 'lock', lane: 1 },
          { move: 'guard', amount: 20 },
          {
            move: 'triple',
            amount: 6,
            sunder: 2,
          },
        ],
      },
      {
        power: 18,
        guard: 16,
        actions: [
          { move: 'mine', lane: 2 },
          {
            move: 'double',
            amount: 10,
            sunder: 3,
          },
          { move: 'blockade', lane: 0 },
        ],
      },
    ],
  },
  {
    name: 'TERMINUS REX',
    hull: 60,
    secondHull: 68,
    phases: [
      {
        power: 11,
        guard: 6,
        actions: [
          { move: 'mine', lane: 0 },
          {
            move: 'double',
            amount: 6,
            sunder: 2,
          },
          { move: 'hex' },
        ],
      },
      {
        power: 17,
        guard: 12,
        actions: [
          {
            move: 'triple',
            amount: 10,
            sunder: 3,
          },
          { move: 'lock', lane: 2 },
          { move: 'jam', jam: 4 },
        ],
      },
    ],
  },
]

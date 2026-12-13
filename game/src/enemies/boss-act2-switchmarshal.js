export const switchmarshal = [
  {
    name: 'SWITCHMARSHAL',
    hull: 46,
    secondHull: 43,
    phases: [
      {
        power: 8,
        guard: 2,
        actions: [
          { move: 'lock', lane: 2 },
          { move: 'jam', jam: 2 },
          { move: 'double', amount: 4 },
        ],
      },
      {
        power: 13,
        guard: 8,
        actions: [
          { move: 'lock', lane: 0 },
          {
            move: 'triple',
            amount: 6,
            sunder: 2,
          },
          { move: 'mine', lane: 1 },
        ],
      },
    ],
  },
  {
    name: 'CROWN OF HAIL',
    hull: 43,
    secondHull: 39,
    phases: [
      {
        power: 7,
        guard: 2,
        actions: [
          { move: 'mine', lane: 0 },
          { move: 'guard', amount: 10 },
          { move: 'triple', amount: 3 },
        ],
      },
      {
        power: 12,
        guard: 5,
        actions: [
          {
            move: 'double',
            amount: 6,
            sunder: 2,
          },
          { move: 'blockade', lane: 1 },
          { move: 'jam', jam: 1 },
        ],
      },
    ],
  },
]

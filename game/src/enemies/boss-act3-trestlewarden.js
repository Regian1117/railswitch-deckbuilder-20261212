export const trestlewarden = [
  {
    name: 'TRESTLE WARDEN',
    hull: 51,
    secondHull: 50,
    phases: [
      {
        power: 9,
        guard: 3,
        actions: [
          { move: 'blockade', lane: 0 },
          { move: 'guard', amount: 14 },
          { move: 'double', amount: 4 },
        ],
      },
      {
        power: 15,
        guard: 10,
        actions: [
          {
            move: 'triple',
            amount: 7,
            sunder: 2,
          },
          { move: 'lock', lane: 2 },
          { move: 'guard', amount: 18 },
        ],
      },
    ],
  },
  {
    name: 'TIMBER TITAN',
    hull: 48,
    secondHull: 44,
    phases: [
      {
        power: 8,
        guard: 3,
        actions: [
          { move: 'double', amount: 4 },
          { move: 'jam', jam: 3 },
          { move: 'mine', lane: 2 },
        ],
      },
      {
        power: 14,
        guard: 7,
        actions: [
          { move: 'mine', lane: 0 },
          {
            move: 'attack',
            amount: 9,
            sunder: 3,
          },
          {
            move: 'double',
            amount: 7,
            sunder: 2,
          },
        ],
      },
    ],
  },
]

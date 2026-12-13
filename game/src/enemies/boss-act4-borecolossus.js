export const borecolossus = [
  {
    name: 'BORE COLOSSUS',
    hull: 55,
    secondHull: 57,
    phases: [
      {
        power: 10,
        guard: 4,
        actions: [
          { move: 'guard', amount: 16 },
          {
            move: 'attack',
            amount: 6,
            sunder: 2,
          },
          { move: 'lock', lane: 1 },
        ],
      },
      {
        power: 14,
        guard: 12,
        actions: [
          { move: 'blockade', lane: 2 },
          {
            move: 'double',
            amount: 8,
            sunder: 2,
          },
          { move: 'triple', amount: 5 },
        ],
      },
    ],
  },
  {
    name: 'COAL LEVIATHAN',
    hull: 50,
    secondHull: 53,
    phases: [
      {
        power: 9,
        guard: 4,
        actions: [
          { move: 'mine', lane: 1 },
          { move: 'hex' },
          { move: 'triple', amount: 5 },
        ],
      },
      {
        power: 13,
        guard: 8,
        actions: [
          { move: 'jam', jam: 5 },
          { move: 'mine', lane: 2 },
          {
            move: 'double',
            amount: 9,
            sunder: 3,
          },
        ],
      },
    ],
  },
]

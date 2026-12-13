export const ram = [
  {
    name: 'COUPLER SLAM',
    lane: 1, cost: 1,
    type: 'DMG', value: 13,
    trait: 'Derailed',
    tracks: [
      { armor: 2 },
      { strike: 2 },
      { coins: 2 },
    ],
  },
  {
    name: 'SPLIT AXLE',
    lane: 1, cost: 1,
    type: 'DMG', value: 9,
    trait: '',
    tracks: [
      { barrier: 2 },
      { shatter: 4 },
      { scry: 1 },
    ],
  },
  {
    name: 'PILOT BEAM',
    fortified: 6,
    lane: 1, cost: 2,
    type: 'DMG', value: 21,
    trait: '',
    tracks: [
      { armor: 6 },
      { strike: 5 },
      { draw: 1 },
    ],
  },
  {
    name: 'GRANITE NOSE',
    lane: 1, cost: 2,
    type: 'DMG', value: 18,
    trait: 'Pierce',
    tracks: [
      { retainBlock: 4 },
      { strike: 6 },
      { discount: 1 },
    ],
  },
  {
    name: 'COAL HAMMER',
    pierce: 4,
    lane: 1, cost: 1,
    type: 'DMG', value: 11,
    trait: 'Weak',
    tracks: [
      { reflect: 3 },
      { proc: 'Weak' },
      { coins: 4 },
    ],
  },
  {
    name: 'SNOWPLOW',
    exhaustDraw: 2,
    fortified: 8,
    lane: 1, cost: 3,
    type: 'DMG', value: 31,
    trait: 'Exhaust',
    tracks: [
      { armor: 12 },
      { shatter: 15 },
      { draw: 2 },
    ],
  },
]

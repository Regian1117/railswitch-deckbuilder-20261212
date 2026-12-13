export const overdrive = [
  {
    name: 'RED GOVERNOR',
    fortified: 3,
    lane: 1, cost: 2,
    type: 'DMG', value: 12,
    trait: 'Overdrive',
    ignite: true,
    tracks: [
      { armor: 4 },
      { surge: 6 },
      { coins: 5 },
    ],
  },
  {
    name: 'STEAM LANCE',
    lane: 1, cost: 1,
    type: 'DMG', value: 9,
    trait: 'Pierce',
    tracks: [
      { barrier: 3 },
      { surge: 9 },
      { draw: 1 },
    ],
  },
  {
    name: 'BOILER RUSH',
    lane: 1, cost: 2,
    type: 'DMG', value: 17,
    trait: '+1 Energy',
    tracks: [
      { reflect: 4 },
      { surge: 7 },
      { scry: 2 },
    ],
  },
  {
    name: 'PEAK PRESSURE',
    retain: true,
    lane: 1, cost: 3,
    type: 'DMG', value: 27,
    trait: 'Overdrive',
    ignite: true,
    tracks: [
      { retainBlock: 8 },
      { surge: 12 },
      { discount: 1 },
    ],
  },
  {
    name: 'FLYWHEEL',
    lane: 1, cost: 1,
    type: 'DMG', value: 10,
    trait: 'Draw 1',
    tracks: [
      { armor: 3 },
      { surge: 5 },
      { shunt: 1 },
    ],
  },
  {
    name: 'HOT BEARINGS',
    exhaustDraw: 1,
    lane: 1, cost: 0,
    type: 'DMG', value: 4,
    trait: 'Exhaust',
    tracks: [
      { barrier: 1 },
      { surge: 10 },
      { coins: 3 },
    ],
  },
]

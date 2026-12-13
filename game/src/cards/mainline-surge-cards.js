export const surge = [
  {
    name: 'VOLT PIKE',
    lane: 1, cost: 2,
    type: 'DMG', value: 16,
    trait: 'Draw 1',
    tracks: [
      { armor: 5 },
      { surge: 8 },
      { discount: 1 },
    ],
  },
  {
    name: 'STEAM VENT',
    exhaustDraw: 1,
    lane: 1, cost: 0,
    type: 'DMG', value: 2,
    trait: 'Weak',
    tracks: [
      { barrier: 2 },
      { proc: 'Burn' },
      { coins: 1 },
    ],
  },
  {
    name: 'ARC DRIVER',
    lane: 1, cost: 2,
    type: 'DMG', value: 15,
    trait: 'Pierce',
    tracks: [
      { reflect: 5 },
      { surge: 14 },
      { draw: 1 },
    ],
  },
  {
    name: 'DYNAMO WHEEL',
    fortified: 3,
    lane: 1, cost: 1,
    type: 'DMG', value: 8,
    trait: '+1 Energy',
    tracks: [
      { retainBlock: 2 },
      { strike: 3 },
      { scry: 3 },
    ],
  },
  {
    name: 'LIVE WIRE',
    exhaustDraw: 1,
    pierce: 3,
    lane: 1, cost: 1,
    type: 'DMG', value: 11,
    trait: 'Exhaust',
    tracks: [
      { armor: 8 },
      { proc: 'Burn' },
      { draw: 2 },
    ],
  },
  {
    name: 'THUNDERHEAD',
    retain: true,
    lane: 1, cost: 3,
    type: 'DMG', value: 24,
    trait: '+1 Energy',
    tracks: [
      { barrier: 7 },
      { surge: 15 },
      { shunt: 1 },
    ],
  },
]

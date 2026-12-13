export const counter = [
  {
    name: 'BACKLASH',
    fortified: 4,
    lane: 0, cost: 1,
    type: 'BLOCK', value: 7,
    trait: '',
    tracks: [
      { reflect: 8 },
      { strike: 6 },
      { coins: 3 },
    ],
  },
  {
    name: 'SPRING STEEL',
    pierce: 3,
    lane: 0, cost: 1,
    type: 'DMG', value: 8,
    trait: '+3 Block',
    tracks: [
      { reflect: 5 },
      { shatter: 4 },
      { draw: 1 },
    ],
  },
  {
    name: 'MIRROR ICE',
    retain: true,
    lane: 0, cost: 2,
    type: 'BLOCK', value: 13,
    trait: 'Weak',
    tracks: [
      { reflect: 12 },
      { proc: 'Weak' },
      { scry: 2 },
    ],
  },
  {
    name: 'KICKBACK',
    exhaustDraw: 1,
    lane: 0, cost: 0,
    type: 'DMG', value: 3,
    trait: 'Exhaust',
    tracks: [
      { reflect: 4 },
      { strike: 3 },
      { shunt: 1 },
    ],
  },
  {
    name: 'REBOUND RAIL',
    lane: 0, cost: 2,
    type: 'DMG', value: 13,
    trait: 'Draw 1',
    tracks: [
      { reflect: 7 },
      { proc: 'Burn' },
      { discount: 1 },
    ],
  },
  {
    name: 'BUFFER SPIKE',
    lane: 0, cost: 1,
    type: 'BLOCK', value: 6,
    trait: 'Pierce',
    tracks: [
      { reflect: 9 },
      { strike: 8 },
      { scry: 1 },
    ],
  },
]

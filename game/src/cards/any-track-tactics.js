export const track = [
  {
    name: 'BRASS HOOK',
    lane: 0, cost: 1,
    type: 'DMG', value: 10,
    trait: 'Draw 1',
    tracks: [
      { reflect: 4 },
      { shatter: 7 },
      { shunt: 1 },
    ],
  },
  {
    name: 'HORN HOOK',
    lane: 1, cost: 1,
    type: 'DMG', value: 12,
    trait: 'Weak',
    tracks: [
      { armor: 3 },
      { proc: 'Weak' },
      { velocity: 2 },
    ],
  },
  {
    name: 'GILT PLATE',
    lane: 2, cost: 1,
    type: 'BLOCK', value: 10,
    trait: 'Repair 2',
    tracks: [
      { barrier: 5 },
      { strike: 5 },
      { coins: 8 },
    ],
  },
  {
    name: 'BLIND BEND',
    lane: 0, cost: 0,
    type: 'BLOCK', value: 2,
    trait: 'Exhaust',
    tracks: [
      { depot: 6 },
      { proc: 'Vulnerable' },
      { forge: 6 },
    ],
  },
  {
    name: 'CREW SWAP',
    lane: 1, cost: 1,
    type: 'DRAW', value: 2,
    trait: 'Repair 2',
    tracks: [
      { retainBlock: 6 },
      { strike: 6 },
      { discount: 1 },
    ],
  },
  {
    name: 'CROSSING BELL',
    lane: 2, cost: 2,
    type: 'DMG', value: 17,
    trait: 'Stun',
    tracks: [
      { reflect: 7 },
      { surge: 8 },
      { draw: 1 },
    ],
  },
  {
    name: 'WATER TOWER',
    lane: 0, cost: 2,
    type: 'BLOCK', value: 17,
    trait: 'Draw 1',
    tracks: [
      { depot: 7 },
      { shatter: 10 },
      { scry: 4 },
    ],
  },
  {
    name: 'SWITCHBLADE',
    lane: 2, cost: 1,
    type: 'DMG', value: 11,
    trait: 'Draw 2',
    tracks: [
      { armor: 2 },
      { strike: 2 },
      { forge: 5 },
    ],
  },
  {
    name: 'SPARE AXLE',
    lane: 2, cost: 1,
    type: 'BLOCK', value: 11,
    trait: '+3 Block',
    tracks: [
      { reflect: 5 },
      { proc: 'Burn' },
      { velocity: 2 },
    ],
  },
]

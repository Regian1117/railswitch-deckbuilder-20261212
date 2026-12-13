export const anchor = [
  {
    name: 'BRAKE LOCK',
    lane: 0, cost: 2,
    type: 'BLOCK', value: 16,
    trait: 'Stun',
    tracks: [
      { retainBlock: 6 },
      { shatter: 7 },
      { draw: 1 },
    ],
  },
  {
    name: 'MOORING PIN',
    retainUntilPlayed: true,
    lane: 0, cost: 1,
    type: 'DMG', value: 7,
    trait: 'Weak',
    tracks: [
      { depot: 7 },
      { proc: 'Weak' },
      { scry: 3 },
    ],
  },
  {
    name: 'FREIGHT STOP',
    lane: 0, cost: 1,
    type: 'BLOCK', value: 9,
    trait: 'Repair 2',
    tracks: [
      { depot: 5 },
      { strike: 4 },
      { draw: 1 },
    ],
  },
  {
    name: 'SLEEPER BOLT',
    lane: 0, cost: 0,
    type: 'BLOCK', value: 3,
    trait: '',
    tracks: [
      { retainBlock: 2 },
      { strike: 1 },
      { coins: 1 },
    ],
  },
  {
    name: 'YARD CLAMP',
    fortified: 5,
    lane: 0, cost: 2,
    type: 'DMG', value: 15,
    trait: 'Stun',
    tracks: [
      { armor: 6 },
      { shatter: 6 },
      { discount: 1 },
    ],
  },
  {
    name: 'TERMINAL STAY',
    exhaustDraw: 2,
    lane: 0, cost: 1,
    type: 'BLOCK', value: 11,
    trait: 'Exhaust',
    tracks: [
      { depot: 10 },
      { proc: 'Vulnerable' },
      { shunt: 1 },
    ],
  },
]

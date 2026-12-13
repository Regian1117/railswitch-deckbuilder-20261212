export const forge = [
  {
    name: 'RAILBREAKER',
    lane: 0, cost: 1,
    type: 'BLOCK', value: 14,
    trait: '',
    tracks: [
      { reflect: 10 },
      { shatter: 16 },
      { draw: 1 },
    ],
  },
  {
    name: 'MOLTEN SHOE',
    lane: 1, cost: 2,
    type: 'DMG', value: 22,
    trait: 'Derailed',
    tracks: [
      { armor: 7 },
      { proc: 'Burn' },
      { forge: 12 },
    ],
  },
  {
    name: 'GOLDEN TONGS',
    pierce: 4,
    lane: 2, cost: 1,
    type: 'DMG', value: 13,
    trait: 'Repair 2',
    tracks: [
      { depot: 8 },
      { strike: 8 },
      { coins: 12 },
    ],
  },
  {
    name: 'WELD SPARK',
    exhaustDraw: 2,
    lane: 0, cost: 0,
    type: 'DMG', value: 7,
    trait: 'Exhaust',
    tracks: [
      { barrier: 5 },
      { proc: 'Burn' },
      { draw: 2 },
    ],
  },
  {
    name: 'ANVIL DROP',
    fortified: 12,
    lane: 1, cost: 3,
    type: 'DMG', value: 32,
    trait: 'Stun',
    tracks: [
      { reflect: 10 },
      { surge: 18 },
      { discount: 1 },
    ],
  },
  {
    name: 'BLAST FURNACE',
    lane: 2, cost: 2,
    type: 'DMG', value: 18,
    trait: 'Overdrive',
    ignite: true,
    tracks: [
      { retainBlock: 8 },
      { proc: 'Burn' },
      { shunt: 1 },
    ],
  },
  {
    name: 'SILVER CAST',
    lane: 0, cost: 1,
    type: 'BLOCK', value: 12,
    trait: '+1 Energy',
    tracks: [
      { barrier: 6 },
      { strike: 7 },
      { forge: 9 },
    ],
  },
]

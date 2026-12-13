export const vane = {
  id: 0,
  name: 'RIDGE RUNNER',
  chassis: 'VANE',
  hp: 64,
  passive: 'Start with 6 Block',
  openingBlock: 6,
  signatures: [
    {
      name: 'WIND SHIELD',
      lane: 0, cost: 1,
      type: 'BLOCK', value: 10,
      trait: 'Draw 1',
      tracks: [
        { reflect: 6 },
        { strike: 6 },
        { coins: 4 },
      ],
    },
    {
      name: 'VANE CUTTER',
      lane: 1, cost: 1,
      type: 'DMG', value: 12,
      trait: 'Pierce',
      tracks: [
        { barrier: 4 },
        { surge: 7 },
        { draw: 1 },
      ],
    },
    {
      name: 'TAILWIND',
      lane: 2, cost: 0,
      type: 'DRAW', value: 1,
      trait: 'Exhaust',
      tracks: [
        { armor: 5 },
        { proc: 'Weak' },
        { velocity: 3 },
      ],
    },
  ],
  starters: [
    ['SHUNT+', 4],
    ['COUPLER SLAM', 2],
    ['IRON BUFFER', 3],
    ['SIGNAL FLARE', 2],
    ['BRAKE LOCK', 2],
    ['SPLIT AXLE', 2],
  ],
}

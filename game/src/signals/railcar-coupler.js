export const coupler = {
  id: 2,
  name: 'QUICK SILVER',
  chassis: 'COUPLER',
  hp: 60,
  passive: 'Right strikes +3',
  rightDamage: 3,
  signatures: [
    {
      name: 'CHAIN GUARD',
      lane: 0, cost: 1,
      type: 'BLOCK', value: 9,
      trait: '+1 Energy',
      tracks: [
        { barrier: 3 },
        { strike: 4 },
        { forge: 5 },
      ],
    },
    {
      name: 'SLING LINK',
      fortified: 4,
      pierce: 3,
      lane: 1, cost: 1,
      type: 'DMG', value: 10,
      trait: 'Derailed',
      tracks: [
        { armor: 3 },
        { surge: 6 },
        { draw: 1 },
      ],
    },
    {
      name: 'HOOK TURN',
      lane: 2, cost: 1,
      type: 'DMG', value: 8,
      trait: 'Draw 2',
      tracks: [
        { reflect: 3 },
        { shatter: 7 },
        { velocity: 3 },
      ],
    },
  ],
  starters: [
    ['RIDGE DASH', 4],
    ['QUICK RELEASE', 3],
    ['SPRING STEEL', 3],
    ['COUPLER SLAM', 2],
    ['MAIL HOOK', 1],
    ['TRANSFER ARM', 2],
  ],
}

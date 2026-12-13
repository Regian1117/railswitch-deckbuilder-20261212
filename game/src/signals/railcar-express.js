export const express = {
  id: 3,
  name: 'STAR RELAY',
  chassis: 'EXPRESS',
  hp: 62,
  passive: 'Start with +1 energy',
  openingEnergy: 1,
  signatures: [
    {
      name: 'FAST FREIGHT',
      retain: true,
      lane: 0, cost: 2,
      type: 'BLOCK', value: 15,
      trait: 'Draw 1',
      tracks: [
        { retainBlock: 7 },
        { strike: 6 },
        { discount: 1 },
      ],
    },
    {
      name: 'EXPRESS RAM',
      fortified: 6,
      lane: 1, cost: 2,
      type: 'DMG', value: 20,
      trait: 'Pierce',
      tracks: [
        { armor: 7 },
        { surge: 9 },
        { coins: 6 },
      ],
    },
    {
      name: 'GREEN LIGHT',
      retainUntilPlayed: true,
      lane: 2, cost: 1,
      type: 'DRAW', value: 2,
      trait: '+1 Energy',
      tracks: [
        { depot: 5 },
        { proc: 'Burn' },
        { forge: 7 },
      ],
    },
  ],
  starters: [
    ['VOLT PIKE', 4],
    ['COUPLER SLAM', 3],
    ['SHUNT+', 3],
    ['SIGNAL FLARE', 2],
    ['IRON BUFFER', 1],
    ['ARC DRIVER', 2],
  ],
}

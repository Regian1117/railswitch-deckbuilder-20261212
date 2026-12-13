export const warden = {
  id: 1,
  name: 'NORTH AXLE',
  chassis: 'WARDEN',
  hp: 78,
  passive: 'Retain up to 3 Block',
  retention: 3,
  signatures: [
    {
      name: 'WATCH HOUSE',
      retain: true,
      lane: 0, cost: 1,
      type: 'BLOCK', value: 14,
      trait: 'Repair 2',
      tracks: [
        { depot: 8 },
        { shatter: 7 },
        { scry: 3 },
      ],
    },
    {
      name: 'GATE BOLT',
      lane: 1, cost: 2,
      type: 'DMG', value: 17,
      trait: 'Stun',
      tracks: [
        { retainBlock: 6 },
        { strike: 6 },
        { coins: 5 },
      ],
    },
    {
      name: 'PATROL LOOP',
      lane: 2, cost: 1,
      type: 'DMG', value: 8,
      trait: 'Draw 1',
      tracks: [
        { reflect: 5 },
        { proc: 'Weak' },
        { shunt: 1 },
      ],
    },
  ],
  starters: [
    ['BACKLASH', 4],
    ['SPLIT AXLE', 3],
    ['IRON BUFFER', 3],
    ['MANIFEST', 2],
    ['STONE APRON', 1],
    ['RIVET LINE', 2],
  ],
}

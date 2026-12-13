export function startingDeck(car,cards){
  const index=new Map(cards.map(c=>[c.name,c])),deck=[]
  for(const [name,copies] of car.starters){
    const card=index.get(name)
    if(!card||card.curse)throw new Error('Invalid starter '+name)
    if(!Number.isInteger(copies)||copies<1)throw new RangeError('Invalid starter count')
    for(let i=0;i<copies;i++)deck.push(card)
  }
  for(const sig of car.signatures){
    const card=index.get(sig.name)
    if(card?.chassis!==car.chassis)throw new Error('Missing signature '+sig.name)
    deck.push(card)
  }
  checkCoverage(deck)
  return deck
}
function checkCoverage(deck){
  if(deck.length!==18)throw new Error('Expected 18 starting cards')
  const cheap=deck.filter(c=>c.cost<=1)
  for(const lane of [0,1,2]){
    if(!cheap.some(c=>c.lane===lane))throw new Error('Missing cheap placement on track '+lane)
  }
  if(!cheap.some(c=>c.type==='DMG'))throw new Error('Missing opening attack')
  if(!deck.some(c=>c.type==='BLOCK'))throw new Error('Missing defense')
}
export function signatures(cars){
  const pool=[]
  for(const car of cars){
    const rails=new Set()
    for(const card of car.signatures){
      rails.add(card.lane)
      pool.push({...card,chassis:car.chassis,family:'signature'})
    }
    if(rails.size!==3)throw new Error('Incomplete signature set '+car.name)
  }
  return pool
}

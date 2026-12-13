export function startingDeck(car,cards){
  const idx=new Map(cards.map(c=>[c.name,c])),dk=[]
  for(const [nm,cp] of car.starters){
    const c=idx.get(nm)
    if(!c||c.curse)throw new Error('Invalid starter '+nm)
    if(!Number.isInteger(cp)||cp<1)throw new RangeError('Invalid starter count')
    for(let i=0;i<cp;i++)dk.push(c)
  }
  for(const sg of car.signatures){
    const c=idx.get(sg.name)
    if(c?.chassis!==car.chassis)throw new Error('Missing signature '+sg.name)
    dk.push(c)
  }
  checkCoverage(dk)
  return dk
}
function checkCoverage(dk){
  if(dk.length!==18)throw new Error('Expected 18 starting cards')
  const ch=dk.filter(c=>c.cost<=1)
  for(const ln of [0,1,2])if(!ch.some(c=>c.lane===ln))throw new Error('Missing cheap placement on track '+ln)
  if(!ch.some(c=>c.type==='DMG'))throw new Error('Missing opening attack')
  if(!dk.some(c=>c.type==='BLOCK'))throw new Error('Missing defense')
}
export function signatures(cars){
  const pool=[]
  for(const car of cars){
    const rails=new Set()
    for(const c of car.signatures){
      rails.add(c.lane)
      pool.push({...c,chassis:car.chassis,family:'signature'})
    }
    if(rails.size!==3)throw new Error('Incomplete signature set '+car.name)
  }
  return pool
}

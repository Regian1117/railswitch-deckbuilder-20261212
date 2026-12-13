export function tagCard(c){
  const t=new Set([c.type,c.family])
  if(c.cost===0)t.add('free')
  if(c.cost>=2)t.add('heavy')
  if(c.curse)t.add('jam')
  if(c.ignite)t.add('surge')
  if(c.trait)t.add(c.trait)
  if(c.trait.startsWith('Draw'))t.add('DRAW')
  if(c.trait==='Derailed')t.add('Vulnerable')
  for(const ef of c.tracks)for(const [k,v] of Object.entries(ef)){
    t.add(k==='proc'?v:k)
    if(def.has(k))t.add('defense')
    if(mov.has(k))t.add('tempo')
    if(k==='forge'||k==='depot')t.add('station')
  }
  return [...t]
}
const def=new Set(['reflect','armor','retainBlock','barrier'])
const mov=new Set(['velocity','discount','draw','scry','shunt'])
export function synergyIndex(cards){
  const idx=new Map()
  for(const c of cards)for(const tag of c.tags){
    if(!idx.has(tag))idx.set(tag,[])
    idx.get(tag).push(c)
  }
  return idx
}
export function forgePool(idx,bosses){
  const r=[...idx.get('rare-viaduct'),...idx.get('rare-forge')]
  if(bosses>0)r.push(...idx.get('boss-trophy'))
  return r
}

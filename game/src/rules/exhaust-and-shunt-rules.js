export function routePlayed(s,c,fm,deal){
  if(s.exhaust.includes(c)&&c.unique)throw new Error('Unique card already exhausted')
  const ex=c.exhaust||c.trait==='Exhaust',sh=fm.shunt&&s.discard.length>0
  let rec=null
  if(sh){
    const idx=shuntIndex(s.discard,fm.lane)
    if(idx>=0){rec=s.discard.splice(idx,1)[0];s.draw.push(rec)}
  }
  if(!ex){s.discard.push(c);return {pile:'discard',recovered:rec,drawn:[]}}
  s.exhaust.push(c)
  const cnt=exhaustBonus(s,c),dr=deal(s,cnt)
  s.exhaustDraws+=dr.length
  return {pile:'exhaust',recovered:rec,drawn:dr}
}
function shuntIndex(dc,ln){
  const m=dc.findLastIndex(c=>!c.curse&&c.lane===ln)
  return m>=0?m:dc.findLastIndex(c=>!c.curse)
}
function exhaustBonus(s,c){
  const sg=s.signals.some(x=>x.hook==='exhaust'),bs=c.exhaustDraw||0
  return Math.min(10-s.hand.length,bs+Number(sg))
}
export function isExhaustCard(c){
  return Boolean(c&&(c.exhaust||c.trait==='Exhaust'))
}
export function purgeCount(s){
  return s.exhaust?.length||0
}

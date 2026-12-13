export function planCard(s,i,lane,target,r){
  const c=s.hand[i],e=s.foes[target]
  if(!c||!e||e.hp<=0)return {error:'Choose a card and a live target'}
  const rt=r.routeChoice(s,lane,r.station),pr=r.trackForm(c,lane),cb=r.alignment(s,lane,pr)
  const fm=r.contextualize(pr,s,rt,cb,r.attacks({...s,foes:[e]})),bn=r.signalBonus(s,lane,rt.firstSide,cb.overdrive)
  const hz=r.trackHazard(s,lane,bn.resistance);if(hz.error)return {error:hz.error}
  const qt=r.energyCost(s,c,lane);if(s.energy<qt.cost)return {error:'Insufficient energy'}
  const sv=lane===2?(r.chassis(s.railcar).rightDamage||0):0,bs=c.type==='DMG'?c.value+bn.damage+sv:0
  const gd=r.guardGain(fm,bn,lane),{block}=gd,draw=fm.draw+cb.drawBonus,heal=fm.heal+bn.heal,gold=fm.coins+bn.gold
  const hit=r.railDamage(s,e,fm,bs,cb);r.procStatus(hit.after,fm)
  const th=r.attacks(s)-r.attacks({...s,foes:[e]})+(hit.ko?0:r.attacks({...s,foes:[hit.after]}))
  return {c,e,i,lane,target,...rt,...cb,...hit,...gd,form:fm,quote:qt,draw,heal,gold,mine:hz.mine,threat:th,take:Math.max(0,th-s.block-block-s.barrier-gd.barrier)}
}
export function planLine(s,p,frozen=false){
  if(p.error)return p.error
  const hs=s.played.slice(-2).map(describePlay),ac=p.damage&&p.mult>1?p.c.name+' ('+p.c.value+' ×'+p.mult+')':p.c.name
  const act=hs.concat(ac).join(' + '),ef=[]
  if(p.damage)ef.push('-'+p.damage+(p.overdrive?' OVERDRIVE':' DMG'))
  if(p.block)ef.push(p.block+' BLK')
  if(p.barrier)ef.push(p.barrier+' BARRIER')
  if(p.gold)ef.push(p.gold+' GOLD')
  if(p.draw)ef.push(p.draw+' DRAW')
  if(p.firstSide&&p.dest!=='END')ef.push('SET '+p.dest)
  if(p.mine)ef.push('MINE -'+p.mine+' HP')
  if(p.heal)ef.push('REPAIR '+p.heal)
  if(!frozen){
    if(p.form.proc)ef.push(p.form.proc)
    if(p.c.exhaust)ef.push('EXHAUST')
    if(p.precision)ef.push('PRECISION')
    if(p.quote.cost!==p.c.cost)ef.push('COST '+p.quote.cost)
    const gn=p.refund+Number(p.c.trait==='+1 Energy');if(gn)ef.push(gn+' ENERGY')
    if(!p.firstSide&&p.dest!=='END')ef.push('NEXT '+p.dest)
    if(p.absorb)ef.push(p.absorb+' GUARDED')
  }
  return act+' = '+ef.join(' + ')+(p.ko?' (KO!)':p.phase?' (PHASE II)':'')
}
export function describePlay(p){
  const d=[]
  if(p.damage)d.push(p.damage)
  if(p.block)d.push(p.block+' BLK')
  if(p.firstSide&&p.dest!=='END')d.push('SET '+p.dest)
  return d.length?p.name+' ('+d.join(', ')+')':p.name
}

export function planCard(s,i,lane,target,rules){
  const c=s.hand[i],e=s.foes[target]
  if(!c||!e||e.hp<=0)return {error:'Choose a card and a live target'}
  const route=rules.routeChoice(s,lane,rules.station),profile=rules.trackForm(c,lane)
  const combo=rules.alignment(s,lane,profile)
  const form=rules.contextualize(profile,s,route,combo,rules.attacks({...s,foes:[e]}))
  const bonus=rules.signalBonus(s,lane,route.firstSide,combo.overdrive)
  const hazard=rules.trackHazard(s,lane,bonus.resistance)
  if(hazard.error)return {error:hazard.error}
  const quote=rules.energyCost(s,c,lane)
  if(s.energy<quote.cost)return {error:'Insufficient energy'}
  const silver=lane===2?(rules.chassis(s.railcar).rightDamage||0):0
  const base=c.type==='DMG'?c.value+bonus.damage+silver:0
  const guard=rules.guardGain(form,bonus,lane),{block}=guard
  const draw=form.draw+combo.drawBonus,heal=form.heal+bonus.heal,gold=form.coins+bonus.gold
  const hit=rules.railDamage(s,e,form,base,combo)
  rules.procStatus(hit.after,form)
  const before=rules.attacks(s),canceled=rules.attacks({...s,foes:[e]})
  const remaining=hit.ko?0:rules.attacks({...s,foes:[hit.after]})
  const threat=before-canceled+remaining
  const take=Math.max(0,threat-s.block-block-s.barrier-guard.barrier)
  return {c,e,i,lane,target,...route,...combo,...hit,...guard,form,quote,draw,heal,gold,mine:hazard.mine,threat,take}
}
export function planLine(s,p,frozen=false){
  if(p.error)return p.error
  const history=s.played.slice(-2).map(describePlay)
  const active=p.damage&&p.mult>1?p.c.name+' ('+p.c.value+' ×'+p.mult+')':p.c.name
  const action=history.concat(active).join(' + '),effect=[]
  if(p.damage)effect.push('-'+p.damage+(p.overdrive?' OVERDRIVE':' DMG'))
  if(p.block)effect.push(p.block+' BLK')
  if(p.barrier)effect.push(p.barrier+' BARRIER')
  if(p.gold)effect.push(p.gold+' GOLD')
  if(p.draw)effect.push(p.draw+' DRAW')
  if(p.firstSide&&p.dest!=='END')effect.push('SET '+p.dest)
  if(p.mine)effect.push('MINE -'+p.mine+' HP')
  if(p.heal)effect.push('REPAIR '+p.heal)
  if(!frozen){
    if(p.form.proc)effect.push(p.form.proc)
    if(p.c.exhaust)effect.push('EXHAUST')
    if(p.precision)effect.push('PRECISION')
    if(p.quote.cost!==p.c.cost)effect.push('COST '+p.quote.cost)
    const gain=p.refund+Number(p.c.trait==='+1 Energy')
    if(gain)effect.push(gain+' ENERGY')
    if(!p.firstSide&&p.dest!=='END')effect.push('NEXT '+p.dest)
    if(p.absorb)effect.push(p.absorb+' GUARDED')
  }
  return action+' = '+effect.join(' + ')+(p.ko?' (KO!)':p.phase?' (PHASE II)':'')
}
function describePlay(p){
  const d=[]
  if(p.damage)d.push(p.damage)
  if(p.block)d.push(p.block+' BLK')
  if(p.firstSide&&p.dest!=='END')d.push('SET '+p.dest)
  return d.length?p.name+' ('+d.join(', ')+')':p.name
}

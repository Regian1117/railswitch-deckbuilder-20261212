export function energyBudget(s){
  const op=s.turn===1,rl=op?chassis(s.railcar).openingEnergy||0:0,pn=s.hex?1:0
  const max=3+rl-pn,st=Math.min(2,Math.max(0,s.capacitor)),sg=Math.max(0,s.surge)
  return {
    maximum:max,stored:st,surge:sg,
    available:max+st+sg,relay:rl,penalty:pn,
  }
}
import {chassis} from '../signals/signals-registry.js'
export function bankEnergy(s){
  const cap=s.signals.some(x=>x.hook==='bank')?2:0,rm=Math.max(0,cap-s.capacitor)
  const bk=Math.min(s.energy,rm)
  s.capacitor+=bk;s.energy-=bk
  return {banked:bk,wasted:s.energy,carry:s.capacitor}
}
export function energyAlert(s,pl){
  if(!pl)return ''
  if(!s.energy)return 'Free card available'
  const can=s.signals.some(x=>x.hook==='bank')
  if(!can)return 'Energy remains'
  const st=Math.min(s.energy,Math.max(0,2-s.capacitor))
  return st?s.energy+' left · bank '+st:'Capacitor full'
}
export function availableEnergyPreview(s){
  return energyBudget(s).available
}

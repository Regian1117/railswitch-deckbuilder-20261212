export function chainPlan(s,ln,fm){
  const cb=alignment(s,ln,fm),ch=(s.chain||[]).concat(ln).slice(-3)
  const ord=ch.length===3&&ch.every((r,i)=>r===i),pr=ord&&cb.overdrive
  const ex=pr?Math.min(8,2+s.combo*2):0
  return {
    ...cb,chain:ch,ordered:ord,precision:pr,
    burst:cb.burst+ex,extra:ex,
    charge:pr?1:0,
  }
}
import {alignment,activate} from './three-track-overdrive-combo.js'
export function commitChain(s,p){
  activate(s,p);s.chain=p.chain
  if(p.overdrive){
    s.overload=true
    s.surge+=p.charge
  }
  if(p.precision)s.capacitor=Math.min(2,s.capacitor+1)
}
export function chainHint(s){
  if(s.boosted)return 'Overdrive spent'
  const last=s.chain.at(-1),prior=s.chain.at(-2)
  if(prior===0&&last===1)return 'Right completes precision chain'
  if(last===0)return 'Main then Right for precision'
  return 'Left → Main → Right'
}

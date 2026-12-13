export function tickStatuses(s){
  const ev=[]
  for(const [i,e] of s.foes.entries()){
    if(!e.hp)continue
    const amt=stacks(e,'Burn')
    if(!amt)continue
    const {ko,phase}=burnHit(e,amt)
    if(ko||phase)s.derails++
    ev.push({index:i,amount:amt,ko,phase})
  }
  const pb=stacks(s,'Burn')
  if(pb){s.hp=Math.max(0,s.hp-pb);ev.push({index:-1,amount:pb,ko:!s.hp})}
  return ev
}
import {changeStacks,stacks} from './status-stack-engine.js'
import {burnHit} from './apply-rail-damage.js'
export function decayCounters(s){
  const ch=[]
  for(const a of [s,...s.foes])for(const n of counters){
    if(!stacks(a,n))continue
    ch.push({...changeStacks(a,n,-1),actor:a.id??'player'})
  }
  if(s.retainBlock>0)s.retainBlock--
  return ch
}
const counters=['Burn','Weak','Vulnerable','Static','Lock']

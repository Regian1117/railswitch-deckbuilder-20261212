export function resolveEnemies(s,rules){
  const st=[]
  let pend=false
  for(const [idx,f] of s.foes.entries()){
    const a=rules.intent(f,0,rules.hazardIntent),id=f.id
    if(!f.hp||!s.hp){st.push({id,index:idx,negated:true,badge:'NEGATED',hit:a.hit,blocked:0,taken:0});continue}
    const dmg=incomingDamage(s,a.hit),res=resolveHits(s,dmg,a.count||1)
    injectJam(s,a.jam);if(a.sunder)changeStacks(s,'Static',a.sunder)
    f.guard=a.guard||0
    if(a.hex){s.hex=true;if(f.boss)changeStacks(s,'Static',2)}
    rules.enforceHazard(s,a)
    if(a.kind==='JAMS'||a.kind==='LOCKS')changeStacks(s,'Lock',2)
    if(a.kind==='MINES'&&f.boss)pend=true
    f.stun=false
    f.step++
    st.push({id,index:idx,...res,badge:a.label,negated:false})
  }
  if(pend)changeStacks(s,'Vulnerable',2)
  return st
}
import {incomingDamage} from '../rules/three-turn-intent-forecast.js'
import {applyAttack} from '../rules/block-and-guard-rules.js'
import {changeStacks} from '../rules/status-stack-engine.js'
import {injectJam} from '../enemies/encounter-wave-director.js'
function resolveHits(s,dmg,cnt){
  const hits=[]
  let rem=dmg
  while(cnt>0){
    const amt=Math.ceil(rem/cnt--)
    hits.push(applyAttack(s,amt))
    rem-=amt
  }
  const sum=k=>hits.reduce((t,h)=>t+h[k],0)
  return {...hits.at(-1),hits,hit:dmg,taken:sum('taken'),blocked:sum('blocked'),shielded:sum('shielded')}
}

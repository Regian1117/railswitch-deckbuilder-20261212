export function wave(s,kind,rnd){
  const {mile}=s,act=Math.ceil(mile/10),rl=n=>rnd(s,n)
  if(kind==='BOSS'){
    const p=enemyRegistry.bosses.filter(u=>u.act===act)
    return [spawn(p[rl(p.length)].id,mile)]
  }
  const el=kind==='ELITE',ids=el?elitePair(act,rl):patrol(act,mile,rl)
  return ids.map((id,sl)=>spawn(id,mile,el&&sl===0,rl(2)))
}
import {enemyRegistry,spawn} from './enemies-registry.js'
import {elitePair} from './elite-encounter-tables.js'
import {cardRegistry} from '../cards/cards-registry.js'
function patrol(act,mile,rl){
  const p=enemyRegistry.foes.filter(u=>u.act===act),ld=p[rl(p.length)]
  if(mile<=6)return [ld.id]
  const opt=p.filter(u=>compat(ld,u))
  return [ld.id,opt[rl(opt.length)].id]
}
function compat(a,b){
  if(a.id===b.id)return false
  return a.actions.every((x,st)=>!dis(x)||!dis(b.actions[st]))
}
function dis(a){
  return a.move==='jam'||a.move==='hex'
}
export function injectJam(s,jam){
  if(jam===undefined)return
  const c=cardRegistry.jams[jam]
  if(!c)throw new RangeError('Unknown rail jam')
  s.discard.push(c)
}

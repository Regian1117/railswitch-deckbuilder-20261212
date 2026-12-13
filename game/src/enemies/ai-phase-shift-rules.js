export function scriptFor(f){
  const u=enemyRegistry.all[f.id]
  if(!u)throw new RangeError('Unknown intent source')
  return u.boss?u.phases[f.phase-1].actions:u.actions
}
import {enemyRegistry} from './enemies-registry.js'
export function moveAt(f,off=0){
  const sc=scriptFor(f)
  return sc[(f.step+off)%sc.length]
}
export function attackPower(f){
  if(!f.boss||f.phase===1)return f.power
  const {phases}=enemyRegistry.all[f.id]
  return f.power+(phases[1].power-phases[0].power)
}
export function shiftPhase(f){
  if(!f.boss||f.phase!==1||f.hp>0)return false
  const u=enemyRegistry.all[f.id],max=Math.max(1,u.secondHull+Math.max(0,f.max-u.hull))
  Object.assign(f,{phase:2,max,hp:max,guard:u.phases[1].guard,step:0,stun:false})
  return true
}
export function afterBurn(f){
  if((f.status?.Burn||0)<f.hp)return f
  const cp={...f,hp:0}
  return shiftPhase(cp)?cp:null
}

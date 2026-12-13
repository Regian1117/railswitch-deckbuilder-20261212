export function scriptFor(foe){
  const unit=enemyRegistry.all[foe.id]
  if(!unit)throw new RangeError('Unknown intent source')
  return unit.boss?unit.phases[foe.phase-1].actions:unit.actions
}
import {enemyRegistry} from './enemies-registry.js'
export function moveAt(foe,offset=0){
  const script=scriptFor(foe)
  return script[(foe.step+offset)%script.length]
}
export function attackPower(foe){
  if(!foe.boss||foe.phase===1)return foe.power
  const {phases}=enemyRegistry.all[foe.id]
  return foe.power+(phases[1].power-phases[0].power)
}
export function shiftPhase(foe){
  if(!foe.boss||foe.phase!==1||foe.hp>0)return false
  const unit=enemyRegistry.all[foe.id],scaling=Math.max(0,foe.max-unit.hull)
  const max=Math.max(1,unit.secondHull+scaling)
  Object.assign(foe,{phase:2,max,hp:max,guard:unit.phases[1].guard,step:0,stun:false})
  return true
}
export function afterBurn(foe){
  if((foe.status?.Burn||0)<foe.hp)return foe
  const copy={...foe,hp:0}
  return shiftPhase(copy)?copy:null
}

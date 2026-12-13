export function upgradeTrack(c,mode=1){
  if(!c||c.rank||c.curse)return c
  if(![1,2].includes(mode))throw new RangeError('Invalid forge mode')
  const up=forge(c,mode),fx=[
    {retainBlock:mode===1?3:1,barrier:mode===2?2:0},
    {shatter:mode===1?3:1,fortified:mode===2?3:0},
    {scry:mode,shunt:mode===2},
  ]
  return {...up,forged:true,trackEffects:fx}
}
import {forge,trackForm} from '../cards/track-form-card-catalog.js'
export function upgradedForm(c,ln){
  const bs=trackForm(c,ln),pk=c.trackEffects?.[ln]
  if(!pk)return bs
  const fm={...bs}
  for(const [k,v] of Object.entries(pk)){
    if(typeof v==='number')fm[k]=(fm[k]||0)+v
    else if(v)fm[k]=v
  }
  if(ln===1&&c.type==='DMG')fm.proc||=c.rank===1?'Burn':'Vulnerable'
  if(ln===0&&c.type==='BLOCK')fm.proc||='Weak'
  if(ln===2&&c.rank===1)fm.discount=1
  return fm
}
export function upgradeCandidates(dk){
  return dk.flatMap((c,i)=>c.rank||c.curse?[]:[{index:i,card:c,lane:c.lane}])
}

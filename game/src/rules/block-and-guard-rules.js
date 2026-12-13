export function guardGain(fm,bn,ln){
  const sd=ln===0?4:0,ar=ln===0?fm.armor:0,pr=Math.max(0,fm.block-sd-ar)
  return {
    block:pr+sd+ar+bn.block,
    armor:ar,siding:sd,
    barrier:fm.barrier||0,
    buffer:fm.retainBlock||0,
  }
}
export function grantGuard(s,p){
  s.block+=p.block
  s.barrier+=p.barrier
  s.retainBlock=Math.max(s.retainBlock,p.buffer)
}
export function absorbAttack(s,hit){
  const dmg=Math.max(0,hit),blk=Math.min(s.block,dmg),rem=dmg-blk
  const sh=Math.min(s.barrier||0,rem),tk=rem-sh
  return {
    hit:dmg,blocked:blk,shielded:sh,taken:tk,
    block:s.block-blk,
    barrier:(s.barrier||0)-sh,
    hp:Math.max(0,s.hp-tk),
  }
}
export function applyAttack(s,hit){
  const res=absorbAttack(s,hit)
  s.block=res.block
  s.barrier=res.barrier
  s.hp=res.hp
  return res
}
export function retainGuard(s){
  const ret=Math.min(s.block,s.retainBlock)
  s.block=ret
  s.barrier=0
  return ret
}

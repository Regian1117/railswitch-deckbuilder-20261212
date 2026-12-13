export function armorStrike(e,fm,raw){
  const gd=Math.max(0,e.guard||0),ft=gd>0,fp=fm.trait==='Pierce',atk=Math.max(0,Math.floor(raw))
  if(!atk||!ft)return {guard:gd,shattered:0,pierced:0,damage:atk,bonus:0,broken:false}
  const bn=Math.max(0,fm.fortified||0),sh=Math.min(gd,fm.shatter||0),rem=gd-sh
  const brk=rem===0,bs=brk?sh:0,dmg=atk+bn+bs
  const pr=fp?rem:Math.min(rem,fm.pierce||0)
  return {
    guard:rem-pr,shattered:sh,pierced:pr,
    damage:dmg,bonus:bn,burst:bs,broken:brk,
  }
}
export function restoreArmor(hit,st){
  const af={...hit.after}
  if(!hit.phase)af.guard+=st.pierced
  return {
    ...hit,after:af,
    shattered:st.shattered,
    pierced:st.pierced,
    armorBurst:st.burst||0,
  }
}
export function armorBreakPreview(guard,shatter){
  return Math.max(0,(guard||0)-(shatter||0))===0
}
export function piercedFraction(guard,pierce){
  if(!guard)return 0
  return Math.min(1,(pierce||0)/guard)
}

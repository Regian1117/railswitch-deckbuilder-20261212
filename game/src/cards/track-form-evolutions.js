export function evolve(c,pr){
  const {track:tr,effect:ef}=pr,rk=c.rank||0,lf=tr===0,mn=tr===1
  const ar=lf?rk+(ef.armor||0):0,sk=mn?rk+(ef.strike||0):0,cn=tr===2?rk+(ef.coins||0):0
  const bs=c.type==='BLOCK'?c.value:0,dr=c.type==='DRAW'?c.value:0,t=c.trait
  return {
    ...c,...ef,lane:tr,armor:ar,strike:sk,coins:cn,
    block:bs+ar+(lf?4:0)+(t==='+3 Block'?3:t==='+4 Block'?4:0),
    draw:dr+(ef.draw||0)+(drawTr[t]||0),
    heal:t==='Repair 2'?2:0,
    proc:ef.proc||statTr[t],
  }
}
const drawTr={'Draw 1':1,'Draw 2':2}
const statTr={Weak:'Weak',Derailed:'Vulnerable'}
export function contextualize(fm,s,rt,cb,inc){
  const res={...fm}
  if(fm.reflect)res.strike+=Math.min(inc,fm.reflect)
  if(fm.surge&&cb.overdrive)res.strike+=fm.surge
  if(fm.velocity)res.strike+=fm.velocity*Math.min(4,s.combo)
  if(rt.firstSide&&rt.dest==='DEPOT')res.block+=fm.depot||0
  if(rt.firstSide&&rt.dest==='FORGE')res.coins+=fm.forge||0
  return res
}
export function profiles(c){
  return c.tracks.map((ef,tr)=>({
    id:c.id,track:tr,effect:ef,
    armor:Number(tr===0),strike:Number(tr===1),coins:Number(tr===2),
  }))
}

export function shuffleDeck(cards,seed,enc,cyc=0){
  const res=cards.slice(),nxt=stream(drawSalt(seed,enc,cyc))
  for(let end=res.length-1;end>0;end--){
    const idx=bounded(nxt,end+1),tmp=res[end]
    res[end]=res[idx];res[idx]=tmp
  }
  return res
}
import {drawSalt} from './seeded-run-draw-variance.js'
function stream(seed){
  let st=seed>>>0
  return function next(){
    st=(st+0x6d2b79f5)>>>0
    let v=st
    v=Math.imul(v^(v>>>15),v|1)
    v^=v+Math.imul(v^(v>>>7),v|61)
    return (v^(v>>>14))>>>0
  }
}
function bounded(nxt,size){
  const span=0x100000000,lim=span-(span%size)
  let smp=nxt()
  while(smp>=lim)smp=nxt()
  return smp%size
}
export function shufflePreviewCount(cards){
  return cards?.length||0
}

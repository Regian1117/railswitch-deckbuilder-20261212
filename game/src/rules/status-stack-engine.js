export function stacks(a,n){
  if(!Object.hasOwn(limits,n))throw new RangeError('Unknown status '+n)
  return clamp(a.status?.[n],limits[n])
}
const limits={Burn:99,Vulnerable:9,Static:3,Lock:3,Weak:9}
function clamp(v,cap){
  if(!Number.isFinite(v))return 0
  return Math.max(0,Math.min(cap,Math.trunc(v)))
}
export function changeStacks(a,n,d){
  const bf=stacks(a,n),af=clamp(bf+d,limits[n])
  a.status={...a.status}
  if(af)a.status[n]=af
  else delete a.status[n]
  return {name:n,before:bf,after:af,delta:af-bf}
}
export function procStatus(a,fm){
  if(a.hp<=0||!fm.proc)return null
  return changeStacks(a,fm.proc,fm.proc==='Burn'?3:2)
}
export function statusSummary(a){
  const lbs=[]
  for(const n of Object.keys(limits)){
    const c=stacks(a,n)
    if(c)lbs.push(n+' '+c)
  }
  return lbs.join(' · ')
}

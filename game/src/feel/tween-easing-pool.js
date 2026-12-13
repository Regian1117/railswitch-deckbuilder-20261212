export function cubic(v){
  const t=unit(v)
  return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2
}
export function unit(v){
  return Math.max(0,Math.min(1,v))
}
export function backOut(v,s=1.70158){
  const t=unit(v)-1
  return 1+(s+1)*t*t*t+s*t*t
}
export function spring(v,d=7,f=12){
  const t=unit(v)
  if(t===0||t===1)return t
  return 1-Math.cos(f*t)*Math.exp(-d*t)
}
export function pulse(t,p,off=0){
  return 0.5-0.5*Math.cos((t/p+off)*2*Math.PI)
}
export function progress(t,st,dur){
  return dur<=0?Number(t>=st):unit((t-st)/dur)
}
export function envelope(t,pk=0.2){
  if(pk<=0)return 1-cubic(t)
  if(pk>=1)return cubic(t)
  return t<=pk?cubic(t/pk):1-cubic((t-pk)/(1-pk))
}

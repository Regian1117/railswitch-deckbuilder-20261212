export function forecast(e,hz){
  return windows.map((when,off)=>{
    const a=intent(e,off,hz)
    return {...a,when,text:when+'  '+a.label}
  })
}
function foeMove(e,off=0){
  const sc=e.boss?e.phases[e.phase-1].actions:e.actions
  return sc[(e.step+off)%sc.length]
}
function foePower(e){
  if(!e.boss||e.phase===1)return e.power
  return e.power+(e.phases[1].power-e.phases[0].power)
}
function afterBurn(e){
  if((e.status?.Burn||0)<e.hp)return e
  if(!e.boss||e.phase!==1)return null
  const mx=Math.max(1,(e.secondHull||e.max)+Math.max(0,e.max-(e.baseHull||e.max)))
  return {...e,phase:2,max:mx,hp:mx,guard:e.phases[1].guard,step:0,stun:false}
}
export function intent(e,off=0,hz){
  if(!off&&e.stun)return {label:'STUN',hit:0}
  const a=foeMove(e,off),{move,amount=0}=a
  if(move==='guard')return {label:'GUARD '+amount,guard:amount,hit:0}
  if(move==='hex')return {label:'HEX',hex:true,hit:0}
  if(move==='jam')return {label:'JAM',jam:a.jam,hit:0}
  const cnt=counts[move]||1,raw=foePower(e)+amount
  const tot=(e.status?.Weak||0)>off?Math.floor(raw*.75):raw
  const each=Math.ceil(tot/cnt),hit=each*cnt
  const lb=cnt===1?(move==='mine'?'ZAP ':'ATK ')+hit:cnt+'×'+each
  return {hit,count:cnt,each,label:lb,sunder:a.sunder||0,...hz?.(e,off),...(a.sunder?{threat:'STATIC +'+a.sunder}:{})}
}
export function attacks(s){
  let tot=0
  for(const e of s.foes){if(!e.hp)continue;const a=afterBurn(e);if(a)tot+=incomingDamage(s,intent(a).hit)}
  return tot
}
export function incomingDamage(s,amt){return s.status?.Vulnerable?Math.floor(amt*1.5):amt}
export function incoming(s){return Math.max(0,attacks(s)-s.block-(s.barrier||0))}
export function nextLine(nx,th){return nx.text+'     ›     '+th.text}
const counts={double:2,triple:3},windows=['NOW','NEXT','THEN']

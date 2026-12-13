export function telegraph(f,off=0,hz){
  if(!off&&f.stun)return {label:'STUN',hit:0}
  const sc=f.boss?f.phases[f.phase-1].actions:f.actions
  const a=sc[(f.step+off)%sc.length],{move,amount=0}=a
  if(move==='guard')return {label:'GUARD '+amount,guard:amount,hit:0}
  if(move==='hex')return {label:'HEX',hex:true,hit:0}
  if(move==='jam')return {label:'JAM',jam:a.jam,hit:0}
  const cnt=counts[move]||1
  const bs=!f.boss||f.phase===1?f.power:f.power+(f.phases[1].power-f.phases[0].power)
  const raw=bs+amount,tot=(f.status?.Weak||0)>off?Math.floor(raw*0.75):raw
  const each=Math.ceil(tot/cnt),hit=each*cnt
  const lb=cnt===1?(move==='mine'?'ZAP ':'ATK ')+hit:cnt+'×'+each
  return {hit,count:cnt,each,label:lb,sunder:a.sunder||0,...hz?.(f,off),...(a.sunder?{threat:'STATIC +'+a.sunder}:{})}
}
const counts={double:2,triple:3}
export function pattern(acts){
  return acts.map(a=>{
    if(a.lane!==undefined)return a.move+' '+['L','M','R'][a.lane]
    if(a.move==='guard')return 'guard '+a.amount
    if(a.move==='jam')return 'jam '+(a.jam+1)
    return a.amount?a.move+' +'+a.amount:a.move
  }).join(' → ')
}
export function isDisruptiveAction(a){
  return a?.move==='jam'||a?.move==='hex'
}
export function intentGlyphKind(a){
  return a?.move==='mine'?'BOLT':'SWORD'
}

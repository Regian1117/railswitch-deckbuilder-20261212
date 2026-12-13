export function evaluate(s,ev){
  const res={block:0,damage:0,heal:0,gold:0,resistance:0}
  for(const sg of s.signals){
    const st=sg.trigger==='station'
    if(st!==Boolean(ev.station))continue
    if(!st&&ev.lane!==sg.lane)continue
    if(!cond[sg.trigger](s,ev))continue
    res[sg.stat]+=sg.power
  }
  return res
}
const cond={
  station:()=>true,play:()=>true,
  drive:(_,e)=>e.overdrive,lock:(_,e)=>e.firstSide,
  first:(s,e)=>!(s.tracks&(1<<e.lane)),
  low:s=>s.hp*2<=s.max,chain:s=>s.combo>=2,
}
const caps={station:'Stop',play:'',drive:'OD',lock:'Lock',first:'First',low:'≤½ HP',chain:'Chain 2+'}
const ext={
  discarded:'Sell Left discards',paired:'Discard 2 Right for surge',exhaust:'Exhaust draws 1',
  retain:'Keep forged Left',discount:'First paid Main −1',bank:'Bank 2 energy',
}
export function describe(sg){
  const {lane,trigger,stat,power,hook}=sg
  const rl=trigger==='station'?'':rails[lane]
  const px=[rl,caps[trigger]].filter(Boolean).join(' ')
  const bs=px+' +'+power+' '+stat
  return hook?bs+' · '+ext[hook]:bs
}
const rails=['Left','Main','Right']

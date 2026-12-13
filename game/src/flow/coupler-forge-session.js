export function openForge(s,{rares,signals,shuffle}){
  s.mode=1;s.workshop=false
  const r=[0,1,2].map(ln=>shuffle(s,rares.filter(c=>c.lane===ln))[0])
  s.offers=[r[0],upgradeTrack(r[1]),{...r[2],exhaust:true,exhaustDraw:1}]
  const av=signals.filter(sg=>!s.signals.some(x=>x.id===sg.id))
  s.forgeSignal=shuffle(s,av)[0]
}
import {upgradeTrack} from '../rules/track-upgrade-rules.js'
export function forgeChoice(s,idx){
  if(idx===-2){
    if(!s.forgeSignal){s.msg='No unclaimed Signals';return}
    s.signals.push(s.forgeSignal)
    s.forgeSignal=null
    return
  }
  if(!s.workshop){
    const c=s.offers[idx]
    if(!c)s.msg='Choose a rare card'
    else s.deck.push(c)
    return
  }
  const c=s.deck[idx]
  if(!c||c.rank||c.curse){s.msg='Choose an unmodified card';return}
  if(s.gold<30){s.msg='Forging costs 30 gold';return}
  s.deck[idx]=upgradeTrack(c,s.mode)
  s.gold-=30
}

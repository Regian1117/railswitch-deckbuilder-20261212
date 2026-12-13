export function openForge(s,{rares,signals,shuffle}){
  s.mode=1
  s.workshop=false
  const rare=[0,1,2].map(lane=>shuffle(s,rares.filter(c=>c.lane===lane))[0])
  s.offers=[rare[0],upgradeTrack(rare[1]),{...rare[2],exhaust:true,exhaustDraw:1}]
  const available=signals.filter(sig=>!s.signals.some(item=>item.id===sig.id))
  s.forgeSignal=shuffle(s,available)[0]
}
import {upgradeTrack} from '../rules/track-upgrade-rules.js'
export function forgeChoice(s,index){
  if(index===-2){
    if(!s.forgeSignal){s.msg='No unclaimed Signals';return}
    s.signals.push(s.forgeSignal)
    s.forgeSignal=null
    return
  }
  if(!s.workshop){
    const card=s.offers[index]
    if(!card)s.msg='Choose a rare card'
    else s.deck.push(card)
    return
  }
  const card=s.deck[index]
  if(!card||card.rank||card.curse){s.msg='Choose an unmodified card';return}
  if(s.gold<30){s.msg='Forging costs 30 gold';return}
  s.deck[index]=upgradeTrack(card,s.mode)
  s.gold-=30
}

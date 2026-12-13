export function openDepot(s,{cards,shuffle}){
  const bf=s.hp
  s.hp=Math.min(s.max,s.hp+12)
  s.repaired=s.hp-bf
  s.offers=[0,1,2].map(ln=>{
    const [ch]=shuffle(s,cards.filter(c=>c.lane===ln))
    return ln===1?upgradeTrack(ch):ch
  })
}
import {upgradeTrack} from '../rules/track-upgrade-rules.js'
export function depotChoice(s,idx){
  if(!s.workshop){
    const dr=s.offers[idx]
    if(!dr){s.msg='Choose a card or skip';return}
    s.deck.push(dr)
    return
  }
  const c=s.deck[idx]
  if(!c){s.msg='Select a card to remove';return}
  if(s.deck.length<=5){s.msg='Keep at least five cards';return}
  const pr=c.curse?0:15
  if(s.gold<pr){s.msg='Pruning costs 15 gold';return}
  s.gold-=pr;s.deck.splice(idx,1)
  s.cursor=0;s.book=0
  s.pruned=(s.pruned||0)+1
  if(c.curse)s.cleansed=(s.cleansed||0)+1
}

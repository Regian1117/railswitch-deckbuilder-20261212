export function openShrine(s,{signals,shuffle}){
  const av=signals.filter(x=>!s.signals.some(y=>y.id===x.id))
  const rr=av.filter(x=>x.power>=2),pl=rr.length?rr:av
  s.offers=shuffle(s,pl).slice(0,3).map((sg,i)=>({...sg,price:prices[i]}))
}
import {upgradeTrack,upgradeCandidates} from '../rules/track-upgrade-rules.js'
const prices=['8 HP','45 gold','14 HP · forge two tracks']
export function shrineChoice(s,idx){
  const off=s.offers[idx]
  if(!off){s.msg='No pact available';return}
  const hp=[8,0,14][idx],gd=idx===1?45:0
  if(s.hp<=hp||s.gold<gd){s.msg='Cannot afford this pact';return}
  const ups=[]
  if(idx===2){
    for(const opt of upgradeCandidates(s.deck)){
      if(ups.some(x=>x.lane===opt.lane))continue
      ups.push(opt)
      if(ups.length===2)break
    }
    if(ups.length!==2){s.msg='Requires base cards on two tracks';return}
  }
  s.hp-=hp;s.gold-=gd;s.signals.push(off)
  for(const {card,index} of ups)s.deck[index]=upgradeTrack(card)
}
export function shrinePrices(){
  return prices.slice()
}

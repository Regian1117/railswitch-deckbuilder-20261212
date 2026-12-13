export function pose(s,name,enemy){
  if(!['hero','depot','victory','map'].includes(name))return
  Object.assign(s,{mile:15,hp:58,gold:240,bosses:1,switches:7,derails:11,
    history:Array.from({length:14},(_,i)=>i>=9?[0,2,0,2,0][i-9]:[0,1,2,1][i%4]),signals:[14,12,24,3,11].map(i=>signals[i])})
  if(name==='victory'){
    Object.assign(s,{
      mile:60,
      bosses:5,
      switches:19,
      overdrives:24,
      derails:41,
      kind:'BOSS',
      locked:null,
      deck:[6,7,8,9,10,11,18,25,32,42,46,53,60,79,89,99,109,1].map((id,i)=>i%3===2&&id!==1?cards[id]:forge(cards[id])),
      signals:s.signals.slice(0,4),hand:[forge(cards[1])],foes:[Object.assign(enemy(59,60),{phase:2,hp:9})]})
    play(s,0,1,0)
    return
  }
  const a=Object.assign(enemy(0,15),{hp:46,max:60,guard:8,power:14})
  const b=Object.assign(enemy(1,15),{hp:46,max:46,power:10})
  const {hand,draw,pile}=heroPiles(s.deck)
  Object.assign(s,{foes:[a,b],hand,draw,
    discard:pile,turn:2,block:0,hp:61,energy:3,target:1,gold:238})
  play(s,0,2,1)
  play(s,3,0,1)
  const frame=structuredClone(s)
  const strike=play(s,1,1,1)
  if(name==='depot'){
    for(const id of [3,1,0]){
      const index=s.hand.findIndex(c=>c.id===id)
      play(s,index,1,0)
    }
    advance(s,s.locked)
    s.offers=[cards[6],forge(cards[7]),{...cards[8],exhaust:true,exhaustDraw:1}]
  }else if(name==='map')s.overlay='map'
  else return {frame,strike}
}
import {catalog,forge,advance} from './depth/RunVariance.js'
import {play} from './flow/CommitTurn.js'
const {cards,signals}=catalog()

function heroPiles(deck){
  const pile=deck.slice()
  function take(id){
    const i=pile.findIndex(c=>c.id===id)
    if(i<0)throw new Error('Missing shot card '+id)
    return pile.splice(i,1)[0]
  }
  const hand=[0,0,1,2,2].map(take)
  const draw=[5,4,0,2,5,1,4,3].map(take)
  return {hand,draw,pile}
}

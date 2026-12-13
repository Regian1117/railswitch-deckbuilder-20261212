export function stop(s,v){
  box(0,40,1024,600,grad(40,600,'#221823','#643833','#251924','#462c28'),'',0)
  for(let i=0;i<11;i++){
    const x=99*i
    box(x,41,94,480,'#1b151e66','#110f1b',3)
    for(let j=0;j<5;j++)disk(x+12,75+j*102,4,'#bd7545')
  }
  for(const x of [78,946]){
    glow(x,138,192,'#ff8b2e88')
    poly([x,40,x,126],'',ink,6)
    lamp(x,138,2.1)
  }
  label(({DEPOT:'NIGHT DEPOT',SHRINE:'SIGNAL SHRINE',FORGE:'COUPLER FORGE',EVENT:'THE LOST SIDING'})[s.kind],512,104,38,gold,660,'center',5)
  label(({DEPOT:s.workshop?'Remove a curse free or prune a card for 15 gold':'Repaired 12 HP   /   Choose one card to keep',SHRINE:'Choose a permanent signal',FORGE:s.workshop?'Select a base card to forge for 30 gold':'Choose one rare card to keep',EVENT:'A stranded crew offers a trade'})[s.kind],512,151,18)
  if(!v.pose&&s.kind==='DEPOT'){
    button(721,89,175,35,s.workshop?'DRAFT [W]':'PRUNE [W]','workshop')
  }
  if(s.kind==='FORGE'){
    button(721,89,175,35,s.workshop?'DRAFT [W]':'UPGRADE [W]','workshop')
    const signal=s.signals.find(a=>a.id===14)||s.signals[0]
    if(signal){
      box(130,88,186,37,ink,gold,7)
      relic(151,106,0,13)
      label(signal.name,239,107,14,gold,138)
    }
  }
  for(let j=0;j<5;j++)box(0,468+j*35,1024,34,'#492e28','#281821',0)
  if(s.workshop){
    if(s.kind==='FORGE')for(let i=1;i<=2;i++)button(156+(i-1)*367,180,345,36,i===1?'I   /   +5 VALUE':'II   /   +2 VALUE, −1 COST','mode',i,gold,(s.mode||1)===i)
    grid(s,238,'pick')
  }else s.offers.forEach((c,i)=>{
    const x=211+301*i
    if(s.kind==='DEPOT'||s.kind==='FORGE'){
      glow(x,367,193,i===1?'#ffbd4377':'#ffd47b26')
      label(['LEFT SIDING','+FORGED','RIGHT SWITCH'][i],x,199,19,colors[i],296)
      card(c,x,355,1.55,0,c.value,i===1,['LEFT  +4 BLK','MAINLINE','RIGHT  +1 DRAW'][i])
      const details=i===1?catalog().cards[c.id].value+' → '+c.value+' '+c.type+(c.ignite?'  ·  OVERDRIVE':''):
        c.value+' '+c.type+(c.trait?'  ·  '+c.trait:'')
      label(details,x,519,18,i===1?gold:white,288)
    }else{
      box(x-137,238,274,205,ink,colors[i],14)
      if(c.price)label(c.price,x,410,15,gold,250)
      label(s.kind==='EVENT'?['REST','SALVAGE','TRIM'][i]:c.name,x,304,24,colors[i],250)
      label(s.kind==='EVENT'?['Heal 18 HP','65 gold + jam (−1 HP drawn)','Lose one random card'][i]:effect(c),x,375,16,white,250)
    }
    zone(x-135,220,270,275,'pick',i)
  })
  box(75,550,874,62,ink,'#c48554',8)
  if(!v.pose&&s.kind==='FORGE'&&s.forgeSignal&&!s.workshop)button(94,562,570,38,'CLAIM '+s.forgeSignal.name+' [Q]   /   '+effect(s.forgeSignal),'claim',0,gold)
  else label(s.msg||'YOUR DECK: '+s.deck.length+'     /     '+['LEFT','MAIN','RIGHT'].map((a,i)=>a+' '+s.deck.filter(c=>c.lane===i).length).join('   ·   '),376,581,17,white,580)
  button(698,561,231,40,'SKIP (+15 GOLD)','pick',-1,gold,true)
}
import {g,box,label,grad,poly,glow,button,zone,disk,white,gold,ink,muted,colors,relic} from './Ink.js'
import {card} from './Cards.js'
import {lamp,viaduct} from './Machines.js'
import {yard} from './Yard.js'
import {station} from '../depth/RunVariance.js'
import {catalog} from '../depth/RunVariance.js'
import {effect} from '../signals/signal-relic-synergies.js'
function grid(s,y,action='',dense=false){
  const page=s.book||0,h=dense?27:37
  s.deck.slice(page*18,page*18+18).forEach((c,i)=>{
    const a=i%3,b=Math.floor(i/3),x=135+a*254,t=y+b*h
    const focus=action&&i===(s.cursor||0)
    box(x,t,244,h-4,focus?'#403539':'#142236',focus?white:colors[c.lane],4,focus?3:1)
    label(c.cost+'   '+c.name,x+9,t+h/2-1,14,colors[c.lane],133,'left')
    label(c.value+' '+c.type,x+234,t+h/2-1,13,white,90,'right')
    if(action)zone(x,t,244,h-4,action,i+page*18)
  })
  if(s.deck.length>18)button(902,y,90,32,'NEXT ›','book')
}
export function codex(s){
  box(0,40,1024,600,grad(40,600,'#223955','#091223'),'',0)
  label('SIGNAL CODEX   /   DECK '+s.deck.length,130,82,27,gold,610,'left')
  button(732,63,159,37,'RETURN [C]','codex')
  button(526,63,190,37,'FULL CATALOG','section','cards',gold)
  if(s.section)return libraryPage(s)
  const lines=[
    '1–5 or click selects   ·   Tab targets   ·   ← ↓ → plays   ·   Click a foe for the card’s printed track',
    'Left adds 4 Block. First Right draws 1. Main hits ×1 to ×4 as you chain strikes. Mines cost 4 HP.',
    'First side card locks your next station. Z or U reverses the last play and its lock. E ends your turn.',
    'Use all 3 tracks or an Overdrive card once per turn for +14 damage and +1 energy. R rotates railcars.'
  ]
  lines.forEach((l,i)=>label(l,512,125+i*25,16,white,914))
  grid(s,226)
  label(catalog().railcars[s.railcar]+'   /   '+catalog().chassis[s.railcar].passive+'   /   SEED #'+s.seed,512,468,16,gold)
  label('SIGNALS   ·   '+s.signals.length,512,504,18,colors[2])
  if(!s.signals.length)label('Defeat elites or visit a shrine for passive bonuses.',512,551,16,muted)
  s.signals.slice((s.sigPage||0)*9,(s.sigPage||0)*9+9).forEach((c,i)=>label(c.name+'   /   '+effect(c),184+i%3*325,537+Math.floor(i/3)*28,14,colors[c.lane],306))
  if(s.signals.length>9)button(810,482,142,30,'NEXT SIGNALS','signals')
}
export function route(s){
  yard()
  box(0,310,1024,330,grad(310,330,'#1e3447','#0a1122'),'',0)
  label('MILE '+s.mile+' CLEAR',512,199,44,gold,780,'center',7)
  label(s.locked===null?'CHOOSE YOUR NEXT STATION':'JUNCTION LOCKED   /   ONLY ONE TRACK REMAINS',512,262,21,white,830,'center',5)
  for(let i=0;i<3;i++){
    const x=205+307*i,cut=s.locked!==null&&s.locked!==i
    box(x-139,354,278,172,ink,cut?'#354355':colors[i],11)
    label(['LEFT','MAIN','RIGHT'][i],x,386,15,muted)
    label(station(s,s.mile+1,i),x,431,28,cut?'#627084':colors[i])
    if(cut)label('CUT',x,487,17,muted)
    else button(x-100,465,200,40,'TRAVEL ['+(i+1)+']','go',i,colors[i],true)
  }
  label('DEPOT heals and drafts   ·   FORGE improves a card   ·   SHRINE grants a signal   ·   ELITE guards a signal',512,580,16,white,960)
}
export function ledger(s,v){
  const win=s.screen==='victory',{score,rank}=s.ledger
  yard(true)
  glow(512,125,215,'#ffbc49cf')
  if(win&&!v.pose)v.feel.dawnSparks(g,v.time,s.seed)
  viaduct(512,224,1.1,2,true)
  for(let i=0;i<28;i++){
    const x=202+i*137%630,y=55+i*i*17%150
    poly([x,y,x+19,y-14,x+5,y+13],i%2?gold:'#485471')
  }
  box(107,189,810,412,'#0b101cf7',gold,15,3)
  disk(187,253,45,'#472f24',gold,4);label(rank,187,255,62,gold)
  label((win?'ALL 6 ACTS CLEARED · RUN WON':'RUN LOST')+' · '+rank+'-RANK',561,227,29,gold,625)
  for(let i=0;i<6;i++){
    const x=396+i*66,col=i<s.bosses?gold:'#52607a'
    disk(x,273,21,'#3c2a26',col,2)
    poly([x-13,282,x-15,263,x-6,270,x,259,x+6,270,x+15,263,x+13,282],col,ink,2)
    if(i<s.bosses)poly([x-8,275,x-2,280,x+10,268],'',ink,4)
  }
  ;['SCORE','BOSSES','OVERDRIVES','SWITCHES','SEED'].forEach((l,i)=>{
    const x=222+146*i
    label(l,x,315,13,muted)
    label([score.toLocaleString('en-US'),s.bosses+'/6',s.overdrives,s.switches,'#'+s.seed][i],x,343,23,white)
  })
  label('FINAL DECK  /  '+s.deck.length,512,378,15,gold)
  grid(s,396,'',true)
  button(264,561,236,43,'SAME SEED [S]','same',0,gold)
  button(524,561,236,43,'NEW RUN [R]','restart',0,gold,true)
}

import {pattern} from '../enemies/enemy-intent-glyphs.js'

function libraryPage(s){
  const sections=['cards','foes','bosses','signals','chassis']
  const tabs=['CARDS','FOES','BOSSES','SIGNALS','RAILCARS']
  sections.forEach((key,i)=>{
    button(76+i*146,118,138,34,tabs[i],'section',key,white,key===s.section)
  })
  button(806,118,140,34,'MY DECK','section','',gold)
  const list=catalog()[s.section]
  const pages=Math.ceil(list.length/9)
  const page=s.sheet||0
  list.slice(page*9,page*9+9).forEach((item,i)=>{
    const y=182+i*43
    const color=colors[item.lane]||gold
    label(item.name,84,y,17,color,203,'left')
    label(summary(s.section,item),302,y,15,white,642,'left')
  })
  label((page+1)+' / '+pages+'     ·     '+list.length+' ENTRIES',512,587,17,white)
  if(pages>1){
    button(81,566,171,40,'PREVIOUS','sheet',(page+pages-1)%pages)
    button(771,566,171,40,'NEXT','sheet',(page+1)%pages)
  }
}

function summary(section,item){
  if(section==='signals')return effect(item)
  if(section==='chassis')
    return item.hp+' HP · '+item.passive+' · '+item.signatures.map(c=>c.name).join(' / ')
  if(section==='bosses')
    return 'Act '+item.act+'   I  '+pattern(item.phases[0].actions)+'   II  '+pattern(item.phases[1].actions)
  if(section==='foes')return 'Act '+item.act+'   ·   '+pattern(item.actions)
  const rails=item.tracks.map((effect,i)=>{
    const [key,value]=Object.entries(effect)[0]
    return 'LMR'[i]+' '+(key==='proc'?value:key+' '+value)
  })
  const base=item.cost+' E · '+item.value+' '+item.type
  const trait=item.curse?'Jam −1 HP on draw':item.trait
  const bonuses=[
    item.retainUntilPlayed?'Keep until played':item.retain?'Retain':'',
    item.pierce?'Pierce '+item.pierce:'',
    item.fortified?'vs guard +'+item.fortified:'',
    item.exhaustDraw?'Exhaust draws '+item.exhaustDraw:'',
  ]
  return [base,trait,...bonuses,...rails].filter(Boolean).join('   ·   ')
}

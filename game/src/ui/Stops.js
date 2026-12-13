const L=label,B=box,D=disk,P=poly,G=glow,Z=zone,Btn=button
export function stop(s,v){
  B(0,0,1024,640,grad(0,640,'#221823','#643833','#251924','#462c28'),'',0)
  for(let i=0;i<11;i++){B(99*i,0,94,520,'#1b151e66','#110f1b',3);for(let j=0;j<5;j++)D(99*i+12,48+j*102,4,'#bd7545')}
  for(const x of [70,954]){G(x,126,184,'#ff8b2e88');P([x,0,x,114],'',ink,6);lamp(x,126,2.0)}
  L(({DEPOT:'NIGHT DEPOT',SHRINE:'SIGNAL SHRINE',FORGE:'COUPLER FORGE',EVENT:'THE LOST SIDING'})[s.kind],520,48,40,gold,420,'center',6)
  L(({DEPOT:s.workshop?'Remove a curse free or prune a card for 15 gold':'Repaired 12 HP  ·  Choose one card to keep',SHRINE:'Choose a permanent signal',FORGE:s.workshop?'Select a base card to forge for 30 gold':'Choose one rare card to keep',EVENT:'A stranded crew offers a trade'})[s.kind],520,92,17,white,560)
  B(748,22,240,28,'#0d1524f5',gold,6,1.5);L('GOLD '+s.gold+'  ·  MILE '+s.mile,868,36,14,gold,220)
  if(!v.pose&&s.kind==='DEPOT')Btn(748,56,240,38,s.workshop?'DRAFT [W]':'PRUNE [W]','workshop')
  if(s.kind==='FORGE'){
    Btn(748,56,240,38,s.workshop?'DRAFT [W]':'UPGRADE [W]','workshop')
    const sig=s.signals.find(a=>a.id===14)||s.signals[0]
    if(sig){B(36,22,282,76,'#0d1524f5',gold,10,2.5);relic(74,60,0,22);L(sig.name,106,46,17,gold,202,'left',2);L(effect(sig).toUpperCase(),106,72,13,white,202,'left')}
  }
  for(let j=0;j<5;j++)B(0,468+j*35,1024,34,'#492e28','#281821',0)
  if(s.workshop){
    if(s.kind==='FORGE')for(let i=1;i<=2;i++)Btn(156+(i-1)*367,140,345,36,i===1?'I   /   +5 VALUE':'II   /   +2 VALUE, −1 COST','mode',i,gold,(s.mode||1)===i)
    grid(s,206,'pick')
  }else s.offers.forEach((c,i)=>{
    const x=211+301*i
    if(s.kind==='DEPOT'||s.kind==='FORGE'){
      G(x,338,198,i===1?'#ffbd4377':'#ffd47b26');L(['LEFT SIDING','+FORGED','RIGHT SWITCH'][i],x,162,20,colors[i],296)
      card(c,x,328,1.60,0,c.value,i===1,['LEFT  +4 BLK','MAINLINE','RIGHT  +1 DRAW'][i])
      L(i===1?catalog().cards[c.id].value+' → '+c.value+' '+c.type+(c.ignite?' · OVERDRIVE':''):c.value+' '+c.type+(c.trait?' · '+c.trait:''),x,496,19,i===1?gold:white,288,'center',3)
    }else{
      B(x-137,208,274,210,ink,colors[i],14);if(c.price)L(c.price,x,384,15,gold,250)
      L(s.kind==='EVENT'?['REST','SALVAGE','TRIM'][i]:c.name,x,274,24,colors[i],250)
      L(s.kind==='EVENT'?['Heal 18 HP','65 gold + jam (−1 HP drawn)','Lose one random card'][i]:effect(c),x,345,16,white,250)
    }
    Z(x-135,190,270,290,'pick',i)
  })
  B(36,542,952,74,'#0b1220f5','#c48554',10,2)
  if(!v.pose&&s.kind==='FORGE'&&s.forgeSignal&&!s.workshop)Btn(56,558,648,42,'CLAIM '+s.forgeSignal.name+' [Q]   /   '+effect(s.forgeSignal),'claim',0,gold)
  else if(s.msg)L(s.msg,376,579,18,gold,620)
  else{
    const n=[0,1,2].map(l=>s.deck.filter(c=>c.lane===l).length)
    B(52,553,452,52,'#122034',colors[2],8,2);L('DECK SPLIT:',146,579,20,white,160)
    L('L'+n[0],268,579,24,colors[0],70);L('·',310,579,22,muted,20);L('M'+n[1],352,579,24,gold,70);L('·',394,579,22,muted,20);L('R'+n[2],436,579,24,colors[2],70)
    L(s.deck.length+' CARDS TOTAL',612,579,16,muted,190)
  }
  Btn(736,556,234,46,'SKIP (+15 GOLD)','pick',-1,gold,true)
}
import {g,box,label,grad,poly,glow,button,zone,disk,white,gold,ink,muted,colors,relic} from './Ink.js'
import {card} from './Cards.js'
import {lamp,viaduct} from './Machines.js'
import {yard} from './Yard.js'
import {station,catalog} from '../depth/RunVariance.js'
import {effect} from '../signals/signal-relic-synergies.js'
import {pattern} from '../enemies/enemy-intent-glyphs.js'
function grid(s,y,action='',dense=false){
  const page=s.book||0,h=dense?27:37
  s.deck.slice(page*18,page*18+18).forEach((c,i)=>{
    const x=135+(i%3)*254,t=y+Math.floor(i/3)*h,focus=action&&i===(s.cursor||0)
    B(x,t,244,h-4,focus?'#403539':'#142236',focus?white:colors[c.lane],4,focus?3:1)
    L(c.cost+'   '+c.name,x+9,t+h/2-1,14,colors[c.lane],133,'left');L(c.value+' '+c.type,x+234,t+h/2-1,13,white,90,'right')
    if(action)Z(x,t,244,h-4,action,i+page*18)
  })
  if(s.deck.length>18)Btn(902,y,90,32,'NEXT ›','book')
}
export function codex(s){
  B(0,0,1024,640,grad(0,640,'#223955','#091223'),'',0);L('SIGNAL CODEX   /   DECK '+s.deck.length,130,52,27,gold,610,'left')
  Btn(732,33,159,37,'RETURN [C]','codex');Btn(526,33,190,37,'FULL CATALOG','section','cards',gold)
  if(s.section)return libraryPage(s)
  ['1–5 or click selects · Tab targets · ← ↓ → plays · Click a foe for the card’s printed track',
   'Left adds 4 Block. First Right draws 1. Main hits ×1 to ×4 as you chain strikes. Mines cost 4 HP.',
   'First side card sets your next station. Z or U reverses the last play. E ends your turn.',
   'Use all 3 tracks or an Overdrive card once per turn for +14 side burst and +1 energy. R rotates railcars.'
  ].forEach((l,i)=>L(l,512,102+i*25,16,white,914));grid(s,206)
  L(catalog().railcars[s.railcar]+'   /   '+catalog().chassis[s.railcar].passive+'   /   SEED #'+s.seed,512,452,16,gold)
  L('SIGNALS   ·   '+s.signals.length,512,492,18,colors[2])
  if(!s.signals.length)L('Defeat elites or visit a shrine for passive bonuses.',512,542,16,muted)
  s.signals.slice((s.sigPage||0)*9,(s.sigPage||0)*9+9).forEach((c,i)=>L(c.name+'   /   '+effect(c),184+i%3*325,528+Math.floor(i/3)*28,14,colors[c.lane],306))
  if(s.signals.length>9)Btn(810,470,142,30,'NEXT SIGNALS','signals')
}
export function route(s){
  yard();B(0,290,1024,350,grad(290,350,'#1e3447','#0a1122'),'',0);L('MILE '+s.mile+' CLEAR',512,164,44,gold,780,'center',7)
  L(s.locked===null?'CHOOSE YOUR NEXT STATION':'JUNCTION SET   /   ONLY ONE TRACK REMAINS',512,226,21,white,830,'center',5)
  for(let i=0;i<3;i++){
    const x=205+307*i,cut=s.locked!==null&&s.locked!==i
    B(x-139,330,278,172,ink,cut?'#354355':colors[i],11);L(['LEFT','MAIN','RIGHT'][i],x,362,15,muted);L(station(s,s.mile+1,i),x,407,28,cut?'#627084':colors[i])
    if(cut)L('CUT',x,463,17,muted);else Btn(x-100,441,200,40,'TRAVEL ['+(i+1)+']','go',i,colors[i],true)
  }
  L('DEPOT heals and drafts   ·   FORGE improves a card   ·   SHRINE grants a signal   ·   ELITE guards a signal',512,566,16,white,960)
}
export function ledger(s,v){
  const win=s.screen==='victory',{score,rank}=s.ledger
  yard(true);G(512,108,220,'#ffbc49cf');if(win&&!v.pose)v.feel.dawnSparks(g,v.time,s.seed);viaduct(512,198,1.06,2,true)
  for(let i=0;i<24;i++){const x=180+i*137%660,y=36+i*i*17%140;P([x,y,x+19,y-14,x+5,y+13],i%2?gold:'#485471')}
  B(64,196,896,426,'#0b101cf5',gold,14,3);D(142,258,42,'#472f24',gold,4);L(rank,142,260,56,gold)
  L((win?'ALL 6 ACTS CLEARED':'RUN LOST')+' · '+rank+'-RANK VICTORY',540,232,30,gold,680);P([280,276,800,276],'',gold,3)
  for(let i=0;i<6;i++){
    const x=280+i*104,col=i<s.bosses?gold:'#52607a'
    D(x,276,20,'#3c2a26',col,2.5);P([x-11,284,x-13,267,x-5,273,x,263,x+5,273,x+13,267,x+11,284],col,ink,2);L(['I','II','III','IV','V','VI'][i],x,299,11,col,28)
  }
  ;['SCORE','BOSSES','OVERDRIVES','SWITCHES','SEED'].forEach((l,i)=>{
    const x=82+174*i;B(x,316,164,52,'#131d2f','#465872',7,1.5)
    L(l,x+82,330,12,muted,150);L([score.toLocaleString('en-US'),s.bosses+'/6',s.overdrives,s.switches,'#'+s.seed][i],x+82,352,22,i===0?gold:white,150)
  })
  L('KEYSTONE BUILD  ·  '+s.deck.length+' CARDS',512,384,14,gold)
  const keystones=[0,1,2].flatMap(l=>s.deck.filter(c=>c.lane===l).sort((a,b)=>(b.rank||0)*50+b.value-((a.rank||0)*50+a.value)).slice(0,2))
  keystones.forEach((c,i)=>{
    const x=82+(i%3)*292,y=400+Math.floor(i/3)*74,col=colors[c.lane]
    B(x,y,276,64,'#121d30',col,8,2.5);D(x+26,y+32,15,ink,col,2);L(c.cost,x+26,y+33,17,white,24)
    L(c.name,x+50,y+23,17,col,154,'left');L(['LEFT SIDING','MAINLINE','RIGHT SWITCH'][c.lane]+(c.trait?' · '+c.trait:''),x+50,y+45,12,muted,158,'left')
    L(c.value+' '+c.type,x+264,y+32,19,white,74,'right')
  })
  Btn(252,560,246,44,'SAME SEED [S]','same',0,gold);Btn(526,560,246,44,'NEW RUN [R]','restart',0,gold,true)
}
function libraryPage(s){
  const sections=['cards','foes','bosses','signals','chassis'],tabs=['CARDS','FOES','BOSSES','SIGNALS','RAILCARS']
  sections.forEach((key,i)=>Btn(76+i*146,118,138,34,tabs[i],'section',key,white,key===s.section));Btn(806,118,140,34,'MY DECK','section','',gold)
  const list=catalog()[s.section],pages=Math.ceil(list.length/9),page=s.sheet||0
  list.slice(page*9,page*9+9).forEach((item,i)=>{const y=182+i*43;L(item.name,84,y,17,colors[item.lane]||gold,203,'left');L(summary(s.section,item),302,y,15,white,642,'left')})
  L((page+1)+' / '+pages+'     ·     '+list.length+' ENTRIES',512,587,17,white)
  if(pages>1){Btn(81,566,171,40,'PREVIOUS','sheet',(page+pages-1)%pages);Btn(771,566,171,40,'NEXT','sheet',(page+1)%pages)}
}
function summary(section,item){
  if(section==='signals')return effect(item)
  if(section==='chassis')return item.hp+' HP · '+item.passive+' · '+item.signatures.map(c=>c.name).join(' / ')
  if(section==='bosses')return 'Act '+item.act+'   I  '+pattern(item.phases[0].actions)+'   II  '+pattern(item.phases[1].actions)
  if(section==='foes')return 'Act '+item.act+'   ·   '+pattern(item.actions)
  const rails=item.tracks.map((e,i)=>{const [k,v]=Object.entries(e)[0];return 'LMR'[i]+' '+(k==='proc'?v:k+' '+v)})
  return [item.cost+' E · '+item.value+' '+item.type,item.curse?'Jam −1 HP on draw':item.trait,
    item.retainUntilPlayed?'Keep until played':item.retain?'Retain':'',item.pierce?'Pierce '+item.pierce:'',
    item.fortified?'vs guard +'+item.fortified:'',item.exhaustDraw?'Exhaust draws '+item.exhaustDraw:'',...rails].filter(Boolean).join('   ·   ')
}

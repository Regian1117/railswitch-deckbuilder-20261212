export function stop(s,v){
  B(0,0,1024,640,grad(0,640,'#221823','#643833','#251924','#462c28'),'',0)
  for(let i=0;i<11;i++){B(99*i,0,94,520,'#1b151e66','#110f1b',3);for(let j=0;j<5;j++)D(99*i+12,48+j*102,4,'#bd7545')}
  for(const x of [70,954]){G(x,126,184,'#ff8b2e88');P([x,0,x,114],'',ink,6);lamp(x,126,2.0)}
  L(({DEPOT:'NIGHT DEPOT',SHRINE:'SIGNAL SHRINE',FORGE:'COUPLER FORGE',EVENT:'THE LOST SIDING'})[s.kind],520,46,42,gold,420,'center',6)
  L(({DEPOT:s.workshop?'Remove a curse free or prune a card for 15 gold':'Repaired 12 HP · Choose one card to keep',SHRINE:'Choose a permanent signal',FORGE:s.workshop?'Select a base card to forge for 30 gold':'Choose one rare card to keep',EVENT:'A stranded crew offers a trade'})[s.kind],520,90,18,white,560)
  B(748,22,240,30,dk,gold,6,1.5);L('GOLD '+s.gold+' · MILE '+s.mile,868,37,16,gold,226)
  if(!v.pose&&s.kind==='DEPOT')Btn(748,58,240,38,s.workshop?'DRAFT [W]':'PRUNE [W]','workshop')
  if(s.kind==='FORGE'){
    Btn(748,58,240,38,s.workshop?'DRAFT [W]':'UPGRADE [W]','workshop')
    const sig=s.signals.find(a=>a.id===14)||s.signals[0]
    if(sig){B(36,22,282,76,dk,gold,10,2.5);relic(74,60,0,22);L(sig.name,106,46,17,gold,202,'left',2);L(effect(sig).toUpperCase(),106,72,13,white,202,'left')}
  }
  for(let j=0;j<5;j++)B(0,468+j*35,1024,34,'#492e28','#281821',0)
  if(s.workshop){
    if(s.kind==='FORGE')for(let i=1;i<=2;i++)Btn(156+(i-1)*367,140,345,36,i===1?'I / +5 VALUE':'II / +2 VALUE, −1 COST','mode',i,gold,(s.mode||1)===i)
    grid(s,206,'pick')
  }else s.offers.forEach((c,i)=>{
    const x=211+301*i
    if(s.kind==='DEPOT'||s.kind==='FORGE'){
      G(x,334,204,i===1?'#ffbd4377':'#ffd47b26');L(['LEFT SIDING','+FORGED','RIGHT SWITCH'][i],x,150,24,colors[i],296,'center',4)
      card(c,x,326,1.70,0,c.value,i===1,['LEFT +4 BLK','MAINLINE','RIGHT +1 DRAW'][i],true)
      L(i===1?catalog().cards[c.id].value+' → '+c.value+' '+c.type+(c.ignite?' · OVERDRIVE':''):c.value+' '+c.type+(c.trait?' · '+c.trait:''),x,500,22,i===1?gold:white,290,'center',4)
    }else{
      B(x-137,208,274,210,ink,colors[i],14);if(c.price)L(c.price,x,384,15,gold,250)
      L(s.kind==='EVENT'?['REST','SALVAGE','TRIM'][i]:c.name,x,274,24,colors[i],250)
      L(s.kind==='EVENT'?['Heal 18 HP','65 gold + jam (−1 HP drawn)','Lose one random card'][i]:effect(c),x,345,16,white,250)
    }
    Z(x-135,190,270,290,'pick',i)
  })
  B(36,540,952,78,'#0b1220f5','#c48554',10,2)
  if(!v.pose&&s.kind==='FORGE'&&s.forgeSignal&&!s.workshop)Btn(56,554,636,48,'CLAIM '+s.forgeSignal.name+' [Q] / '+effect(s.forgeSignal),'claim',0,gold)
  else if(s.msg)L(s.msg,376,579,18,gold,620)
  else{
    const n=[0,1,2].map(l=>s.deck.filter(c=>c.lane===l).length)
    B(52,553,452,52,'#122034',colors[2],8,2);L('DECK SPLIT:',146,579,20,white,160)
    L('L'+n[0],268,579,24,colors[0],70);L('·',310,579,22,muted,20);L('M'+n[1],352,579,24,gold,70);L('·',394,579,22,muted,20);L('R'+n[2],436,579,24,colors[2],70)
    L(s.deck.length+' CARDS',608,579,18,muted,160)
  }
  Btn(712,551,260,56,'SKIP (+15 GOLD)','pick',-1,gold,true)
}
import {g,box,label,grad,poly,glow,button,zone,disk,white,gold,ink,muted,colors,relic} from './Ink.js'
import {card} from './Cards.js'
import {lamp,viaduct} from './Machines.js'
import {yard} from './Yard.js'
import {station,catalog} from '../depth/RunVariance.js'
import {effect} from '../signals/signal-relic-synergies.js'
import {pattern} from '../enemies/enemy-intent-glyphs.js'
const L=label,B=box,D=disk,P=poly,G=glow,Z=zone,Btn=button,dk='#0d1524f5'
function grid(s,y,act='',dn=false){
  const pg=s.book||0,h=dn?27:37
  s.deck.slice(pg*18,pg*18+18).forEach((c,i)=>{
    const x=135+(i%3)*254,t=y+Math.floor(i/3)*h,f=act&&i===(s.cursor||0)
    B(x,t,244,h-4,f?'#403539':'#142236',f?white:colors[c.lane],4,f?3:1)
    L(c.cost+' '+c.name,x+9,t+h/2-1,14,colors[c.lane],133,'left');L(c.value+' '+c.type,x+234,t+h/2-1,13,white,90,'right')
    if(act)Z(x,t,244,h-4,act,i+pg*18)
  })
  if(s.deck.length>18)Btn(902,y,90,32,'NEXT ›','book')
}
export function codex(s){
  B(0,0,1024,640,grad(0,640,'#223955','#091223'),'',0);L('SIGNAL CODEX / DECK '+s.deck.length,130,52,27,gold,610,'left')
  Btn(732,33,159,37,'RETURN [C]','codex');Btn(526,33,190,37,'FULL CATALOG','section','cards',gold)
  if(s.section)return libraryPage(s)
  ['1–5 selects · Tab targets · ← ↓ → plays · Click foe for printed track',
   'Left +4 Block · First Right draws 1 · Main hits ×1–×4 · Mines cost 4 HP',
   '1st side card sets next station · Z or U undoes · E ends turn',
   'All 3 tracks or Overdrive = +14 burst +1 energy · R swaps railcar'
  ].forEach((l,i)=>L(l,512,102+i*25,16,white,914));grid(s,206)
  L(catalog().railcars[s.railcar]+' · '+catalog().chassis[s.railcar].passive+' · SEED #'+s.seed,512,452,16,gold)
  L('SIGNALS · '+s.signals.length,512,492,18,colors[2])
  if(!s.signals.length)L('Defeat elites or visit a shrine for passives.',512,542,16,muted)
  s.signals.slice((s.sigPage||0)*9,(s.sigPage||0)*9+9).forEach((c,i)=>L(c.name+' / '+effect(c),184+i%3*325,528+Math.floor(i/3)*28,14,colors[c.lane],306))
  if(s.signals.length>9)Btn(810,470,142,30,'NEXT SIGNALS','signals')
}
export function route(s){
  yard();B(0,290,1024,350,grad(290,350,'#1e3447','#0a1122'),'',0);L('MILE '+s.mile+' CLEAR',512,164,44,gold,780,'center',7)
  L(s.locked===null?'CHOOSE YOUR NEXT STATION':'JUNCTION SET · ONE TRACK REMAINS',512,226,21,white,830,'center',5)
  for(let i=0;i<3;i++){
    const x=205+307*i,cut=s.locked!==null&&s.locked!==i
    B(x-139,330,278,172,ink,cut?'#354355':colors[i],11);L(['LEFT','MAIN','RIGHT'][i],x,362,15,muted);L(station(s,s.mile+1,i),x,407,28,cut?'#627084':colors[i])
    if(cut)L('CUT',x,463,17,muted);else Btn(x-100,441,200,40,'TRAVEL ['+(i+1)+']','go',i,colors[i],true)
  }
  L('DEPOT heals & drafts · FORGE upgrades · SHRINE grants signal · ELITE guards signal',512,566,16,white,960)
}
export function ledger(s,v){
  const win=s.screen==='victory',{score,rank}=s.ledger
  yard(true);G(512,108,220,'#ffbc49cf');if(win&&!v.pose)v.feel.dawnSparks(g,v.time,s.seed);viaduct(512,198,1.06,2,true)
  for(let i=0;i<24;i++){const x=180+i*137%660,y=36+i*i*17%140;P([x,y,x+19,y-14,x+5,y+13],i%2?gold:'#485471')}
  B(64,194,896,428,'#0b101cf5',gold,14,3);D(142,248,40,'#472f24',gold,4);L(rank,142,250,52,gold)
  L((win?'ALL 6 ACTS CLEARED':'RUN LOST')+' · '+rank+'-RANK VICTORY',526,224,29,gold,600)
  L('SEED #'+s.seed,940,224,16,colors[2],140,'right');P([250,264,810,264],'',gold,3)
  for(let i=0;i<6;i++){
    const x=260+i*108,col=i<s.bosses?gold:'#52607a'
    D(x,264,18,'#3c2a26',col,2.5);P([x-10,271,x-12,256,x-4,261,x,252,x+4,261,x+12,256,x+10,271],col,ink,2);L(['I','II','III','IV','V','VI'][i],x,286,11,col,26)
  }
  const keys=[0,1,2].flatMap(l=>s.deck.filter(c=>c.lane===l).sort((a,b)=>(b.rank||0)*50+b.value-((a.rank||0)*50+a.value)).slice(0,2))
  keys.forEach((c,i)=>{
    const x=82+(i%3)*292,y=302+Math.floor(i/3)*66,col=colors[c.lane]
    B(x,y,280,58,'#111c2f',col,8,2.5);B(x+3,y+3,10,52,col,'',4,0)
    L(c.name,x+22,y+21,18,white,166,'left',2);L(['LEFT','MAIN','RIGHT'][c.lane]+(c.trait?' · '+c.trait:''),x+22,y+43,12,col,166,'left')
    L(c.value+' '+(c.type==='BLOCK'?'BLK':c.type),x+268,y+30,22,gold,84,'right',3)
  })
  const n=[0,1,2].map(l=>s.deck.filter(c=>c.lane===l).length),tot=Math.max(1,s.deck.length)
  let bx=82
  ;['LEFT ','MAIN ','RIGHT '].forEach((lb,l)=>{
    const w=l===2?942-bx:Math.round(860*n[l]/tot),col=colors[l]
    B(bx,442,w-2,28,col+'2e',col,5,2);L(lb+n[l],bx+w/2,456,16,white,w-8,'center',4);bx+=w
  })
  ;['BOSSES','OVERDRIVES','CUT','SCORE'].forEach((lb,i)=>{
    const x=82+218*i;B(x,482,206,50,'#131d2f','#465872',7,1.5)
    L(lb,x+103,495,12,muted,190);L([s.bosses+'/6',s.overdrives,s.switches,score.toLocaleString('en-US')][i],x+103,516,22,i===3?gold:white,190)
  })
  Btn(252,548,246,48,'SAME SEED [S]','same',0,gold);Btn(526,548,246,48,'NEW RUN [R]','restart',0,gold,true)
}
function libraryPage(s){
  const secs=['cards','foes','bosses','signals','chassis'],tabs=['CARDS','FOES','BOSSES','SIGNALS','RAILCARS']
  secs.forEach((k,i)=>Btn(76+i*146,118,138,34,tabs[i],'section',k,white,k===s.section));Btn(806,118,140,34,'MY DECK','section','',gold)
  const ls=catalog()[s.section],pgs=Math.ceil(ls.length/9),pg=s.sheet||0
  ls.slice(pg*9,pg*9+9).forEach((it,i)=>{const y=182+i*43;L(it.name,84,y,17,colors[it.lane]||gold,203,'left');L(summary(s.section,it),302,y,15,white,642,'left')})
  L((pg+1)+' / '+pgs+' · '+ls.length+' ENTRIES',512,587,17,white)
  if(pgs>1){Btn(81,566,171,40,'PREVIOUS','sheet',(pg+pgs-1)%pgs);Btn(771,566,171,40,'NEXT','sheet',(pg+1)%pgs)}
}
function summary(sec,it){
  if(sec==='signals')return effect(it)
  if(sec==='chassis')return it.hp+' HP · '+it.passive+' · '+it.signatures.map(c=>c.name).join(' / ')
  if(sec==='bosses')return 'Act '+it.act+' I '+pattern(it.phases[0].actions)+' II '+pattern(it.phases[1].actions)
  if(sec==='foes')return 'Act '+it.act+' · '+pattern(it.actions)
  const rl=it.tracks.map((e,i)=>{const [k,v]=Object.entries(e)[0];return 'LMR'[i]+' '+(k==='proc'?v:k+' '+v)})
  return [it.cost+'E '+it.value+' '+it.type,it.curse?'Jam −1 HP on draw':it.trait,it.retainUntilPlayed?'Keep till played':it.retain?'Retain':'',
    it.pierce?'Pierce '+it.pierce:'',it.fortified?'vs guard +'+it.fortified:'',it.exhaustDraw?'Exhaust draw '+it.exhaustDraw:'',...rl].filter(Boolean).join(' · ')
}

export function combat(s,v){
  yard()
  B(0,46,1024,23,'#0e1726f2','#b88946',0,1.5)
  L('RULE: 1ST SIDE CARD LOCKS NEXT STATION (OPPOSITE CUT) · ALL 3 TRACKS = ×2 OVERDRIVE · FOES JAM & MINE TRACKS',12,58,12,white,718,'left')
  const lk=s.locked!==null
  B(738,49,276,17,lk?'#0d362df5':'#261c10f5',lk?colors[0]:gold,5,1.4)
  L(lk?'FORK: '+station(s,s.mile+1,s.locked)+' [LOCKED] / '+station(s,s.mile+1,2-s.locked)+' [CUT]':'FORK: OPEN · PLAY LEFT OR RIGHT',876,58,11.5,lk?colors[0]:gold,266)
  const f=v.fx,hit=f&&f.damage,t=v.t
  if(f&&t<.8)v.snap(g,188+f.index*146,169+343*f.lane,s.foes.length===1?663:542+253*f.target,t,hit)
  const {x:dx,y:dy,kick}=v.recoil(f,t);v.railSparks(g,f,t)
  const bm=g.createLinearGradient(246+dx,212+dy,585,224+dy)
  bm.addColorStop(0,'rgba(255,222,130,0.22)');bm.addColorStop(1,'rgba(255,222,130,0)')
  P([245+dx,203+dy,585,158,585,274,245+dx,221+dy],bm,'');shadow(154+dx,278+dy,118,15);train(154+dx,266+dy,.97)
  if(f)v.shield(inkKit,f.block,t);plate(157,'SIGNALMAN VANE',s.hp,s.max,s.block)
  const lv=v.feel.leverPosition(s,v),sig=colors[s.locked??1]
  B(307,323,56,12,'#9d673e',ink,4,3);P([335,325,lv,284],'',ink,12);P([335,325,lv,284],'',gold,6)
  G(335,324,35,'#ffb53355');D(335,324,9,'#af743e');D(lv,284,13,sig,ink,4);G(lv,284,31,sig+'88');D(lv-3,280,4,white,'')
  s.foes.forEach((e,i)=>{
    const x=s.foes.length===1?732:611+253*i,struck=hit&&f.target===i
    if(!e.hp&&!struck)return
    const [now,next,then]=forecast(e,hazardIntent),vi=e.id%2,col=vi?'#c4a0ff':red
    const sub=vi?'#d6b8ff':'#ff9d90',sh=dx+(struck?kick:0),neg=struck&&f.ko
    shadow(x+sh,284+dy,e.boss?106:vi?62:74,e.boss?15:12)
    if(e.boss)viaduct(x+sh,279+dy,1,e.phase)
    else if(vi)phantom(x+sh+(struck?24:0),279+dy,.94,struck?.27:Math.sin(v.time/400)*.05)
    else lancer(x+sh,280+dy,.97)
    B(x-117,84,234,38,neg?'#142429e8':vi?'#1f1038f2':'#2b0d17f2',neg?'#4d7c72':vi?'#b98cff':'#ff5b4a',9,2.5)
    L(now.when,x-92,103,13,sub,38,'center',3)
    if(now.hit){glyph(vi?'BOLT':'SWORD',x-61,103,.60,col);if(neg)P([x-71,94,x-51,112],'',red,2.5)}
    L(now.hit&&now.count===1?String(now.hit):now.label,x-20,103,now.hit&&now.count===1?24:19,white,66,'center',4)
    L(now.threat||'',x+62,103,13,sub,92,'center',3)
    if(now.kind==='MINES'&&!neg){const hx=169+343*now.lane+134,hy=366;G(hx,hy,30,col+'aa');glyph('MINE',hx,hy,.76,col)}
    if(neg){B(x-52,126,104,22,'#0a2b23f0',colors[0],6,2);L('NEGATED',x,137,13,colors[0],96,'center',3)}
    plate(x,e.name+(e.boss?' · '+e.phase+'/2':''),e.hp,e.max,e.guard,next,then,i===s.target&&s.selected>=0,neg)
    Z(x-116,84,232,254,'foe',i);if(struck)v.impact(inkKit,x-69,223,hit,neg,t,f.overdrive)
  })
  for(let i=0;i<3;i++){
    const x=169+343*i,col=colors[i],h=v.hover?.action==='lane'&&v.hover.id===i
    const bn=signalBonus(s,i,false,false),hz=trackHazard(s,i,bn.resistance)
    const cl=hz.closed,wn=mineWarning(hz),used=!!(s.tracks&(1<<i)),rdy=!cl&&v.completesSet(s,i)
    let sub=cl?'JAMMED THIS TURN':(i===1?'STRIKE ×'+v.multiplier(s,1):(i===0?'+4 BLOCK':(s.right?'DRAW USED':'+1 DRAW')))+wn+
      (i===1?'':s.mile===miles?' / FINAL':s.locked!==null&&s.locked!==i&&!v.frozen?' / CUT':' → '+station(s,s.mile+1,i))
    if(!cl&&s.locked===i&&s.mile<miles)sub='ROUTED → '+station(s,s.mile+1,i)+(v.frozen?'':wn)
    if(!cl&&rdy)sub='OVERDRIVE READY'+wn
    B(x-116,348,232,38,h?'#304555':'#0c1828ed',cl?red:col,7,h?3:1.5)
    D(x-95,367,12,cl?red:col,ink,3);G(x-95,367,18,col+'88')
    if(used)P([x-101,366,x-96,372,x-89,361],'',ink,3);if(rdy)L('★',x-95,368,17,ink,19)
    L(['LEFT SIDING','MAINLINE EXPRESS','RIGHT SWITCH'][i],x+8,359,15,col);L(sub,x+8,376,11.5,white,186);Z(x-165,342,330,52,'lane',i)
  }
  formula(s,v);dock(s,v)
}
function shadow(x,y,rx,ry){g.save();g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fillStyle='rgba(4,8,18,0.62)';g.fill();g.restore()}
import {g,glyph,box,label,poly,disk,grad,zone,button,glow,ink,white,muted,gold,red,colors} from './Ink.js'
import {yard} from './Yard.js'
import {train,lancer,phantom,viaduct} from './Machines.js'
import {card} from './Cards.js'
import {station,miles} from '../depth/RunVariance.js'
import * as inkKit from './Ink.js'
import {forecast,nextLine,incoming,attacks} from '../rules/three-turn-intent-forecast.js'
import {hazardIntent,trackHazard,mineWarning} from '../rules/enemy-track-hazard-intents.js'
import {signalBonus} from '../signals/signal-relic-synergies.js'
import {preview} from '../flow/CommitTurn.js'
const L=label,B=box,D=disk,P=poly,G=glow,Z=zone,Btn=button
function plate(x,nm,hp,mx,bk,nx,th,sel,ko){
  const w=nx?238:256,y=nx?282:287
  B(x-w/2,y,w,nx?56:47,'#0a1223f7',sel?gold:'#738299',6,2)
  L(nm,x-w/2+10,y+13,15,white,w-114,'left');L(ko?hp+'/'+mx+' → KO!':'HP '+hp+'/'+mx,x+w/2-10,y+13,14,ko?colors[0]:white,86,'right')
  B(x-w/2+10,y+24,w-104,9,'#52354a','',2);B(x-w/2+10,y+24,(w-104)*hp/mx,9,nx?red:colors[0],'',2)
  L((nx?'GUARD ':'BLOCK ')+bk,x+w/2-49,y+29,14,colors[2]);if(nx)L(nextLine(nx,th),x,y+45,12,muted,w-14)
}
function formula(s,v){
  B(0,391,1024,28,'#172437','#947040',0,2)
  let str=s.msg
  if(v.frozen)str=v.planLine(s,v.fx,true)
  else if(!str&&s.selected>=0)str=v.planLine(s,preview(s,s.selected,v.hover?.action==='lane'?v.hover.id:s.hand[s.selected].lane))
  if(!str&&v.hover?.action==='card'){
    const ln=s.hand[v.hover.id]?.lane
    str=[v.rules.chainHint(s),v.rules.drawHint(s,ln),v.rules.statusSummary(s),
      ...s.foes.filter(e=>e.hp&&v.rules.statusSummary(e)).map(e=>e.name+' '+v.rules.statusSummary(e))].filter(Boolean).join(' / ')
  }
  if(!str)str=s.played.length?s.played.slice(-3).map(p=>p.name+' '+(p.damage||p.block||'')).join(' + ')+' · TAKE '+incoming(s)+' · Z UNDO':'SELECT A CARD 1–5 · CHOOSE A TRACK ← ↓ → · TARGET TAB'
  L('PLAN:',41,406,16,gold);L(str,76,406,15,white,734,'left')
  const rk=v.frozen?v.fx.take:incoming(s),th=v.frozen?v.fx.threat:attacks(s)
  B(816,394,200,22,'#0a1322',gold,5,1.5);L(th>rk?'YOU TAKE '+rk+', NOT '+th:'YOU TAKE '+rk,916,405,13,rk?red:gold,190)
}
function dock(s,v){
  B(0,420,1024,220,grad(420,188,'#33415a','#121b2c','#283348'),'',0);G(57,509,68,'#ef922877')
  D(57,509,46,ink,gold,4);D(57,509,39,'#38283a','#ad7646',2)
  L(s.energy+'/'+s.energyMax,57,501,32,gold,72);L('ENERGY',57,529,12,white);L('DRAW '+s.draw.length,57,579,15,white)
  const st=(s.page||0)*5
  s.hand.slice(st,st+5).forEach((c,i)=>{
    const k=st+i,x=188+146*i,up=v.frozen&&i===v.fx.index
    const y=up?501:525+Math.abs(i-2)*2-(v.frozen?0:v.handMotion?.[k]?.height??v.lift(v,k,s.selected))
    const tag=c.lane===1?'MAINLINE ×'+v.multiplier(s,1):s.mile===miles?'FINAL STOP':(c.lane===0?'LEFT':'RIGHT')+' → '+station(s,s.mile+1,v.frozen?c.lane:s.locked??c.lane)
    const cost=v.rules.energyCost(s,c,k===s.selected&&v.hover?.action==='lane'?v.hover.id:c.lane).cost
    card({...c,cost},x,y,up?.89:.98,up?-.094:(i-2)*.017+(v.handMotion?.[k]?.angle||0),c.value,up||k===s.selected,tag)
    Z(x-70,y-83,140,168,'card',k)
  })
  if(s.hand.length>5)Btn(6,438,99,23,st?'‹ FIRST 5':'MORE '+(s.hand.length-5)+' ›','page')
  const rk=v.frozen?v.fx.take:incoming(s),th=v.frozen?v.fx.threat:attacks(s)
  B(849,437,168,146,ink,'#70798b',8)
  if(s.undo.length)Btn(855,442,156,27,'UNDO [Z]','undo',0,colors[2]);else L('UNDO [Z]',933,456,14,muted)
  Btn(855,474,156,34,s.guard?'CONFIRM [E]':'END TURN [E]','end',0,s.guard?red:gold,true)
  L('YOU TAKE '+rk,933,520,16,rk?red:gold);L('('+(s.block+(s.barrier||0))+' BLK vs '+th+')',933,536,12,gold)
  L(s.energy+' ENERGY LEFT',933,553,13,gold);L(s.mile===miles?'TERMINUS':s.locked===null?'SWITCH OPEN':'SET: '+station(s,s.mile+1,s.locked),933,570,14,s.locked!==null?colors[0]:gold)
  L('DISCARD '+s.discard.length,933,599,15,white);B(0,618,1024,22,ink,'',0)
  L(v.railcars.length+' RAILCARS · '+v.forms.cards.length+' CARDS ('+v.forms.forms.length+' FORMS) · '+v.signals.length+' SIGNALS · '+v.bosses.length+' BOSSES · 6 ACTS',512,630,13,muted,996)
}

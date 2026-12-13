const L=label,B=box,D=disk,P=poly,G=glow,Z=zone,Btn=button
export function combat(s,v){
  yard()
  const f=v.fx,hit=f&&f.damage,t=v.t
  if(f&&t<.8)v.snap(g,188+f.index*146,169+343*f.lane,s.foes.length===1?663:542+253*f.target,t,hit)
  const {x:dx,y:dy,kick}=v.recoil(f,t);v.railSparks(g,f,t)
  const beam=g.createLinearGradient(246+dx,212+dy,585,224+dy)
  beam.addColorStop(0,'rgba(255,222,130,0.22)');beam.addColorStop(1,'rgba(255,222,130,0)')
  P([245+dx,203+dy,585,158,585,274,245+dx,221+dy],beam,'');shadow(154+dx,278+dy,118,15);train(154+dx,266+dy,.97)
  if(f)v.shield(inkKit,f.block,t);plate(157,'SIGNALMAN VANE',s.hp,s.max,s.block)
  const lever=v.feel.leverPosition(s,v),signal=colors[s.locked??1]
  B(307,323,56,12,'#9d673e',ink,4,3);P([335,325,lever,284],'',ink,12);P([335,325,lever,284],'',gold,6)
  G(335,324,35,'#ffb53355');D(335,324,9,'#af743e');D(lever,284,13,signal,ink,4);G(lever,284,31,signal+'88');D(lever-3,280,4,white,'')
  s.foes.forEach((e,i)=>{
    const x=s.foes.length===1?732:611+253*i,struck=hit&&f.target===i
    if(!e.hp&&!struck)return
    const [now,next,then]=forecast(e,hazardIntent),violet=e.id%2,col=violet?'#c4a0ff':red
    const subCol=violet?'#d6b8ff':'#ff9d90',shift=dx+(struck?kick:0)
    shadow(x+shift,284+dy,e.boss?106:violet?62:74,e.boss?15:12)
    if(e.boss)viaduct(x+shift,279+dy,1,e.phase)
    else if(violet)phantom(x+shift+(struck?24:0),279+dy,.94,struck?.27:Math.sin(v.time/400)*.05)
    else lancer(x+shift,280+dy,.97)
    B(x-117,84,234,38,violet?'#1f1038f2':'#2b0d17f2',violet?'#b98cff':'#ff5b4a',9,2.5)
    L(now.when,x-92,103,13,subCol,38,'center',3);if(now.hit)glyph(violet?'BOLT':'SWORD',x-61,103,.60,col)
    L(now.hit&&now.count===1?String(now.hit):now.label,x-20,103,now.hit&&now.count===1?24:19,white,66,'center',4)
    L(now.threat||'',x+62,103,13,subCol,92,'center',3)
    if(now.kind==='MINES'&&!(struck&&f.ko)){const hx=169+343*now.lane+134,hy=366;G(hx,hy,30,col+'aa');glyph('MINE',hx,hy,.76,col)}
    const negated=struck&&f.ko
    if(negated){P([x-110,88,x+110,118],'',red,3.5);B(x-52,126,104,22,'#0a2b23f0',colors[0],6,2);L('NEGATED',x,137,13,colors[0],96,'center',3)}
    plate(x,e.name+(e.boss?' · '+e.phase+'/2':''),e.hp,e.max,e.guard,next,then,i===s.target&&s.selected>=0,negated)
    Z(x-116,84,232,254,'foe',i);if(struck)v.impact(inkKit,x-69,223,hit,negated,t,f.overdrive)
  })
  for(let i=0;i<3;i++){
    const x=169+343*i,col=colors[i],h=v.hover?.action==='lane'&&v.hover.id===i
    const bonus=signalBonus(s,i,false,false),hazard=trackHazard(s,i,bonus.resistance)
    const closed=hazard.closed,warning=mineWarning(hazard),used=!!(s.tracks&(1<<i)),ready=!closed&&v.completesSet(s,i)
    let sub=closed?'JAMMED THIS TURN':(i===1?'STRIKE ×'+v.multiplier(s,1):(i===0?'+4 BLOCK':(s.right?'DRAW USED':'+1 DRAW')))+warning+
      (i===1?'':s.mile===miles?'  /  FINAL':s.locked!==null&&s.locked!==i&&!v.frozen?'  /  CUT':'  →  '+station(s,s.mile+1,i))
    if(!closed&&s.locked===i&&s.mile<miles)sub='ROUTED → '+station(s,s.mile+1,i)+(v.frozen?'':warning)
    if(!closed&&ready)sub='OVERDRIVE READY'+warning
    B(x-116,348,232,38,h?'#304555':'#0c1828ed',closed?red:col,7,h?3:1.5)
    D(x-95,367,12,closed?red:col,ink,3);G(x-95,367,18,col+'88')
    if(used)P([x-101,366,x-96,372,x-89,361],'',ink,3);if(ready)L('★',x-95,368,17,ink,19)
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
function plate(x,name,hp,max,block,next,then,selected,ko){
  const w=next?238:256,y=next?282:287
  B(x-w/2,y,w,next?56:47,'#0a1223f7',selected?gold:'#738299',6,2)
  L(name,x-w/2+10,y+13,15,white,w-114,'left');L(ko?hp+'/'+max+' → KO!':'HP '+hp+'/'+max,x+w/2-10,y+13,14,ko?colors[0]:white,86,'right')
  B(x-w/2+10,y+24,w-104,9,'#52354a','',2);B(x-w/2+10,y+24,(w-104)*hp/max,9,next?red:colors[0],'',2)
  L((next?'GUARD ':'BLOCK ')+block,x+w/2-49,y+29,14,colors[2]);if(next)L(nextLine(next,then),x,y+45,12,muted,w-14)
}
function formula(s,v){
  B(0,391,1024,28,'#172437','#947040',0,2)
  let str=s.msg
  if(v.frozen)str=v.planLine(s,v.fx,true)
  else if(!str&&s.selected>=0)str=v.planLine(s,preview(s,s.selected,v.hover?.action==='lane'?v.hover.id:s.hand[s.selected].lane))
  if(!str&&v.hover?.action==='card'){
    const lane=s.hand[v.hover.id]?.lane
    str=[v.rules.chainHint(s),v.rules.drawHint(s,lane),v.rules.statusSummary(s),
      ...s.foes.filter(e=>e.hp&&v.rules.statusSummary(e)).map(e=>e.name+' '+v.rules.statusSummary(e))].filter(Boolean).join('   /   ')
  }
  if(!str)str=s.played.length?s.played.slice(-3).map(p=>p.name+'  '+(p.damage||p.block||'')).join('   +   ')+'     /     TAKE '+incoming(s)+'     ·     Z UNDO':'SELECT A CARD   1–5     /     CHOOSE A TRACK   ← ↓ →     /     TARGET   TAB'
  L('PLAN:',41,406,16,gold);L(str,76,406,16,white,933,'left')
}
function dock(s,v){
  B(0,420,1024,220,grad(420,188,'#33415a','#121b2c','#283348'),'',0);G(57,509,68,'#ef922877')
  D(57,509,46,ink,gold,4);D(57,509,39,'#38283a','#ad7646',2)
  L(s.energy+'/'+s.energyMax,57,501,32,gold,72);L('ENERGY',57,529,12,white);L('DRAW '+s.draw.length,57,579,15,white)
  const start=(s.page||0)*5
  s.hand.slice(start,start+5).forEach((c,i)=>{
    const k=start+i,x=188+146*i,raised=v.frozen&&i===v.fx.index
    const y=raised?501:525+Math.abs(i-2)*2-(v.frozen?0:v.handMotion?.[k]?.height??v.lift(v,k,s.selected))
    const tag=c.lane===1?'MAINLINE ×'+v.multiplier(s,1):s.mile===miles?'FINAL STOP':(c.lane===0?'LEFT':'RIGHT')+' → '+station(s,s.mile+1,v.frozen?c.lane:s.locked??c.lane)
    const cost=v.rules.energyCost(s,c,k===s.selected&&v.hover?.action==='lane'?v.hover.id:c.lane).cost
    card({...c,cost},x,y,raised?.89:.98,raised?-.094:(i-2)*.017+(v.handMotion?.[k]?.angle||0),c.value,raised||k===s.selected,tag)
    Z(x-70,y-83,140,168,'card',k)
  })
  if(s.hand.length>5)Btn(6,438,99,23,start?'‹ FIRST 5':'MORE '+(s.hand.length-5)+' ›','page')
  const risk=v.frozen?v.fx.take:incoming(s),threat=v.frozen?v.fx.threat:attacks(s)
  B(849,437,168,146,ink,'#70798b',8)
  if(s.undo.length)Btn(855,442,156,27,'UNDO [Z]','undo',0,colors[2]);else L('UNDO [Z]',933,456,14,muted)
  Btn(855,474,156,34,s.guard?'CONFIRM [E]':'END TURN [E]','end',0,s.guard?red:gold,true)
  L('YOU TAKE '+risk,933,520,16,risk?red:gold);L('('+(s.block+(s.barrier||0))+' BLK vs '+threat+')',933,536,12,gold)
  L(s.energy+' ENERGY LEFT',933,553,13,gold);L(s.mile===miles?'TERMINUS':s.locked===null?'SWITCH OPEN':'SET: '+station(s,s.mile+1,s.locked),933,570,14,s.locked!==null?colors[0]:gold)
  L('DISCARD '+s.discard.length,933,599,15,white);B(0,618,1024,22,ink,'',0)
  L(v.railcars.length+' RAILCARS · '+v.forms.cards.length+' CARDS ('+v.forms.forms.length+' FORMS) · '+v.signals.length+' SIGNALS · '+v.foes.length+' FOES · '+v.bosses.length+' BOSSES · '+miles+' MI',512,630,13,muted,996)
}

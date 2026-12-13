export function combat(s,v){
  yard()
  const f=v.fx,hit=f&&f.damage,t=v.t
  if(f&&t<.8)v.snap(g,188+f.index*146,169+343*f.lane,s.foes.length===1?663:542+253*f.target,t,hit)
  const {x:dx,y:dy,kick}=v.recoil(f,t)
  v.railSparks(g,f,t)
  train(154+dx,266+dy,.97)
  if(f)v.shield(inkKit,f.block,t)
  plate(157,'SIGNALMAN VANE',s.hp,s.max,s.block)
  const lever=v.feel.leverPosition(s,v),signal=colors[s.locked??1]
  box(307,323,56,12,'#9d673e',ink,4,3)
  poly([335,325,lever,284],'',ink,12)
  poly([335,325,lever,284],'',gold,6)
  glow(335,324,35,'#ffb53355')
  disk(335,324,9,'#af743e')
  disk(lever,284,13,signal,ink,4)
  glow(lever,284,31,signal+'88')
  disk(lever-3,280,4,white,'')
  s.foes.forEach((e,i)=>{
    const x=s.foes.length===1?732:611+253*i
    const struck=hit&&f.target===i
    if(!e.hp&&!struck)return
    const [now,next,then]=forecast(e,hazardIntent)
    const col=e.id%2?'#c4a0ff':red
    const shift=dx+(struck?kick:0)
    if(e.boss)viaduct(x+shift,279+dy,1,e.phase)
    else if(e.id%2)phantom(x+shift+(struck?24:0),279+dy,.94,struck?.27:Math.sin(v.time/400)*.05)
    else lancer(x+shift,280+dy,.97)
    label(now.when,x-91,110,13,col,37,'center',4)
    if(now.hit)glyph(e.id%2?'BOLT':'SWORD',x-62,109,.57,col)
    label(now.label,x-18,110,19,white,62,'center',4)
    label(now.threat||'',x+63,110,14,col,88,'center',4)
    if(now.lane!==undefined){
      const hx=169+343*now.lane+137,hy=361
      glow(hx,hy,34,col+'aa')
      glyph(now.kind==='MINES'?'MINE':'LOCK',hx,hy,.86,col)
    }
    const negated=struck&&f.ko
    if(negated){
      label('NEGATED',x,136,15,colors[0],100,'center',5)
    }
    plate(x,e.name+(e.boss?' · '+e.phase+'/2':''),e.hp,e.max,e.guard,next,then,i===s.target&&s.selected>=0,negated)
    zone(x-116,91,232,247,'foe',i)
    if(struck)v.impact(inkKit,x-69,223,hit,negated,t,f.overdrive)
  })
  for(let i=0;i<3;i++){
    const x=169+343*i,col=colors[i]
    const h=v.hover?.action==='lane'&&v.hover.id===i
    const bonus=signalBonus(s,i,false,false)
    const hazard=trackHazard(s,i,bonus.resistance)
    const closed=hazard.closed,warning=mineWarning(hazard)
    const used=!!(s.tracks&(1<<i)),ready=!closed&&v.completesSet(s,i)
    let sub=closed?'LOCKED THIS TURN':(i===1?'STRIKE ×'+v.multiplier(s,1):
      (i===0?'+4 BLOCK':(s.right?'DRAW USED':'+1 DRAW')))+warning+
      (i===1?'':s.mile===miles?'  /  FINAL':s.locked!==null&&s.locked!==i&&!v.frozen?'  /  ROUTE CUT':'  →  '+station(s,s.mile+1,i))
    if(!closed&&s.locked===i&&s.mile<miles)sub='LOCKED → '+station(s,s.mile+1,i)+(v.frozen?'':warning)
    if(!closed&&ready)sub='OVERDRIVE READY'+warning
    box(x-123,344,240,42,h?'#304555':'#0c1828ed',closed?red:col,8,h?3:1.6)
    disk(x-101,369,14,closed?red:col,ink,3);glow(x-101,369,21,col+'88')
    if(used)poly([x-108,368,x-103,374,x-94,363],'',ink,3)
    if(ready)label('★',x-101,370,19,ink,21)
    label(['LEFT SIDING','MAINLINE EXPRESS','RIGHT SWITCH'][i],x+7,357,16,col)
    label(sub,x+8,375,12,white,198)
    zone(x-165,339,330,59,'lane',i)
  }
  formula(s,v)
  dock(s,v)
}
import {g,glyph,box,label,poly,disk,grad,zone,button,glow,ink,white,muted,gold,red,colors} from './Ink.js'
import {yard} from './Yard.js'
import {train,lancer,phantom,viaduct} from './Machines.js'
import {card} from './Cards.js'
import {station} from '../depth/RunVariance.js'
import * as inkKit from './Ink.js'
import {forecast,nextLine,incoming,attacks} from '../rules/three-turn-intent-forecast.js'
import {hazardIntent,trackHazard,mineWarning} from '../rules/enemy-track-hazard-intents.js'
import {signalBonus} from '../signals/signal-relic-synergies.js'
import {preview} from '../flow/CommitTurn.js'
import {miles} from '../depth/RunVariance.js'
function plate(x,name,hp,max,block,next,then,selected,ko){
  const w=next?238:256,y=next?282:287
  box(x-w/2,y,w,next?56:47,'#0a1223f7',selected?gold:'#738299',6,2)
  label(name,x-w/2+10,y+13,15,white,w-114,'left')
  label(ko?hp+'/'+max+' → KO!':'HP '+hp+'/'+max,x+w/2-10,y+13,14,ko?colors[0]:white,86,'right')
  box(x-w/2+10,y+24,w-104,9,'#52354a','',2)
  box(x-w/2+10,y+24,(w-104)*hp/max,9,next?red:colors[0],'',2)
  label((next?'GUARD ':'BLOCK ')+block,x+w/2-49,y+29,14,colors[2])
  if(next)label(nextLine(next,then),x,y+45,12,muted,w-14)
}
function formula(s,v){
  box(0,391,1024,28,'#172437','#947040',0,2)
  let str=s.msg
  if(v.frozen)str=v.planLine(s,v.fx,true)
  else if(!str&&s.selected>=0){
    const lane=v.hover?.action==='lane'?v.hover.id:s.hand[s.selected].lane
    str=v.planLine(s,preview(s,s.selected,lane))
  }
  if(!str&&v.hover?.action==='card'){
    const lane=s.hand[v.hover.id]?.lane
    str=[v.rules.chainHint(s),v.rules.drawHint(s,lane),v.rules.statusSummary(s),
      ...s.foes.filter(e=>e.hp&&v.rules.statusSummary(e)).map(e=>e.name+' '+v.rules.statusSummary(e))].filter(Boolean).join('   /   ')
  }
  if(!str)str=s.played.length?s.played.slice(-3).map(p=>p.name+'  '+(p.damage||p.block||'')).join('   +   ')+'     /     TAKE '+incoming(s)+'     ·     Z UNDO':'SELECT A CARD   1–5     /     CHOOSE A TRACK   ← ↓ →     /     TARGET   TAB'
  label('PLAN:',41,406,16,gold)
  label(str,76,406,16,white,933,'left')
}
function dock(s,v){
  box(0,420,1024,220,grad(420,188,'#33415a','#121b2c','#283348'),'',0)
  glow(57,509,68,'#ef922877')
  disk(57,509,46,ink,gold,4);disk(57,509,39,'#38283a','#ad7646',2)
  label(s.energy+'/'+s.energyMax,57,501,32,gold,72)
  label('ENERGY',57,529,12,white)
  label('DRAW '+s.draw.length,57,579,15,white)
  const start=(s.page||0)*5,hand=s.hand.slice(start,start+5)
  hand.forEach((c,i)=>{
    const k=start+i,x=188+146*i,raised=v.frozen&&i===v.fx.index
    const y=raised?501:525+Math.abs(i-2)*2-(v.frozen?0:v.handMotion?.[k]?.height??v.lift(v,k,s.selected))
    const value=c.type==='DMG'&&c.lane===1?c.value*v.multiplier(s,1):c.value
    const tag=c.lane===1?'MAINLINE ×'+v.multiplier(s,1):s.mile===miles?'FINAL STOP':
      (c.lane===0?'LEFT':'RIGHT')+' → '+station(s,s.mile+1,v.frozen?c.lane:s.locked??c.lane)
    const lane=k===s.selected&&v.hover?.action==='lane'?v.hover.id:c.lane
    const cost=v.rules.energyCost(s,c,lane).cost
    const angle=(i-2)*.017+(v.handMotion?.[k]?.angle||0)
    card({...c,cost},x,y,raised?.89:.98,raised?-.094:angle,value,raised||k===s.selected,tag)
    zone(x-70,y-83,140,168,'card',k)
  })
  if(s.hand.length>5)button(6,438,99,23,start?'‹ FIRST 5':'MORE '+(s.hand.length-5)+' ›','page')
  const risk=v.frozen?v.fx.take:incoming(s),threat=v.frozen?v.fx.threat:attacks(s)
  box(849,437,168,146,ink,'#70798b',8)
  if(s.undo.length)button(855,442,156,27,'UNDO [Z]','undo',0,colors[2])
  else label('UNDO [Z]',933,456,14,muted)
  button(855,474,156,34,s.guard?'CONFIRM [E]':'END TURN [E]','end',0,s.guard?red:gold,true)
  label('YOU TAKE '+risk,933,520,16,risk?red:gold)
  label('('+(s.block+(s.barrier||0))+' BLK vs '+threat+')',933,536,12,gold)
  label(s.energy+' ENERGY LEFT',933,553,13,gold)
  label(s.mile===miles?'TERMINUS':s.locked===null?'SWITCH OPEN':'LOCKED: '+station(s,s.mile+1,s.locked),933,570,14,gold)
  label('DISCARD '+s.discard.length,933,599,15,white)
  box(0,618,1024,22,ink,'',0)
  label(v.railcars.length+' RAILCARS  ·  '+v.forms.cards.length+' CARDS ('+v.forms.forms.length+' TRACK FORMS)  ·  '+v.signals.length+' SIGNALS  ·  '+v.foes.length+' FOES  ·  '+v.bosses.length+' TWO-PHASE BOSSES  ·  '+miles/10+' ACTS  ·  '+miles+' MILES',512,630,13,muted,996)
}

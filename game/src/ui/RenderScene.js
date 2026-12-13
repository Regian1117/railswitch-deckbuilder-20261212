export function render(s,v){
  zones.length=0
  g.lineJoin='round'
  if(s.overlay==='map')road(s,v.time,v.forkView(s,v.viaduct(s.seed)))
  else if(s.overlay==='codex')codex(s)
  else if(s.screen==='battle')combat(s,v)
  else if(s.screen==='stop')stop(s,v)
  else if(s.screen==='route')route(s)
  else ledger(s,v)
  box(0,0,1024,40,grad(0,40,'#28364a','#111c2a'),'',0)
  for(let i=0;i<3;i++)poly([8+i*7,29,16+i*7,11],'',gold,4)
  label('RAILSWITCH',102,21,19,white,129)
  const stats=['HP '+s.hp+'/'+s.max,'BLOCK '+s.block,'GOLD '+s.gold,'ACT '+numerals[Math.floor((s.mile-1)/10)]+'  MILE '+s.mile+'/'+miles,'DECK '+s.deck.length]
  stats.forEach((l,i)=>label(l,[215,304,391,510,625][i],21,14,[red,colors[2],gold,white,white][i],[82,82,81,142,72][i]))
  label('SIGNALS '+s.signals.length,730,21,15,colors[0],119)
  zone(664,0,133,40,'codex')
  button(801,6,75,28,'MAP [M]','map',0,colors[2])
  button(883,6,94,28,'CODEX [C]','codex',0,white)
  poly([987,16,992,16,1000,10,1000,30,992,24,987,24],white,'')
  if(v.mute)poly([1004,16,1013,25,1009,20,1013,16,1004,25],'',red,2)
  else for(const r of [6,11]){g.beginPath();g.arc(1001,20,r,-1,1);g.strokeStyle=gold;g.lineWidth=2;g.stroke()}
  zone(980,0,44,40,'sound')
  if(s.overlay||s.screen!=='battle')return
  box(0,40,1024,42,'#101728','#566177',0,1)
  label('Play LEFT or RIGHT first to lock next station',12,62,17,white,354,'left')
  label('·  3 tracks = OVERDRIVE',375,62,17,gold,204,'left')
  routeBadge(s,v)
  zone(605,41,419,40,'map')
}

function routeBadge(s,v){
  const active=s.locked!==null
  const edge=active?colors[0]:gold
  const fill=active?'#10342f':'#282432'
  const title=v.forkLabel(s,station)
  g.save()
  g.shadowColor=edge+'80'
  g.shadowBlur=10
  box(655,47,347,28,fill,edge,6,1.5)
  g.restore()
  label(title,829,62,16,edge,325)
}
import {g,box,poly,grad,label,button,zone,zones,white,red,gold,colors} from './Ink.js'
import {road} from '../map/RoadAheadView.js'
import {codex,stop,ledger,route} from './Stops.js'
import {combat} from './Battle.js'
import {station} from '../depth/RunVariance.js'
import {numerals,miles} from '../depth/RunVariance.js'

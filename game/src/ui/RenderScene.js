export function render(s,v){
  zones.length=0
  g.lineJoin='round'
  if(s.overlay==='map')road(s,v.time,v.forkView(s,v.viaduct(s.seed)))
  else if(s.overlay==='codex')codex(s)
  else if(s.screen==='battle')combat(s,v)
  else if(s.screen==='stop')stop(s,v)
  else if(s.screen==='route')route(s)
  else ledger(s,v)
  if(s.overlay||s.screen!=='battle')return
  box(0,0,1024,46,grad(0,46,'#243347','#0e1827'),'#465872',0,1)
  for(let i=0;i<3;i++)poly([10+i*7,32,18+i*7,14],'',gold,4)
  label('RAILSWITCH',94,23,18,white,114)
  const stats=[
    'ACT '+numerals[Math.floor((s.mile-1)/10)]+' · MILE '+s.mile+'/'+miles,
    'GOLD '+s.gold,
    'DECK '+s.deck.length,
    'SIG '+s.signals.length,
  ]
  stats.forEach((l,i)=>label(l,[226,348,430,498][i],23,14,[white,gold,white,colors[0]][i],[148,78,72,56][i]))
  zone(464,0,66,46,'codex')
  routeBadge(s,v)
  zone(538,4,270,38,'map')
  button(815,8,74,30,'MAP [M]','map',0,colors[2])
  button(895,8,84,30,'CODEX [C]','codex',0,white)
  poly([987,18,992,18,1000,12,1000,34,992,28,987,28],white,'')
  if(v.mute)poly([1004,18,1013,27,1009,22,1013,18,1004,27],'',red,2)
  else for(const r of [6,11]){g.beginPath();g.arc(1001,23,r,-1,1);g.strokeStyle=gold;g.lineWidth=2;g.stroke()}
  zone(980,0,44,46,'sound')
}

function routeBadge(s,v){
  const active=s.locked!==null
  const edge=active?colors[0]:gold
  const fill=active?'#0e372fff':'#232537'
  const title=active?v.forkLabel(s,station):'1ST SIDE SETS STOP · 3 TRACKS = OD'
  g.save()
  g.shadowColor=edge+'80'
  g.shadowBlur=10
  box(538,8,268,30,fill,edge,6,1.8)
  g.restore()
  label(title,672,24,14,edge,252)
}
import {g,box,poly,grad,label,button,zone,zones,white,red,gold,colors} from './Ink.js'
import {road} from '../map/RoadAheadView.js'
import {codex,stop,ledger,route} from './Stops.js'
import {combat} from './Battle.js'
import {station} from '../depth/RunVariance.js'
import {numerals,miles} from '../depth/RunVariance.js'

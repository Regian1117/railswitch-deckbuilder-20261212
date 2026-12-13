export function createGame(seed=4921,railcar=0){return flow.launchRun(run,seed,railcar)}
import {canTravel,restoreRoute} from './rules/first-side-card-locks-station.js'
import {completesSet,multiplier} from './rules/three-track-overdrive-combo.js'
import {intent,incoming} from './rules/three-turn-intent-forecast.js'
import {hazardIntent,expireHazards,enforceHazard} from './rules/enemy-track-hazard-intents.js'
import {planLine} from './flow/turn-plan-preview.js'
import {ready} from './flow/turn-commit-guard.js'
import {undoPlay} from './flow/undo-last-card-snap.js'
import {endTurn} from './flow/end-turn-outcome.js'
import {snap,lift} from './feel/card-snap-spring.js'
import {impact,shield} from './feel/damage-numbers-that-land.js'
import {impactClock,recoil} from './feel/hit-stop-and-shake.js'
import {railSparks} from './feel/rail-impact-sparks.js'
import {viaduct} from './map/viaduct-branching-route-map.js'
import {forkView,forkLabel} from './map/station-fork-lock-and-cut.js'
import {chime} from './audio/rail-switch-foley.js'
import {buildProfile} from './flow/seeded-run-draw-variance.js'
import {chainHint} from './rules/overdrive-chain-math.js'
import {telegraph,pattern} from './enemies/enemy-intent-glyphs.js'
import {cardForms} from './cards/track-form-card-catalog.js'
import {signalCatalog} from './signals/signal-relic-synergies.js'
import {enemy} from './enemies/two-phase-act-bosses.js'
import {cardRegistry} from './cards/cards-registry.js'
import {enemyRegistry} from './enemies/enemies-registry.js'
import {railcars} from './signals/signals-registry.js'
import * as rules from './rules/rules-registry.js'
import * as flow from './flow/flow-registry.js'
import * as feel from './feel/feel-registry.js'
import {run,advance,choose,random,catalog,startTurn,clear} from './depth/RunVariance.js'
import {play,preview} from './flow/CommitTurn.js'
import {render} from './ui/RenderScene.js'
import {pose} from './shots.js'
import {canvas,zones,g} from './ui/Ink.js'
const phaseRules={commitTurn:flow.commitTurn,intent,hazardIntent,expireHazards,enforceHazard,startTurn,clear}
const params=new URLSearchParams(location.search),seedStream={rng:Number(params.get('seed'))||4921},newSeed=()=>random(seedStream,9000)+1000
let s=createGame(params.has('shot')?4921:Number(params.get('seed'))||newSeed()),still=pose(s,params.get('shot'),enemy)
const view={rules,feel,pose:params.has('shot'),mute:false,hover:null,start:-1000,completesSet,multiplier,planLine,snap,lift,impact,shield,recoil,railSparks,viaduct,forkView,forkLabel,buildProfile,chainHint,telegraph,pattern,forms:cardForms(),signals:signalCatalog(),foes:enemyRegistry.foes,bosses:enemyRegistry.bosses,railcars}
if(view.forms.cards!==cardRegistry.cards||view.forms.forms!==cardRegistry.forms)throw new Error('Card pool divergence')
export function renderFrame(now=0){
  view.time=params.get('shot')==='map'&&s.overlay==='map'?0:now;view.frozen=!!still
  view.t=still?.21:impactClock(now,view.start,view.fx);if(still)view.fx={...still.strike,index:1};else if(view.t>=1)view.fx=null
  const live=flow.isCombatActive(s,view);if(live)feel.updateHover(view,s,preview)
  render(still?.frame||s,view);if(live)feel.renderCombatFeel(g,s,view,intent,hazardIntent);if(!view.pose)feel.stationWipe(g,s,view)
}
export function stepTurn(a,i=0){act(a,i);return s}
export function start(){requestAnimationFrame(draw)}
function draw(now){renderFrame(now);requestAnimationFrame(draw)}
function act(a,i){
  if(!a)return;view.pose=false;if(still){still=null;view.fx=null}
  if(a==='sound')view.mute=!view.mute
  if(!view.mute&&!['lane','foe'].includes(a))chime(a==='end'?'turn':a==='card'?'snap':'click')
  if(a==='restart'||a==='same'){const sm=a==='same';s=flow.launchRun(run,sm?s.seed:newSeed(),sm?s.railcar:(s.railcar+1)%catalog().railcars.length,s);feel.clearFeelEffects(view);view.defense=null;return}
  if(a==='map'||a==='codex'||a==='close'){s.section='';s.overlay=s.overlay===a||a==='close'?'':a;s.book=0;s.sigPage=0;s.guard=false;s.msg='';return}
  if(s.overlay==='codex'){if(a==='section'){s.section=i;s.sheet=0}else if(a==='sheet')s.sheet=i;return}
  if(a==='book'){s.book=((s.book||0)+1)%Math.ceil(s.deck.length/18);s.cursor=0;return}
  if(a==='signals'){s.sigPage=((s.sigPage||0)+1)%Math.ceil(s.signals.length/9);return}
  if(s.overlay)return
  if(s.screen==='route'){if(a==='go'&&canTravel(s,i)){s.page=0;s.book=0;view.fx=null;advance(s,i)}return}
  if(s.screen==='stop'){
    if(a==='claim'&&s.kind==='FORGE')choose(s,-2)
    else if(a==='workshop'&&['DEPOT','FORGE'].includes(s.kind)){s.workshop=!s.workshop;s.msg='';s.book=0}
    else if(s.workshop&&a==='lane'){const n=Math.min(18,s.deck.length-(s.book||0)*18);s.cursor=((s.cursor||0)+[n-1,3,1][i])%n}
    else if(a==='confirm'&&s.workshop)act('pick',(s.cursor||0)+(s.book||0)*18)
    else if(a==='mode')s.mode=i
    else if(a==='pick'&&(i===-1||(s.workshop?s.deck[i]:s.offers[i])))choose(s,i)
    return
  }
  if(s.screen!=='battle')return
  if(a==='end'){if(ready(s,preview,incoming,rules.energyAlert)){const r=endTurn(s,phaseRules),t0=performance.now();view.defense={start:t0,strikes:r.strikes};if(r.ticks.some(t=>t.phase))view.alarm=t0;view.fx=null}return}
  s.guard=false;s.msg=''
  if(a==='undo'){if(undoPlay(s,restoreRoute))feel.clearFeelEffects(view);return}
  if(a==='page'&&s.hand.length>5){s.page=1-s.page;s.selected=-1}
  if(a==='card'&&s.hand[i])s.selected=s.selected===i?-1:i
  if(a==='target'||a==='foe'){const id=a==='foe'?i:(s.target+1)%s.foes.length;if(!s.foes[id]?.hp)return;s.target=id;if(a==='target'||s.selected<0)return;i=s.hand[s.selected].lane;a='lane'}
  if(a==='lane'){
    const idx=s.selected,p=preview(s,idx,i);if(p.error){s.msg=p.error;return}
    view.fx={...play(s,idx,i),index:idx%5};if(!view.mute){if(p.firstSide)chime('lever');chime(p.overdrive?'overdrive':p.damage?'hit':'snap')}
    view.start=performance.now();if(p.phase)view.alarm=view.start;if(s.hand.length<=5)s.page=0
  }
}
const hit=e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*1024/r.width,y=(e.clientY-r.top)*640/r.height;return zones.findLast(z=>x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h)}
canvas.onpointermove=e=>{view.hover=hit(e);canvas.style.cursor=view.hover?'pointer':'default'}
canvas.onpointerleave=()=>view.hover=null
canvas.onclick=e=>{const z=hit(e);if(z)act(z.action,z.id)}
window.onkeydown=e=>{
  if(e.repeat||e.altKey||e.metaKey||e.ctrlKey)return
  const k=e.key.toLowerCase(),n=Number(k)-1
  if(k==='f'){act('mode',s.mode===2?1:2);return}
  if(k==='enter'){act('confirm');return}
  if(n>=0&&n<5){act(s.screen==='route'?'go':s.screen==='stop'?'pick':'card',s.screen==='stop'?n+(s.workshop?(s.book||0)*18:0):s.screen==='route'?n:n+5*s.page);return}
  const lane=['arrowleft','arrowdown','arrowright'].indexOf(k);if(lane>=0){act('lane',lane);return}
  const a={m:'map',c:'codex',e:'end',r:'restart',z:'undo',u:'undo',tab:'target',escape:'close',s:['victory','lost'].includes(s.screen)?'same':'pick',q:'claim',w:'workshop',' ':'page',p:'book',g:'signals'}[k]
  if(a){e.preventDefault();act(a,-1)}
}
start()

export function visit(s,lane,api){
  if(s.screen!=='route'||!api.canTravel(s,lane)||!advanceMile(s,lane))return
  api.stationSignals(s);const kind=api.station(s,s.mile,lane)
  if(['BATTLE','ELITE','BOSS'].includes(kind))return api.battle(s,kind)
  Object.assign(s,{screen:'stop',kind,locked:null,page:0,book:0,cursor:0,msg:'',guard:false,workshop:false,mode:1})
  if(kind==='FORGE')return openForge(s,api)
  if(kind==='SHRINE')return openShrine(s,api)
  if(kind==='DEPOT')return openDepot(s,api)
  s.offers=['rest','salvage','trim']
}
import {advanceMile} from './run-lifecycle-loop.js'
import {openForge,forgeChoice} from './coupler-forge-session.js'
import {openDepot,depotChoice} from './night-depot-session.js'
import {openShrine,shrineChoice} from './signal-shrine-session.js'
export function selectOffer(s,i,rnd){
  if(s.screen!=='stop'||!Number.isInteger(i))return;s.msg=''
  if(i===-1)s.gold+=15
  else if(s.kind==='FORGE')forgeChoice(s,i)
  else if(s.kind==='DEPOT')depotChoice(s,i)
  else if(s.kind==='SHRINE')shrineChoice(s,i)
  else if(i===0)s.hp=Math.min(s.max,s.hp+18)
  else if(i===1){s.gold+=65;s.deck.push(cardRegistry.jams[rnd(s,cardRegistry.jams.length)])}
  else if(i===2&&s.deck.length>5)s.deck.splice(rnd(s,s.deck.length),1)
  else return
  if(!s.msg){s.screen='route';s.workshop=false}
}
import {cardRegistry} from '../cards/cards-registry.js'

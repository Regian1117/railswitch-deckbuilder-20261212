export function assembleEnemies(){
  const reg=[foothill,viaduct,trestle,tunnel,glacier,summit]
  const crw=[gatekeeper,switchmarshal,trestlewarden,borecolossus,frostengine,sovereign]
  const foes=reg.flatMap((ls,r)=>ls.map((u,sl)=>({...u,act:r+1,id:r*8+sl,boss:false})))
  const bosses=crw.flatMap((ls,r)=>ls.map((u,sl)=>({...u,act:r+1,id:48+r*2+sl,boss:true})))
  return {foes,bosses,all:[...foes,...bosses],closeRail,reopen,exposure}
}
export function spawn(id,mile,elite=false,v=0){
  const u=enemyRegistry.all[id];if(!u)throw new RangeError('Unknown opponent '+id)
  const {boss,hull,secondHull,name}=u,sc=Math.floor(mile*(boss?.75:.55))
  const max=hull+sc+(elite?12:0),pw=boss?u.phases[0].power:u.power
  return {
    id,boss,variant:v,elite,name:(v?'RIME ':'')+name,hp:max,max,
    power:pw+Math.floor(mile/8)+(elite?3:0)+v,
    guard:boss?u.phases[0].guard:(u.armor||0)+v,phase:1,step:0,stun:false,
    actions:boss?undefined:u.actions,phases:boss?u.phases:undefined,baseHull:hull,secondHull,
  }
}
import {foothill} from './act1-foothill-foes.js'
import {viaduct} from './act2-viaduct-foes.js'
import {trestle} from './act3-trestle-foes.js'
import {tunnel} from './act4-tunnel-foes.js'
import {glacier} from './act5-glacier-foes.js'
import {summit} from './act6-summit-foes.js'
import {gatekeeper} from './boss-act1-gatekeeper.js'
import {switchmarshal} from './boss-act2-switchmarshal.js'
import {trestlewarden} from './boss-act3-trestlewarden.js'
import {borecolossus} from './boss-act4-borecolossus.js'
import {frostengine} from './boss-act5-frostengine.js'
import {sovereign} from './boss-act6-sovereign.js'
import {closeRail,reopen} from './ai-track-lock-planner.js'
import {exposure} from './ai-rail-mine-planner.js'
export const enemyRegistry=assembleEnemies()

export function chassis(id){
  const car=railcars[id]
  if(!car||car.id!==id)throw new RangeError('Unknown railcar '+id)
  return car
}
import {vane} from './railcar-vane.js'
import {warden} from './railcar-warden.js'
import {coupler} from './railcar-coupler.js'
import {express} from './railcar-express.js'
import {siding} from './signals-left-siding.js'
import {main} from './signals-mainline.js'
import {right} from './signals-right-switch.js'
import {economy} from './signals-economy.js'
import {boss} from './signals-boss-relics.js'
export const railcars=[vane,warden,coupler,express]
export const signals=[...siding,...main,...right,...economy,...boss]
function checkRegistry(list){
  const names=new Set()
  for(const [id,e] of list.entries()){
    if(id!==e.id||names.has(e.name))throw new Error('Invalid registry entry '+e.name)
    names.add(e.name)
  }
}
checkRegistry(railcars);checkRegistry(signals)
for(const sg of signals){
  if(![0,1,2].includes(sg.lane)||sg.power<=0)throw new Error('Invalid signal '+sg.name)
}
export function unclaimed(s){
  const own=new Set(s.signals.map(i=>i.id)),cands=signals.filter(i=>!own.has(i.id))
  const tr=cands.filter(i=>boss.includes(i));return s.kind==='BOSS'&&tr.length?tr:cands
}

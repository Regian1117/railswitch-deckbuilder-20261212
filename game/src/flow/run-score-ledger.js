export function scoreRun(s){
  const ents=[ln('Bosses',s.bosses,750),ln('Switches',s.switches,60),ln('Overdrives',s.overdrives,35)]
  const sc=ents.reduce((t,i)=>t+i.points,0),win=s.screen==='victory',rk=grade(win,sc)
  const pf=buildProfile(s),vr=divergence(s.previousBuild,pf),nxt=sc<5000?5000:6400
  return {
    score:sc,
    gap:Math.max(0,nxt-sc),
    entries:ents,
    rank:rk,
    profile:pf,
    variance:vr,
    win,
    act:Math.ceil(s.mile/10),
    derails:s.derails,
  }
}
import {buildProfile,divergence} from './seeded-run-draw-variance.js'
function ln(lb,cnt,rt){
  return {
    label:lb,
    count:cnt,
    rate:rt,
    points:cnt*rt,
  }
}
function grade(win,pts){
  if(!win)return 'B'
  if(pts>=6400)return 'S'
  if(pts>=5000)return 'A'
  return 'B'
}

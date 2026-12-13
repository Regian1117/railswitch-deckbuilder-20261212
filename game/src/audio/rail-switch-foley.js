export function chime(kind){
  if(!window.AudioContext)return
  ctx??=new window.AudioContext()
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  const start=ctx.currentTime
  const notes=scores[kind]||scores.click
  for(const note of notes){
    voice(ctx,start,note)
  }
}

function voice(context,start,note){
  const [hz,end,duration,volume,delay,type]=note
  const osc=context.createOscillator()
  const gain=context.createGain()
  const t=start+delay
  osc.type=type||'sine'
  osc.frequency.setValueAtTime(hz,t)
  osc.frequency.exponentialRampToValueAtTime(end,t+duration)
  gain.gain.setValueAtTime(.0001,t)
  gain.gain.exponentialRampToValueAtTime(volume,t+.004)
  gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
  osc.connect(gain)
  gain.connect(context.destination)
  osc.start(t)
  osc.stop(t+duration+.01)
  osc.onended=()=>{
    osc.disconnect()
    gain.disconnect()
  }
}

let ctx
const scores={
  click:[
    [760,710,.12,.045,0],
    [1140,1080,.14,.035,.012]
  ],
  snap:[
    [1490,320,.057,.06,0,'triangle'],
    [515,170,.09,.04,.019]
  ],
  lever:[
    [260,95,.13,.07,0,'triangle'],
    [1320,1270,.21,.04,.05],
    [1760,1710,.17,.055,.05]
  ],
  hit:[
    [114,31,.32,.13,0],
    [57,27,.25,.1,.014],
    [410,122,.16,.055,0,'triangle']
  ],
  turn:[
    [330,330,.23,.06,0],
    [495,495,.25,.05,.09]
  ],
  overdrive:[
    [140,37,.43,.14,0],
    [330,330,.48,.06,.02,'triangle'],
    [495,495,.5,.06,.06],
    [660,660,.52,.055,.1],
    [825,825,.49,.045,.14]
  ]
}

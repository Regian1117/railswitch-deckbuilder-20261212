export function resolvePlay(s, p, services) {
  if (p.error || s.phase !== 'PLAYER_ACT') return
  if (
    s.hand[p.i] !== p.c ||
    s.foes[p.target] !== p.e
  )
    return
  const {
    remember,
    routeAnchor,
    commitRoute,
    applyPlacement,
    applyHit,
    deal,
    remainingTarget,
    finishEncounter,
    clear,
  } = services
  remember(s, routeAnchor)
  commitRoute(s, p)
  consumeCost(s, p.quote)
  commitChain(s, p)
  applyPlacement(s, p)
  s.gold += p.gold
  grantGuard(s, p)
  applyHit(s, p)
  p.status = p.e.status || {}
  if (p.form.discount)
    s.discount = p.form.discount
  s.hand.splice(p.i, 1)
  scout(s, p.form.scry, p.lane)
  deal(s, p.draw)
  p.routing = routePlayed(s, p.c, p.form, deal)
  s.played.push({
    name: p.c.name,
    damage: p.damage,
    block: p.block,
    firstSide: p.firstSide,
    dest: p.dest,
    overdrive: p.overdrive,
    ko: p.ko,
    lane: p.lane,
    target: p.target,
  })
  s.selected = -1
  s.msg = ''
  s.guard = false
  s.target = remainingTarget(s, p.target)
  finishEncounter(s, clear)
  return p
}

import { consumeCost } from './energy-cost-rules.js'

import { commitChain } from './overdrive-chain-math.js'

import { grantGuard } from './block-and-guard-rules.js'

import { scout } from './scry-and-track-peek.js'

import { routePlayed } from './exhaust-and-shunt-rules.js'

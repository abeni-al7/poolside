// What the numbers mean: each finding carries the number that shows it and a fix.
// "over": Postgres will refuse connections. "broken": a feature stops working. "wait": requests queue for a connection.
// "waste" and "note": worth fixing.

import type { Budget, Scene } from './budget.ts'
import type { Feature, Setup } from './config.ts'

export type Level = 'over' | 'broken' | 'wait' | 'waste' | 'note'

export interface Finding {
  id: string
  level: Level
  title: string
  why: string
  fix: string
  line: number
  service?: string
}

const FEATURE_TEXT: Record<Feature, string> = {
  listen: 'LISTEN/NOTIFY',
  set: 'session SET commands',
  advisory_locks: 'session advisory locks',
  prepared_statements: 'named prepared statements',
  temp_tables: 'temporary tables',
}

const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`

export function findings(setup: Setup, b: Budget): Finding[] {
  const out: Finding[] = []
  const dbLine = setup.line(['database', 'max_connections']) || 1

  // Over the limit, worst scene first.
  const scenes: [Scene, string][] = [
    ['now', 'right now'],
    ['peak', 'at the autoscale maximum'],
    ['deploy', `while ${b.deploying} deploys at the autoscale maximum`],
  ]
  const firstOver = scenes.find(([sc]) => b.total[sc] > b.limit)
  if (firstOver) {
    const [sc, when] = firstOver
    const top = [...b.services].filter((x) => !x.service.viaBouncer).sort((x, y) => y.conns[sc] - x.conns[sc])[0]
    out.push({
      id: `over-${sc}`,
      level: 'over',
      title: `${b.total[sc]} connections ${when}, ${b.total[sc] - b.limit} more than Postgres allows`,
      why: `Postgres accepts ${b.limit} (max_connections ${b.db.maxConnections} minus ${b.db.reserved} reserved). New connections past that fail with "sorry, too many clients already", usually during the traffic spike that caused the scale-up.${sc !== 'deploy' && b.total.deploy > b.total[sc] ? ` A deploy of ${b.deploying} at the maximum needs ${b.total.deploy}.` : ''}`,
      fix: top ? `Shrink the largest pools (${top.service.name} opens ${top.conns[sc]}), lower max_instances, or put PgBouncer in transaction mode in front.` : 'Lower the PgBouncer server pool.',
      line: top?.service.line ?? dbLine,
      service: top?.service.name,
    })
  } else {
    const tight = scenes.find(([sc]) => b.total[sc] > b.budget)
    if (tight)
      out.push({
        id: `headroom-${tight[0]}`,
        level: 'note',
        title: `Only ${b.limit - b.total[tight[0]]} connections spare ${tight[1]}`,
        why: `You asked to keep ${b.db.headroom} free for migrations, consoles and monitoring. A migration that opens a few connections during a deploy would push Postgres to its limit.`,
        fix: 'Trim pools or autoscale ceilings until the headroom holds in every scene.',
        line: setup.line(['database', 'headroom']) || dbLine,
      })
  }

  for (const x of b.services) {
    const s = x.service
    if (s.pool > s.threads)
      out.push({
        id: `idle-${s.name}`,
        level: 'waste',
        title: `${s.name}: pool of ${s.pool}, but only ${plural(s.threads, 'thread')} per process`,
        why: `At most ${s.threads} can be busy at once, so ${s.pool - s.threads} per process sit idle. Across the autoscale maximum that is ${(s.pool - s.threads) * s.processes * s.maxInstances} connections Postgres keeps open for nothing.`,
        fix: `Set the pool to ${s.threads}.`,
        line: s.line,
        service: s.name,
      })
    if (x.load.waitChance >= 0.05 || !Number.isFinite(x.load.waitMs))
      out.push({
        id: `wait-${s.name}`,
        level: 'wait',
        title: Number.isFinite(x.load.waitMs) ? `${s.name}: ${Math.round(x.load.waitChance * 100)}% of requests wait for a connection` : `${s.name}: the pool cannot keep up`,
        why: Number.isFinite(x.load.waitMs)
          ? `Each process pool is busy ${(x.load.busy).toFixed(1)} connections on average out of ${x.usable}. Requests that wait add about ${x.load.waitMs.toFixed(1)} ms on average, and much more at the tail.`
          : `Each process needs ${x.load.busy.toFixed(1)} connections busy on average and has ${x.usable}. The queue grows until requests time out.`,
        fix: x.needed > s.threads ? `A pool of ${x.needed} per process keeps waits under 1%, but only ${plural(s.threads, 'thread')} can use it: add processes or instances, or cut the time each request holds a connection.` : `Raise the pool to ${x.needed} per process, which keeps waits under 1%.`,
        line: s.line,
        service: s.name,
      })
    if (s.viaBouncer && setup.bouncer?.mode === 'transaction' && s.uses.length)
      out.push({
        id: `session-${s.name}`,
        level: 'broken',
        title: `${s.name} uses ${s.uses.map((f) => FEATURE_TEXT[f]).join(', ')} through a transaction-mode pooler`,
        why: 'In transaction mode each transaction can run on a different server connection, so state kept on the session is lost or lands on another client. LISTEN never receives notifications; SET and advisory locks leak between clients.',
        fix: s.uses.length === 1 && s.uses[0] === 'prepared_statements' ? 'Use PgBouncer 1.21 or later with max_prepared_statements set, or disable named prepared statements in the driver.' : `Connect ${s.name} to Postgres directly (via_pgbouncer: false) and count its pool in the budget.`,
        line: s.line,
        service: s.name,
      })
  }

  if (setup.bouncer && b.bouncer) {
    const direct = b.services.filter((x) => !x.service.viaBouncer).reduce((n, x) => n + x.conns.peak, 0)
    if (b.bouncer.server + direct > b.limit && !firstOver)
      out.push({
        id: 'bouncer-server',
        level: 'over',
        title: `PgBouncer can open ${b.bouncer.server} server connections`,
        why: `Together with ${direct} direct connections that is more than the ${b.limit} Postgres accepts.`,
        fix: 'Lower pool_size, or the number of users it connects as.',
        line: setup.line(['pgbouncer', 'pool_size']) || 1,
      })
    if (setup.bouncer.mode === 'session' && b.bouncer.clients.peak > b.bouncer.server)
      out.push({
        id: 'bouncer-session',
        level: 'wait',
        title: `Session mode holds ${b.bouncer.clients.peak} clients on ${b.bouncer.server} server connections`,
        why: 'A session-mode client keeps its server connection until it disconnects, and application pools never disconnect. Clients past the server pool wait for one that never frees up.',
        fix: 'Use transaction mode, or make the server pool at least as large as the clients.',
        line: setup.line(['pgbouncer', 'mode']) || 1,
      })
  }

  const rank = { over: 0, broken: 1, wait: 2, waste: 3, note: 4 }
  return out.sort((a, c) => rank[a.level] - rank[c.level] || a.line - c.line)
}

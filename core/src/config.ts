// The setup file: one Postgres database, an optional PgBouncer, and the services that connect.
//
// database:
//   max_connections: 100
//   reserved: 3              # superuser_reserved_connections
//   headroom: 10             # kept free for migrations, consoles and monitoring
// pgbouncer:                 # optional
//   mode: transaction        # session | transaction
//   pool_size: 40            # server connections per database and user pair
//   users: 1                 # distinct database users going through it
// services:
//   - name: api
//     instances: 4           # running now
//     max_instances: 12      # autoscale ceiling
//     surge: 25%             # extra instances during a rolling deploy (count or percent)
//     processes: 2           # per instance
//     threads: 8             # per process, that can hold a connection at once
//     pool: 10               # per process
//     rps: 300               # requests per second across the service
//     hold_ms: 12            # time a request holds a connection
//     via_pgbouncer: true    # defaults to true when there is a pgbouncer
//     uses: [listen]         # session features: listen, set, advisory_locks, prepared_statements

import { LineCounter, parseDocument, type Node } from 'yaml'

export const INPUT_LIMIT = 100_000
export const SESSION_FEATURES = ['listen', 'set', 'advisory_locks', 'prepared_statements', 'temp_tables'] as const
export type Feature = (typeof SESSION_FEATURES)[number]

export interface Database {
  maxConnections: number
  reserved: number
  headroom: number
}

export interface Bouncer {
  mode: 'session' | 'transaction'
  poolSize: number
  users: number
}

export interface Service {
  name: string
  instances: number
  maxInstances: number
  surge: number
  processes: number
  threads: number
  pool: number
  rps: number
  holdMs: number
  viaBouncer: boolean
  uses: Feature[]
  line: number
}

export interface Problem {
  line: number
  message: string
}

export interface Setup {
  db: Database | null
  bouncer: Bouncer | null
  services: Service[]
  problems: Problem[]
  line: (path: (string | number)[]) => number
}

const int = (v: unknown, fallback: number, min = 0, max = 1_000_000) => {
  const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback
}
const num = (v: unknown, fallback: number) => {
  const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN
  return Number.isFinite(n) && n >= 0 ? n : fallback
}

/** "25%" of the ceiling, or a plain count; at least 1 when anything is given. */
export function surgeOf(v: unknown, max: number): number {
  if (typeof v === 'string' && v.trim().endsWith('%')) return Math.ceil((max * num(v.trim().slice(0, -1), 25)) / 100)
  if (v === undefined || v === null) return Math.ceil(max * 0.25)
  return int(v, 1)
}

export function readSetup(text: string): Setup {
  const counter = new LineCounter()
  const none: Setup = { db: null, bouncer: null, services: [], problems: [], line: () => 0 }
  if (!text.trim()) return none
  if (text.length > INPUT_LIMIT) return { ...none, problems: [{ line: 1, message: `The setup is over ${INPUT_LIMIT / 1000} KB.` }] }
  const doc = parseDocument(text, { lineCounter: counter, uniqueKeys: false })
  const problems: Problem[] = doc.errors.map((e) => ({ line: counter.linePos(e.pos[0]).line, message: e.message.split('\n')[0]! }))
  const line = (path: (string | number)[]) => {
    const n = doc.getIn(path, true) as Node | undefined
    const parent = doc.getIn(path.slice(0, -1), true) as Node | undefined
    const at = n?.range?.[0] ?? parent?.range?.[0]
    return at === undefined ? 0 : counter.linePos(at).line
  }
  if (problems.length) return { ...none, problems, line }
  const root = doc.toJS() as Record<string, unknown> | null
  if (!root || typeof root !== 'object') return { ...none, problems: [{ line: 1, message: 'Expected database:, services: and an optional pgbouncer: section.' }], line }

  const d = root.database as Record<string, unknown> | undefined
  let db: Database | null = null
  if (!d || typeof d !== 'object') problems.push({ line: 1, message: 'There is no database: section.' })
  else {
    db = { maxConnections: int(d.max_connections, 100, 1), reserved: int(d.reserved, 3), headroom: int(d.headroom, 0) }
    if (db.reserved + db.headroom >= db.maxConnections) problems.push({ line: line(['database', 'reserved']), message: 'Reserved and headroom together leave no connections for services.' })
  }

  const b = root.pgbouncer as Record<string, unknown> | undefined
  const bouncer: Bouncer | null = b && typeof b === 'object' ? { mode: b.mode === 'session' ? 'session' : 'transaction', poolSize: int(b.pool_size, 20, 1), users: int(b.users, 1, 1, 1000) } : null

  const services: Service[] = []
  const ss = root.services
  if (!Array.isArray(ss) || !ss.length) problems.push({ line: line(['services']) || 1, message: 'There are no services.' })
  else
    ss.slice(0, 40).forEach((s: Record<string, unknown>, i) => {
      const at = line(['services', i])
      if (!s || typeof s !== 'object') return problems.push({ line: at, message: `Service ${i + 1} is not a mapping.` })
      const instances = int(s.instances, 1, 0, 10_000)
      const maxInstances = Math.max(instances, int(s.max_instances, instances, 0, 10_000))
      const processes = int(s.processes, 1, 1, 1000)
      const uses = (Array.isArray(s.uses) ? s.uses : []).map(String).filter((f): f is Feature => (SESSION_FEATURES as readonly string[]).includes(f))
      services.push({
        name: typeof s.name === 'string' && s.name ? s.name : `service ${i + 1}`,
        instances,
        maxInstances,
        surge: surgeOf(s.surge, maxInstances),
        processes,
        threads: int(s.threads, 1, 1, 100_000),
        pool: int(s.pool, 10, 0, 100_000),
        rps: num(s.rps, 0),
        holdMs: num(s.hold_ms, 0),
        viaBouncer: bouncer !== null && s.via_pgbouncer !== false,
        uses,
        line: at,
      })
    })
  return { db, bouncer, services, problems, line }
}

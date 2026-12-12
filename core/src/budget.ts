// How many connections each service opens in each situation, what reaches Postgres, and how busy each pool is.

import type { Database, Service, Setup } from './config.ts'
import { poolLoad, smallestPool, type PoolLoad } from './queue.ts'

export type Scene = 'now' | 'peak' | 'deploy'

export const SCENE_TEXT: Record<Scene, string> = {
  now: 'Running now',
  peak: 'At autoscale maximum',
  deploy: 'Deploying at maximum',
}

export interface ServiceBudget {
  service: Service
  /** Client connections the service opens in each scene. */
  conns: Record<Scene, number>
  /** Connections that can ever be busy at once per process: the smaller of pool and threads. */
  usable: number
  /** Load on one process's pool at the current instance count. */
  load: PoolLoad
  /** Smallest pool per process where under 1% of requests wait. */
  needed: number
}

export interface Budget {
  db: Database
  /** max_connections minus reserved superuser slots. */
  limit: number
  /** What services may use after headroom. */
  budget: number
  services: ServiceBudget[]
  /** Connections reaching Postgres in each scene. */
  total: Record<Scene, number>
  /** PgBouncer's server side: the most it opens, and the client connections it holds in each scene. */
  bouncer: { server: number; clients: Record<Scene, number> } | null
  /** In each scene, the service whose deploy is the worst case. */
  deploying: string
}

export function budget(setup: Setup): Budget | null {
  const db = setup.db
  if (!db || !setup.services.length) return null
  const services = setup.services.map((s): ServiceBudget => {
    const per = s.pool * s.processes
    const pools = Math.max(1, s.instances * s.processes)
    const usable = Math.min(s.pool, s.threads)
    const rpsPerPool = s.instances > 0 ? s.rps / pools : 0
    return {
      service: s,
      conns: { now: per * s.instances, peak: per * s.maxInstances, deploy: per * s.maxInstances },
      usable,
      load: poolLoad(usable, rpsPerPool, s.holdMs),
      needed: smallestPool(rpsPerPool, s.holdMs),
    }
  })

  // A rolling deploy adds surge instances to one service at a time: the worst case is the one that adds most.
  let worst = services[0]!
  for (const b of services) if (b.service.surge * b.service.pool * b.service.processes > worst.service.surge * worst.service.pool * worst.service.processes) worst = b
  worst.conns.deploy += worst.service.surge * worst.service.pool * worst.service.processes

  const scenes: Scene[] = ['now', 'peak', 'deploy']
  const direct = (sc: Scene) => services.filter((b) => !b.service.viaBouncer).reduce((n, b) => n + b.conns[sc], 0)
  const viaClients = (sc: Scene) => services.filter((b) => b.service.viaBouncer).reduce((n, b) => n + b.conns[sc], 0)
  let bouncer: Budget['bouncer'] = null
  const total = {} as Record<Scene, number>
  if (setup.bouncer && services.some((b) => b.service.viaBouncer)) {
    const server = setup.bouncer.poolSize * setup.bouncer.users
    const clients = { now: viaClients('now'), peak: viaClients('peak'), deploy: viaClients('deploy') }
    bouncer = { server, clients }
    // In session mode each client holds a server connection for its whole life, up to the server pool.
    for (const sc of scenes) total[sc] = direct(sc) + (setup.bouncer.mode === 'session' ? Math.min(server, clients[sc]) : server)
  } else for (const sc of scenes) total[sc] = direct(sc) + viaClients(sc)

  const limit = db.maxConnections - db.reserved
  return { db, limit, budget: Math.max(0, limit - db.headroom), services, total, bouncer, deploying: worst.service.name }
}

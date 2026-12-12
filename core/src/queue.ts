// Little's law and the Erlang C model for one pool: requests arrive at random, each holds a
// connection for about the same time, and a request that finds every connection busy waits.

export interface PoolLoad {
  /** Average connections in use (offered load, in erlangs). */
  busy: number
  /** Share of the pool in use on average. */
  utilization: number
  /** Chance a request has to wait for a connection; 1 when the pool cannot keep up. */
  waitChance: number
  /** Average wait in milliseconds across all requests; Infinity when the queue grows without bound. */
  waitMs: number
}

/** Erlang C: probability of waiting with c servers and offered load a (erlangs). */
export function erlangC(c: number, a: number): number {
  if (a <= 0) return 0
  if (c <= 0 || a >= c) return 1
  // Erlang B by recurrence, which stays stable for large c, then convert to C.
  let b = 1
  for (let k = 1; k <= c; k++) b = (a * b) / (k + a * b)
  return b / (1 - (a / c) * (1 - b))
}

/** Load on one pool of c connections serving rps requests a second, each holding one for holdMs. */
export function poolLoad(c: number, rps: number, holdMs: number): PoolLoad {
  const s = holdMs / 1000
  const busy = rps * s
  if (busy === 0) return { busy: 0, utilization: 0, waitChance: 0, waitMs: 0 }
  if (c <= 0 || busy >= c) return { busy, utilization: c > 0 ? busy / c : Infinity, waitChance: 1, waitMs: Infinity }
  const p = erlangC(c, busy)
  return { busy, utilization: busy / c, waitChance: p, waitMs: ((p * s) / (c - busy)) * 1000 }
}

/** The smallest pool where fewer than `target` of requests wait. */
export function smallestPool(rps: number, holdMs: number, target = 0.01, cap = 10_000): number {
  const busy = (rps * holdMs) / 1000
  if (busy === 0) return 1
  for (let c = Math.max(1, Math.floor(busy)); c <= cap; c++) if (erlangC(c, busy) < target) return c
  return cap
}

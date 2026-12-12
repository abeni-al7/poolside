import type { Budget, Scene } from '@poolside/core'

export type SeatKind = 'booked' | 'free' | 'headroom' | 'house'

export interface Seat {
  kind: SeatKind
  /** Index into blocks for booked seats. */
  block: number
  /** A booked seat inside the headroom kept free. */
  intoHeadroom: boolean
}

export interface Block {
  name: string
  count: number
  pooler: boolean
}

export interface House {
  unit: number
  seats: Seat[]
  blocks: Block[]
  overbooked: number
  booked: number
  /** Block index of each ticket that found no seat, in booking order. */
  outside: number[]
}

const MAX_SEATS = 600

/** The seating plan for one scene: bookings fill seats in order, house seats sit at the back. */
export function house(b: Budget, scene: Scene): House {
  const blocks: Block[] = b.services.filter((x) => !x.service.viaBouncer).map((x) => ({ name: x.service.name, count: x.conns[scene], pooler: false }))
  if (b.bouncer) blocks.push({ name: 'PgBouncer', count: b.total[scene] - blocks.reduce((n, x) => n + x.count, 0), pooler: true })
  const unit = Math.max(1, Math.ceil(b.db.maxConnections / MAX_SEATS))
  const total = Math.ceil(b.db.maxConnections / unit)
  const limitSeats = Math.floor(b.limit / unit)
  const budgetSeats = Math.floor(b.budget / unit)
  const seats: Seat[] = []
  const outside: number[] = []
  let i = 0
  blocks.forEach((bl, k) => {
    for (let n = 0; n < Math.round(bl.count / unit); n++) {
      if (i < limitSeats) seats.push({ kind: 'booked', block: k, intoHeadroom: i >= budgetSeats })
      else outside.push(k)
      i++
    }
  })
  const bookedSeats = i
  for (let s = seats.length; s < total; s++) seats.push({ kind: s >= limitSeats ? 'house' : s >= budgetSeats ? 'headroom' : 'free', block: -1, intoHeadroom: false })
  return { unit, seats, blocks, overbooked: Math.max(0, b.total[scene] - b.limit), booked: Math.min(bookedSeats, limitSeats), outside }
}

export const LEVEL_WORD = { over: 'Postgres refuses', broken: 'Breaks a feature', wait: 'Requests wait', waste: 'Idle connections', note: 'Worth knowing' } as const

export const pct = (x: number) => (x >= 0.995 ? '100%' : x < 0.001 ? '0%' : `${(x * 100).toFixed(x < 0.1 ? 1 : 0)}%`)

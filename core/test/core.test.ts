import { describe, expect, it } from 'vitest'
import { EXAMPLES, analyze, erlangC, fromFragment, poolLoad, readSetup, smallestPool, surgeOf, toFragment } from '../src/index.ts'

const ex = (id: string) => analyze(EXAMPLES.find((e) => e.id === id)!.text)

describe('queueing', () => {
  it('matches known Erlang C values', () => {
    expect(erlangC(1, 0.5)).toBeCloseTo(0.5, 6)
    expect(erlangC(2, 1)).toBeCloseTo(1 / 3, 6)
    expect(erlangC(10, 8)).toBeCloseTo(0.4092, 3)
  })

  it('applies Little’s law and reports an overloaded pool as unbounded', () => {
    expect(poolLoad(4, 100, 20).busy).toBeCloseTo(2, 6)
    expect(poolLoad(2, 300, 10).waitMs).toBe(Infinity)
    expect(poolLoad(4, 0, 20).waitChance).toBe(0)
  })

  it('finds the smallest pool under the wait target', () => {
    const c = smallestPool(200, 9)
    expect(erlangC(c, 1.8)).toBeLessThan(0.01)
    expect(erlangC(c - 1, 1.8)).toBeGreaterThanOrEqual(0.01)
  })
})

describe('the budget', () => {
  it('adds pools across processes and instances, and one service’s deploy surge', () => {
    const b = ex('shop').budget!
    expect(b.limit).toBe(197)
    expect(b.total).toEqual({ now: 108, peak: 276, deploy: 324 })
    expect(b.deploying).toBe('api')
  })

  it('counts only the server pool behind a transaction-mode PgBouncer', () => {
    const b = ex('bouncer').budget!
    expect(b.total).toEqual({ now: 60, peak: 60, deploy: 60 })
    expect(b.bouncer!.clients.peak).toBe(212)
  })

  it('reads surge as a count or a percent of the ceiling', () => {
    expect(surgeOf('25%', 12)).toBe(3)
    expect(surgeOf(2, 12)).toBe(2)
    expect(surgeOf(undefined, 4)).toBe(1)
  })
})

describe('findings', () => {
  it('shop: over at peak with the deploy number, and an idle worker pool', () => {
    const f = ex('shop').findings
    expect(f[0]!.id).toBe('over-peak')
    expect(f[0]!.why).toContain('needs 324')
    expect(f.find((x) => x.id === 'idle-worker')!.title).toBe('worker: pool of 20, but only 4 threads per process')
  })

  it('bouncer: transaction mode breaks LISTEN', () => {
    const r = ex('bouncer')
    expect(r.findings.map((f) => f.id)).toEqual(['session-reports'])
    expect(r.verdict).toBe('broken')
  })

  it('starved: requests queue, with the pool size that fixes it', () => {
    const f = ex('starved').findings.find((x) => x.id === 'wait-checkout')!
    expect(f.level).toBe('wait')
    expect(f.fix).toMatch(/Raise the pool to \d+ per process/)
  })

  it('fits: nothing to report', () => {
    expect(ex('fits').verdict).toBe('fits')
  })
})

describe('input', () => {
  it('reports a missing database and services with lines', () => {
    expect(readSetup('services: []\n').problems.map((p) => p.message)).toEqual(['There is no database: section.', 'There are no services.'])
    expect(analyze('').verdict).toBe('empty')
  })

  it('round-trips through a link', async () => {
    const text = EXAMPLES[0]!.text
    expect(await fromFragment('#' + (await toFragment({ text })))).toEqual({ text })
  })
})

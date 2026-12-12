import { describe, expect, it } from 'vitest'
import { EXAMPLES, analyze } from '@poolside/core'
import { buildPrompt, citations } from '../src/lib/explain.ts'
import { house } from '../src/lib/view.ts'

const shop = analyze(EXAMPLES[0]!.text)

describe('the house', () => {
  it('seats bookings up to the limit and puts the rest outside, by service', () => {
    const h = house(shop.budget!, 'deploy')
    expect(h.seats.length).toBe(200)
    expect(h.seats.filter((s) => s.kind === 'house').length).toBe(3)
    expect(h.booked).toBe(197)
    expect(h.outside.length).toBe(127)
    expect(new Set(h.outside)).toEqual(new Set([0, 1, 2]))
  })

  it('keeps headroom seats free when the bookings fit', () => {
    const h = house(shop.budget!, 'now')
    expect(h.seats.filter((s) => s.kind === 'headroom').length).toBe(10)
    expect(h.outside).toEqual([])
  })

  it('draws one PgBouncer block for everything behind it', () => {
    const b = analyze(EXAMPLES[1]!.text).budget!
    expect(house(b, 'peak').blocks).toEqual([{ name: 'PgBouncer', count: 60, pooler: true }])
  })
})

describe('explain', () => {
  it('sends numbers and findings, not the setup', () => {
    const p = buildPrompt(shop)
    expect(p).toContain('F1 (over)')
    expect(p).not.toContain('max_instances')
  })

  it('separates real citations from invented ones', () => {
    expect(citations('[F2] and F7', shop.findings.length)).toEqual({ known: [2], unknown: [7] })
  })
})

// The Explain prompt: the computed numbers and the findings, numbered so the answer can cite them.

import { SCENE_TEXT, VERDICT_TEXT, type Report } from '@poolside/core'

export function buildPrompt(r: Report): string {
  const b = r.budget!
  const lines = ['You are helping an engineer size Postgres connection pools.', `Verdict: ${VERDICT_TEXT[r.verdict].title}.`, `Postgres accepts ${b.limit} connections; ${b.db.headroom} are meant to stay free.`]
  for (const sc of ['now', 'peak', 'deploy'] as const) lines.push(`${SCENE_TEXT[sc]}: ${b.total[sc]} connections.`)
  for (const x of b.services) lines.push(`Service ${x.service.name}: pool ${x.service.pool} per process, ${x.service.threads} threads, ${x.conns.now} now, ${x.conns.peak} at max; ${x.load.busy.toFixed(1)} busy per pool; ${(x.load.waitChance * 100).toFixed(1)}% of requests wait; needs ${x.needed}.`)
  lines.push('Findings (F number, level, what):')
  r.findings.forEach((f, i) => lines.push(`F${i + 1} (${f.level}) ${f.title}. ${f.why}`))
  lines.push('', 'In plain English, under 160 words:', '1. Whether Postgres will refuse connections and when, and which pools waste or starve, citing findings as [F1], [F2].', '2. The smallest set of changes that fixes it.', 'Cite only findings that exist. No headings, no bold.')
  return lines.join('\n')
}

export function citations(text: string, count: number): { known: number[]; unknown: number[] } {
  const seen = new Set<number>()
  for (const m of text.matchAll(/\bF(\d{1,3})\b/g)) seen.add(Number(m[1]))
  const all = [...seen].sort((a, b) => a - b)
  return { known: all.filter((n) => n >= 1 && n <= count), unknown: all.filter((n) => n < 1 || n > count) }
}

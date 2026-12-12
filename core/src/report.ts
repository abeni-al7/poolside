// The budget, the findings and a verdict for one setup.

import { budget, SCENE_TEXT, type Budget } from './budget.ts'
import { readSetup, type Problem, type Setup } from './config.ts'
import { findings, type Finding } from './findings.ts'

export type Verdict = 'empty' | 'over' | 'broken' | 'strained' | 'fits'

export interface Report {
  setup: Setup
  budget: Budget | null
  findings: Finding[]
  problems: Problem[]
  verdict: Verdict
}

export const VERDICT_TEXT: Record<Verdict, { title: string; line: string }> = {
  empty: { title: 'Describe the database and its services', line: 'Write max_connections and the services that connect, or open an example.' },
  over: { title: 'Postgres will refuse connections', line: 'In at least one situation the services open more connections than the database accepts.' },
  broken: { title: 'It fits, but the pooler breaks a feature', line: 'The connections fit, and a service relies on session state that a transaction-mode pooler does not keep.' },
  strained: { title: 'It fits, with problems', line: 'Postgres has room, but some pools make requests wait or hold connections nothing uses.' },
  fits: { title: 'Every pool fits and keeps up', line: 'The total stays under the limit in every situation, and no pool makes requests wait.' },
}

export function analyze(text: string): Report {
  const setup = readSetup(text)
  const b = setup.problems.length ? null : budget(setup)
  const fs = b ? findings(setup, b) : []
  const verdict: Verdict = !b ? 'empty' : fs.some((f) => f.level === 'over') ? 'over' : fs.some((f) => f.level === 'broken') ? 'broken' : fs.some((f) => f.level === 'wait' || f.level === 'waste') ? 'strained' : 'fits'
  return { setup, budget: b, findings: fs, problems: setup.problems, verdict }
}

export function textReport(r: Report): string {
  const v = VERDICT_TEXT[r.verdict]
  const out = [v.title.toUpperCase(), v.line, '']
  for (const p of r.problems) out.push(`line ${p.line}: ${p.message}`)
  const b = r.budget
  if (b) {
    out.push(`Postgres accepts ${b.limit} (${b.budget} after headroom).`)
    for (const sc of ['now', 'peak', 'deploy'] as const) out.push(`  ${SCENE_TEXT[sc].padEnd(24)} ${String(b.total[sc]).padStart(5)}${b.total[sc] > b.limit ? '  OVER' : ''}`)
    out.push('')
    for (const x of b.services)
      out.push(`${x.service.name}: ${x.conns.now} now, ${x.conns.peak} at peak${x.service.viaBouncer ? ' (through PgBouncer)' : ''}; pool ${x.service.pool}, busy ${x.load.busy.toFixed(1)}, ${(x.load.waitChance * 100).toFixed(1)}% wait`)
  }
  if (r.findings.length) out.push('')
  for (const f of r.findings) out.push(`[${f.level}] line ${f.line}: ${f.title}. ${f.why} Fix: ${f.fix}`)
  return out.join('\n') + '\n'
}

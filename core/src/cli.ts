#!/usr/bin/env node
// poolside check <setup.yaml> [--format text|json] [--fail-on over|strained|never]

import { readFileSync } from 'node:fs'
import { analyze, textReport } from './index.ts'

const USAGE = 'usage: poolside check <setup.yaml> [--format text|json] [--fail-on over|strained|never]'

function main(argv: string[]): number {
  const [cmd, file, ...rest] = argv
  const opts: Record<string, string> = {}
  for (let i = 0; i < rest.length; i += 2) {
    if (!rest[i]?.startsWith('--') || rest[i + 1] === undefined) return usage()
    opts[rest[i]!.slice(2)] = rest[i + 1]!
  }
  if (cmd !== 'check' || !file) return usage()
  const failOn = opts['fail-on'] ?? 'over'
  if (!['over', 'strained', 'never'].includes(failOn)) return usage()
  const r = analyze(readFileSync(file === '-' ? 0 : file, 'utf8'))
  if (opts.format === 'json') console.log(JSON.stringify({ verdict: r.verdict, problems: r.problems, totals: r.budget?.total, limit: r.budget?.limit, findings: r.findings }, null, 2))
  else process.stdout.write(textReport(r))
  if (r.verdict === 'empty') return 2
  if (failOn === 'never') return 0
  return r.verdict === 'over' || r.verdict === 'broken' || (failOn === 'strained' && r.verdict === 'strained') ? 1 : 0
}

function usage(): number {
  console.error(USAGE)
  return 2
}

process.exitCode = main(process.argv.slice(2))

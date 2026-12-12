import { VERDICT_TEXT, type Report } from '@poolside/core'

const SIGN = { empty: '', over: 'Overbooked', broken: 'Broken', strained: 'Strained', fits: 'Seated' } as const

export function VerdictBand({ report }: { report: Report }) {
  const v = VERDICT_TEXT[report.verdict]
  const b = report.budget!
  const facts: [string, string, boolean][] = [
    ['Seats Postgres accepts', String(b.limit), false],
    ['Most taken at once', String(Math.max(b.total.now, b.total.peak, b.total.deploy)), b.total.deploy > b.limit || b.total.peak > b.limit],
    ['Findings', String(report.findings.length), false],
  ]
  return (
    <section className={`panel verdict is-${report.verdict}`} aria-labelledby="verdict-h">
      <div className="verdict-text">
        <p className="sign-word" aria-hidden="true">
          {SIGN[report.verdict]}
        </p>
        <h2 id="verdict-h">{v.title}</h2>
        <p>{v.line}</p>
      </div>
      <dl className="verdict-facts">
        {facts.map(([k, n, hot]) => (
          <div key={k} className={hot ? 'has-over' : ''}>
            <dd>{n}</dd>
            <dt>{k}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}

import type { Budget } from '@poolside/core'
import { pct } from '../lib/view.ts'

export function Services({ budget }: { budget: Budget }) {
  // Same colour numbering as the house: services behind PgBouncer share the pooler's block.
  const direct = budget.services.filter((x) => !x.service.viaBouncer).map((x) => x.service.name)
  return (
    <section className="panel" id="services" aria-labelledby="services-h">
      <h2 id="services-h" className="panel-title">
        Services
      </h2>
      <p className="panel-intro">Connections each one opens, and how hard each process’s pool works at today’s traffic.</p>
      <div className="table-scroll">
        <table className="services">
          <thead>
            <tr>
              <th scope="col">Service</th>
              <th scope="col" className="num">Pool per process</th>
              <th scope="col" className="num">Pool it needs</th>
              <th scope="col" className="num">Now</th>
              <th scope="col" className="num">At max</th>
              <th scope="col" className="num">Deploying</th>
              <th scope="col" className="num">Busy on average</th>
              <th scope="col" className="num">Requests that wait</th>
            </tr>
          </thead>
          <tbody>
            {budget.services.map((x) => {
              const k = direct.indexOf(x.service.name)
              const s = x.service
              const waits = x.load.waitChance >= 0.05 || !Number.isFinite(x.load.waitMs)
              return (
                <tr key={s.name}>
                  <th scope="row">
                    <span className={k < 0 ? 'swatch is-pooler' : `swatch b${k % 6}`} aria-hidden="true" />
                    <span className="mono">{s.name}</span>
                    {s.viaBouncer && <span className="via">via PgBouncer</span>}
                  </th>
                  <td className="num mono">
                    {s.pool}
                    <span className="of"> for {s.threads} {s.threads === 1 ? 'thread' : 'threads'}</span>
                  </td>
                  <td className={`num mono${x.needed > x.usable ? ' is-diff' : ''}`}>
                    {x.needed}
                    {x.needed > x.usable && <span className="of"> (has {x.usable})</span>}
                  </td>
                  <td className="num mono">{x.conns.now}</td>
                  <td className="num mono">{x.conns.peak}</td>
                  <td className="num mono">{x.conns.deploy}</td>
                  <td className="num mono">
                    {x.load.busy.toFixed(1)} <span className="of">of {x.usable}</span>
                  </td>
                  <td className={`num mono${waits ? ' is-wait' : ''}`}>
                    {Number.isFinite(x.load.waitMs) ? pct(x.load.waitChance) : 'all'}
                    {waits && <span className="of"> too many</span>}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

import { SCENE_TEXT, type Budget, type Scene } from '@poolside/core'
import { house } from '../lib/view.ts'

const COLS = 40
const STEP = 15
const SEAT = 12
const MARGIN = 44

export function HouseChart({ budget, scene, onScene }: { budget: Budget; scene: Scene; onScene: (s: Scene) => void }) {
  const h = house(budget, scene)
  const rows = Math.ceil(h.seats.length / COLS)
  const shown = h.outside.slice(0, COLS * 6)
  const overRows = Math.ceil(shown.length / COLS)
  const width = MARGIN + COLS * STEP
  const houseH = rows * STEP
  const wallGap = 20
  const height = houseH + (overRows ? wallGap + overRows * STEP + 4 : 4)
  const total = budget.total[scene]
  return (
    <section className="panel" id="house" aria-labelledby="house-h">
      <div className="panel-head">
        <h2 id="house-h" className="panel-title">
          The house
        </h2>
        <div className="coupons" role="radiogroup" aria-label="Situation">
          {(Object.keys(SCENE_TEXT) as Scene[]).map((s) => (
            <button key={s} type="button" role="radio" aria-checked={scene === s} className={`coupon${scene === s ? ' is-on' : ''}${budget.total[s] > budget.limit ? ' is-over' : ''}`} onClick={() => onScene(s)}>
              <span>{SCENE_TEXT[s]}</span>
              <strong className="mono">{budget.total[s]}</strong>
            </button>
          ))}
        </div>
      </div>
      <p className="panel-intro">
        One seat per connection Postgres accepts{h.unit > 1 ? ` (each seat here is ${h.unit})` : ''}. {total > budget.limit ? (
          <strong className="over-text">
            {total} connections for {budget.limit} seats: {h.overbooked} are refused.
          </strong>
        ) : (
          <>
            {total} of {budget.limit} seats taken, {budget.limit - total} free.
          </>
        )}
      </p>
      <div className="house-scroll">
        <svg className="house" viewBox={`0 0 ${width} ${height}`} width={width} role="img" aria-label={`${total} connections booked for ${budget.limit} seats${h.overbooked ? `, ${h.overbooked} overbooked` : ''}`}>
          {Array.from({ length: rows }, (_, r) => (
            <text key={r} className="row-n" x={MARGIN - 8} y={r * STEP + SEAT - 2} textAnchor="end">
              {r * COLS * h.unit + 1}
            </text>
          ))}
          {h.seats.map((s, i) => {
            const x = MARGIN + (i % COLS) * STEP
            const y = Math.floor(i / COLS) * STEP
            return <rect key={i} x={x + 0.5} y={y + 0.5} width={SEAT - 1} height={SEAT - 1} className={s.kind === 'booked' ? `seat b${s.block % 6}${h.blocks[s.block]?.pooler ? ' is-pooler' : ''}${s.intoHeadroom ? ' is-into' : ''}` : `seat is-${s.kind}`} />
          })}
          {overRows > 0 && (
            <>
              <line className="wall" x1={MARGIN} x2={width - 3} y1={houseH + wallGap / 2 - 2} y2={houseH + wallGap / 2 - 2} />
              <text className="row-n is-over" x={MARGIN - 8} y={houseH + wallGap + SEAT - 2} textAnchor="end">
                +{h.overbooked}
              </text>
              {shown.map((k, i) => (
                <rect key={`o${i}`} className={`seat is-over b${k % 6}${h.blocks[k]?.pooler ? ' is-pooler' : ''}`} x={MARGIN + (i % COLS) * STEP + 0.5} y={houseH + wallGap + Math.floor(i / COLS) * STEP + 0.5} width={SEAT - 1} height={SEAT - 1} />
              ))}
            </>
          )}
        </svg>
      </div>
      <ul className="legend">
        {h.blocks.map((bl, k) => (
          <li key={bl.name}>
            <span className={`swatch b${k % 6}${bl.pooler ? ' is-pooler' : ''}`} aria-hidden="true" />
            <span className="plate">{bl.name}</span>
            <span className="mono">{bl.count}</span>
          </li>
        ))}
        <li>
          <span className="swatch is-headroom" aria-hidden="true" />
          <span className="plate">Kept free</span>
          <span className="mono">{budget.db.headroom}</span>
        </li>
        <li>
          <span className="swatch is-house" aria-hidden="true" />
          <span className="plate">Superuser only</span>
          <span className="mono">{budget.db.reserved}</span>
        </li>
        {h.overbooked > 0 && (
          <li className="is-over">
            <span className="swatch is-over" aria-hidden="true" />
            <span className="plate">Refused</span>
            <span className="mono">{h.overbooked}</span>
          </li>
        )}
      </ul>
      {budget.bouncer && (
        <p className="pooler-note">
          Behind PgBouncer: <span className="mono">{budget.bouncer.clients[scene]}</span> client connections share at most <span className="mono">{budget.bouncer.server}</span> seats in the house.
        </p>
      )}
    </section>
  )
}

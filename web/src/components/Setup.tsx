import { forwardRef, useRef } from 'react'
import { INPUT_LIMIT, type Problem } from '@poolside/core'

export const SetupPanel = forwardRef<HTMLTextAreaElement, { value: string; problems: Problem[]; onChange: (v: string) => void; onLine: (line: number) => void }>(function SetupPanel({ value, problems, onChange, onLine }, ref) {
  const file = useRef<HTMLInputElement>(null)
  const read = async (f: File | undefined) => {
    if (!f || f.size > INPUT_LIMIT) return
    onChange(await f.text())
  }
  return (
    <section
      className="panel p-setup"
      aria-labelledby="setup-h"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault()
        void read(e.dataTransfer.files[0])
      }}
    >
      <h2 id="setup-h" className="panel-title">
        Setup
      </h2>
      <div className="panel-body">
        <label className="visually-hidden" htmlFor="setup-input">
          Setup
        </label>
        <textarea ref={ref} id="setup-input" className="code-input" spellCheck={false} autoCapitalize="off" autoCorrect="off" wrap="off" value={value} onChange={(e) => onChange(e.target.value)} aria-describedby="setup-hint" />
        <p id="setup-hint" className="hint">
          YAML with a <span className="mono">database:</span> section, an optional <span className="mono">pgbouncer:</span> and a <span className="mono">services:</span> list. Drop a file here or{' '}
          <button type="button" className="link-btn" onClick={() => file.current?.click()}>
            choose one
          </button>
          .
        </p>
        <input ref={file} type="file" accept=".yml,.yaml" hidden onChange={(e) => void read(e.target.files?.[0])} />
        {problems.length > 0 && (
          <ul className="problems" role="status" aria-label="Problems reading the setup">
            {problems.slice(0, 6).map((p, i) => (
              <li key={i}>
                <button type="button" className="line-btn mono" onClick={() => onLine(p.line)}>
                  line {p.line}
                </button>
                <span>{p.message}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
})

import { ChevronDown, FileText, Link2, MessageSquareText } from 'lucide-react'
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { EXAMPLES, analyze, fromFragment, type Scene } from '@poolside/core'
import { HouseChart } from './components/House.tsx'
import { Services } from './components/Services.tsx'
import { Findings } from './components/Findings.tsx'
import { ExplainPanel, SharePanel } from './components/Panels.tsx'
import { SetupPanel } from './components/Setup.tsx'
import { VerdictBand } from './components/Verdict.tsx'

const FIRST = EXAMPLES[0]!

function exampleFromUrl(): string | null {
  const id = new URLSearchParams(location.search).get('e')
  return EXAMPLES.some((e) => e.id === id) ? id : null
}

export function App() {
  const shared = location.hash.startsWith('#p=')
  const startId = exampleFromUrl() ?? (shared ? null : FIRST.id)
  const [text, setText] = useState(EXAMPLES.find((e) => e.id === startId)?.text ?? '')
  const [exampleId, setExampleId] = useState<string | null>(startId)
  const [scene, setScene] = useState<Scene>('deploy')
  const [lit, setLit] = useState<number | null>(null)
  const [tab, setTab] = useState<'share' | 'explain'>('share')
  const [menu, setMenu] = useState(false)
  const [loadError, setLoadError] = useState('')
  const tabsRef = useRef<HTMLElement>(null)
  const editor = useRef<HTMLTextAreaElement>(null)

  const deferred = useDeferredValue(text)
  const report = useMemo(() => analyze(deferred), [deferred])

  useEffect(() => {
    if (!shared) return
    void fromFragment(location.hash).then((v) => (v === null ? setLoadError('This link could not be read. It may have been cut short when it was copied.') : setText(v.text)))
  }, [shared])

  useEffect(() => {
    if (!menu) return
    const close = (e: MouseEvent) => !(e.target as Element).closest('.menu-wrap') && setMenu(false)
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [menu])

  const edit = (v: string) => {
    setText(v)
    setExampleId(null)
    setLit(null)
  }

  const openExample = (id: string) => {
    const e = EXAMPLES.find((x) => x.id === id)!
    setText(e.text)
    setExampleId(id)
    setLit(null)
    setMenu(false)
    history.replaceState(null, '', `/?e=${id}`)
  }

  const cite = useCallback((n: number) => {
    setLit(n)
    requestAnimationFrame(() => document.getElementById(`finding-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
  }, [])

  const goToLine = (line: number) => {
    const el = editor.current
    if (!el) return
    const lines = el.value.split('\n')
    const start = lines.slice(0, line - 1).reduce((n, l) => n + l.length + 1, 0)
    el.focus({ preventScroll: true })
    el.setSelectionRange(start, start + (lines[line - 1]?.length ?? 0))
    el.scrollTop = Math.max(0, (line - 4) * parseFloat(getComputedStyle(el).lineHeight))
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const openTab = (t: 'share' | 'explain') => {
    setTab(t)
    tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const example = EXAMPLES.find((e) => e.id === exampleId)
  const has = report.verdict !== 'empty'

  return (
    <div className="app">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="Poolside home">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="3" width="5" height="5" fill="currentColor" />
            <rect x="9.5" y="3" width="5" height="5" fill="currentColor" />
            <rect x="17" y="3" width="5" height="5" fill="currentColor" />
            <rect x="2" y="10.5" width="5" height="5" fill="currentColor" />
            <rect x="9.5" y="10.5" width="5" height="5" fill="currentColor" />
            <rect x="17" y="10.5" width="5" height="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M2 20.5 H22" stroke="currentColor" strokeWidth="1.8" />
          </svg>
          Poolside
        </a>
        <p className="tagline">See whether your connection pools fit in Postgres</p>
        <nav className="topbar-actions" aria-label="Page actions">
          <div className="menu-wrap">
            <button type="button" className="btn btn-bar" aria-expanded={menu} aria-haspopup="true" onClick={() => setMenu((m) => !m)}>
              Examples <ChevronDown size={16} aria-hidden="true" />
            </button>
            {menu && (
              <ul className="menu" onKeyDown={(e) => e.key === 'Escape' && setMenu(false)}>
                {EXAMPLES.map((e) => (
                  <li key={e.id}>
                    <button type="button" onClick={() => openExample(e.id)} autoFocus={e.id === FIRST.id}>
                      <strong>{e.title}</strong>
                      <span>{e.story}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button type="button" className="btn btn-bar" onClick={() => openTab('share')} disabled={!has}>
            <Link2 size={16} aria-hidden="true" /> Share
          </button>
          <button type="button" className="btn btn-bar" onClick={() => openTab('explain')} disabled={!has}>
            <MessageSquareText size={16} aria-hidden="true" /> Explain
          </button>
        </nav>
      </header>

      <main className="work">
        {loadError && (
          <p className="form-error page-error" role="alert">
            {loadError}
          </p>
        )}
        <div className="col-left">
          <SetupPanel ref={editor} value={text} problems={report.problems} onChange={edit} onLine={goToLine} />
          {example && (
            <p className="example-story">
              <FileText size={14} aria-hidden="true" /> Example with made-up services: {example.story}
            </p>
          )}
          {has && (
            <section className="panel tabs" ref={tabsRef} aria-label="Share and explain">
              <div className="tablist" role="tablist">
                <button type="button" role="tab" aria-selected={tab === 'share'} className={tab === 'share' ? 'is-on' : ''} onClick={() => setTab('share')}>
                  Share
                </button>
                <button type="button" role="tab" aria-selected={tab === 'explain'} className={tab === 'explain' ? 'is-on' : ''} onClick={() => setTab('explain')}>
                  Explain
                </button>
              </div>
              {tab === 'share' ? <SharePanel inputs={{ text: deferred }} /> : <ExplainPanel report={report} onFinding={cite} />}
            </section>
          )}
        </div>
        <div className="col-right">
          {!has ? (
            report.problems.length ? (
              <section className="panel empty-state" aria-labelledby="problems-h">
                <h2 id="problems-h">
                  The setup has {report.problems.length} {report.problems.length === 1 ? 'problem' : 'problems'}
                </h2>
                <ul className="problems">
                  {report.problems.slice(0, 8).map((p, i) => (
                    <li key={i}>
                      <button type="button" className="line-btn mono" onClick={() => goToLine(p.line)}>
                        line {p.line}
                      </button>
                      <span>{p.message}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : (
              <section className="panel empty-state">
                <h2>Describe the database and its services</h2>
                <p>Write max_connections and each service’s instances, processes, pool and traffic.</p>
                <p>
                  <button type="button" className="btn btn-ink" onClick={() => openExample(FIRST.id)}>
                    Open the shop example
                  </button>
                </p>
              </section>
            )
          ) : (
            <>
              <VerdictBand report={report} />
              <HouseChart budget={report.budget!} scene={scene} onScene={setScene} />
              <Services budget={report.budget!} />
              <Findings report={report} lit={lit} onLine={goToLine} />
            </>
          )}
        </div>
      </main>
      <footer className="footer">
        <p>Poolside adds pools the way Postgres counts them and estimates waits with a standard queueing model (Erlang C). It is an estimate for comparing settings, not a load test. Your setup stays in this tab unless you share or explain.</p>
      </footer>
    </div>
  )
}

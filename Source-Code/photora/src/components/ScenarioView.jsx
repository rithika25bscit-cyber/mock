import { useMemo, useState } from 'react'
import { AlertTriangle, BookOpen, CheckCircle2, Compass, FileSignature, OctagonAlert, RotateCcw, Search } from 'lucide-react'
import { evaluateScenario, REAL_LIFE_SITUATIONS, SCENARIO_OPTIONS } from '../data/laws.js'

export function ScenarioView({ onNavigate }) {
  const [mode, setMode] = useState('situations') // 'situations' | 'checker'
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const [place, setPlace] = useState('street')
  const [subject, setSubject] = useState('arch')
  const [purpose, setPurpose] = useState('personal')

  const verdict = evaluateScenario(place, subject, purpose)
  const Icon = verdict.level === 'green' ? CheckCircle2 : verdict.level === 'amber' ? AlertTriangle : OctagonAlert

  const filteredSituations = useMemo(() => {
    const q = query.trim().toLowerCase()
    return REAL_LIFE_SITUATIONS.filter((s) => {
      if (filter !== 'all' && s.verdict !== filter) return false
      if (!q) return true
      return (
        s.title.toLowerCase().includes(q) ||
        s.explanation.toLowerCase().includes(q) ||
        s.bestMove.toLowerCase().includes(q)
      )
    })
  }, [filter, query])

  const badgeStyle = (level) => {
    if (level === 'green') return { color: '#10B981', bg: 'rgba(16, 185, 129, 0.16)' }
    if (level === 'amber') return { color: '#60A5FA', bg: 'rgba(59, 130, 246, 0.18)' }
    return { color: '#A78BFA', bg: 'rgba(139, 92, 246, 0.18)' }
  }

  return (
    <div>
      <div className="section-head" style={{ marginTop: 4 }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Real-Life Situations & Checker</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Learn from 15 real-world photography situations or test your own scene interactively.
          </p>
        </div>
        {mode === 'checker' ? (
          <button
            className="btn btn-soft"
            onClick={() => {
              setPlace('street')
              setSubject('arch')
              setPurpose('personal')
            }}
          >
            <RotateCcw size={15} /> Reset
          </button>
        ) : (
          <div className="search-bar">
            <Search size={18} className="muted" />
            <input
              type="text"
              placeholder="Search 15 situations..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search real-life situations"
            />
          </div>
        )}
      </div>

      <div className="atlas-switcher" role="tablist" aria-label="Scenario view mode">
        <button
          role="tab"
          aria-selected={mode === 'situations'}
          className={`atlas-switch-btn ${mode === 'situations' ? 'active' : ''}`}
          onClick={() => setMode('situations')}
        >
          <BookOpen size={16} /> 15 Real-Life Situations
        </button>
        <button
          role="tab"
          aria-selected={mode === 'checker'}
          className={`atlas-switch-btn ${mode === 'checker' ? 'active' : ''}`}
          onClick={() => setMode('checker')}
        >
          <Compass size={16} /> Interactive Checker
        </button>
      </div>

      {mode === 'situations' ? (
        <>
          <div className="pill-row">
            {[
              { id: 'all', label: `All (${REAL_LIFE_SITUATIONS.length})` },
              { id: 'green', label: 'Allowed' },
              { id: 'amber', label: 'Caution' },
              { id: 'red', label: 'Avoid' }
            ].map((f) => (
              <button
                key={f.id}
                className={`filter-pill ${filter === f.id ? 'active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredSituations.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 36 }}>
              <h3>No matching situations</h3>
              <p className="muted" style={{ marginTop: 6 }}>Try searching “airport”, “drone”, “museum”, or “coffee”.</p>
            </div>
          ) : (
            <div className="grid-3">
              {filteredSituations.map((s) => {
                const st = badgeStyle(s.verdict)
                return (
                  <article key={s.id} className="card situation-card" style={{ '--sit-color': st.color }}>
                    <div className="country-top">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="flag-circle" style={{ width: 42, height: 42, fontSize: '1.35rem' }}>
                          {s.emoji}
                        </div>
                        <span className="sit-num">#{String(s.id).padStart(2, '0')}</span>
                      </div>
                      <span className="status-badge" style={{ color: st.color, background: st.bg }}>
                        <span className="status-dot" style={{ background: st.color }} />
                        {s.label}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.08rem', lineHeight: 1.3 }}>{s.title}</h3>
                    <p className="muted" style={{ fontSize: '0.86rem', lineHeight: 1.52, flex: 1 }}>
                      {s.explanation}
                    </p>

                    <div className="sit-move">
                      <strong>Best Move:</strong> {s.bestMove}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </>
      ) : (
        <div className="grid-2" style={{ alignItems: 'start', marginTop: 18 }}>
          <div className="card" style={{ display: 'grid', gap: 20 }}>
            <div>
              <h3>1. Where are you shooting?</h3>
              <div className="choice-grid">
                {SCENARIO_OPTIONS.places.map((item) => (
                  <button
                    key={item.id}
                    className={`choice-btn ${place === item.id ? 'selected' : ''}`}
                    onClick={() => setPlace(item.id)}
                  >
                    <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3>2. What is your main subject?</h3>
              <div className="choice-grid">
                {SCENARIO_OPTIONS.subjects.map((item) => (
                  <button
                    key={item.id}
                    className={`choice-btn ${subject === item.id ? 'selected' : ''}`}
                    onClick={() => setSubject(item.id)}
                  >
                    <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3>3. How will you use the photo?</h3>
              <div className="choice-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {SCENARIO_OPTIONS.purposes.map((item) => (
                  <button
                    key={item.id}
                    className={`choice-btn ${purpose === item.id ? 'selected' : ''}`}
                    onClick={() => setPurpose(item.id)}
                  >
                    <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 16 }}>
            <div className={`verdict-card verdict-${verdict.level}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <Icon size={34} />
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', opacity: 0.9 }}>
                    Legal Guidance Verdict
                  </div>
                  <h2 style={{ fontSize: '1.5rem' }}>{verdict.title}</h2>
                </div>
              </div>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.55, opacity: 0.96 }}>{verdict.summary}</p>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: 10 }}>Recommended Best Practices</h3>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8 }}>
                {verdict.tips.map((t, i) => (
                  <li key={i} className="muted" style={{ fontSize: '0.92rem', lineHeight: 1.5 }}>
                    {t}
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
                <button className="btn btn-primary" onClick={() => onNavigate('release')}>
                  <FileSignature size={16} /> Build a Release Form
                </button>
                <button className="btn btn-soft" onClick={() => onNavigate('atlas')}>
                  Check Specific Country
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

import { useState } from 'react'
import { AlertOctagon, ArrowRight, Camera, CheckCircle2, Copy, Eye, Lock, RotateCcw, ShieldCheck, Sparkles, UserCheck, XCircle } from 'lucide-react'
import { CALM_STEPS, KNOW_YOUR_RIGHTS, MYTHS_FACTS, SENSITIVE_ZONES } from '../data/laws.js'

export function RightsView({ onNavigate, onCopy, onAddXp }) {
  const [zoneFilter, setZoneFilter] = useState('all')
  const [guesses, setGuesses] = useState({}) // { [id]: 'myth' | 'fact' }

  const answeredCount = Object.keys(guesses).length
  const correctCount = MYTHS_FACTS.filter((item) => {
    const g = guesses[item.id]
    if (!g) return false
    return (g === 'fact') === item.isTrue
  }).length
  const pct = Math.round((answeredCount / MYTHS_FACTS.length) * 100)

  function handleGuess(item, choice) {
    if (guesses[item.id]) return
    setGuesses((prev) => ({ ...prev, [item.id]: choice }))
    const isCorrect = (choice === 'fact') === item.isTrue
    if (isCorrect && onAddXp) {
      onAddXp(10)
    }
  }

  function handleRevealAll() {
    const next = {}
    MYTHS_FACTS.forEach((item) => {
      next[item.id] = item.isTrue ? 'fact' : 'myth'
    })
    setGuesses(next)
  }

  function handleResetMyths() {
    setGuesses({})
  }

  const quickCardText = `PHOTORA — KNOW YOUR RIGHTS QUICK SUMMARY
1. Public View: In many countries, openly visible public scenes are legal to shoot.
2. Your Gear: Private guards normally cannot seize your camera or force deletion.
3. Copyright: You automatically own your original photographs in most countries.
4. Privacy: Respect private spaces, sensitive sites, and guardian consent for minors.
5. Boundaries: Malls/cafés/museums are private property and may set photo rules.
6. Sensitive Places: Never shoot airport security, hospital patients, or restricted military sites.
7. Commercial Use: Signed model releases are usually needed for paid ads.
(Educational awareness only — not formal legal advice.)`

  const visibleZones = zoneFilter === 'all'
    ? SENSITIVE_ZONES
    : SENSITIVE_ZONES.filter((z) => z.id === zoneFilter)

  return (
    <div className="rights-wrap">
      <section className="hero" style={{ marginBottom: 22 }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="hero-badge">
            <ShieldCheck size={15} /> Simple Legal Awareness
          </span>
          <h1>Know Your Rights</h1>
          <p>
            Six plain-English photography rights plus privacy, consent, and safety rules for
            airports, hospitals, and restricted places around the world.
          </p>
          <div className="hero-actions">
            <button className="btn btn-white" onClick={() => onNavigate('saved')}>
              Open Pocket Rights Card <ArrowRight size={17} />
            </button>
            <button className="btn btn-glass" onClick={() => onCopy(quickCardText, 'Quick rights summary copied!')}>
              <Copy size={16} /> Copy Summary
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-glass">
            <div className="num">6</div>
            <div className="lbl">Core Rights</div>
          </div>
          <div className="stat-glass">
            <div className="num">3</div>
            <div className="lbl">Sensitive Zones</div>
          </div>
          <div className="stat-glass">
            <div className="num">4</div>
            <div className="lbl">Calm Steps</div>
          </div>
          <div className="stat-glass">
            <div className="num">10</div>
            <div className="lbl">Myths & Facts</div>
          </div>
        </div>
      </section>

      {/* Sensitive Places: Airports, Hospitals & Restricted Areas */}
      <div className="section-head">
        <div>
          <h2>Privacy, Consent & Sensitive Places</h2>
          <span className="muted" style={{ fontSize: '0.88rem' }}>
            Dedicated rules for Airports, Hospitals, and Restricted Areas
          </span>
        </div>
        <div className="zone-filter-row">
          {[
            { id: 'all', label: 'All (3)' },
            { id: 'airports', label: '✈️ Airports' },
            { id: 'hospitals', label: '🏥 Hospitals' },
            { id: 'restricted', label: '🛡️ Restricted' }
          ].map((f) => (
            <button
              key={f.id}
              className={`filter-pill ${zoneFilter === f.id ? 'active' : ''}`}
              onClick={() => setZoneFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="zone-grid">
        {visibleZones.map((zone) => (
          <article key={zone.id} className="card zone-card" style={{ '--zone-color': zone.color }}>
            <div className="zone-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="flag-circle" style={{ fontSize: '1.6rem' }}>{zone.emoji}</div>
                <div>
                  <h3 style={{ fontSize: '1.22rem' }}>{zone.title}</h3>
                  <span
                    className="status-badge"
                    style={{ color: zone.color, background: `${zone.color}22`, marginTop: 4 }}
                  >
                    <span className="status-dot" style={{ background: zone.color }} />
                    {zone.level}
                  </span>
                </div>
              </div>
            </div>

            <div className="zone-three-cols">
              <div className="zone-info-box">
                <div className="zone-info-title"><Lock size={14} color="#3B82F6" /> Privacy</div>
                <p>{zone.privacy}</p>
              </div>
              <div className="zone-info-box">
                <div className="zone-info-title"><UserCheck size={14} color="#10B981" /> Consent</div>
                <p>{zone.consent}</p>
              </div>
              <div className="zone-info-box">
                <div className="zone-info-title"><Camera size={14} color="#8B5CF6" /> Photography Rules</div>
                <p>{zone.rules}</p>
              </div>
            </div>

            <div className="zone-never-box">
              <div className="zone-info-title" style={{ color: '#a78bfa' }}>
                <AlertOctagon size={15} color="#8B5CF6" /> Do Not Photograph
              </div>
              <ul>
                {zone.neverShoot.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="place-world-note">
              <strong>Global Note:</strong> {zone.globalNote}
            </div>
          </article>
        ))}
      </div>

      <div className="section-head">
        <h2>Your 6 Core Photography Rights</h2>
        <span className="muted" style={{ fontSize: '0.88rem' }}>Simple, respectful, global fundamentals</span>
      </div>

      <div className="grid-3">
        {KNOW_YOUR_RIGHTS.map((r) => (
          <article key={r.id} className="card right-card" style={{ '--right-color': r.color }}>
            <div className="right-emoji">{r.emoji}</div>
            <h3 style={{ fontSize: '1.14rem' }}>{r.title}</h3>
            <p className="right-simple">{r.simple}</p>
            <p className="muted" style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>{r.detail}</p>
          </article>
        ))}
      </div>

      <div className="section-head">
        <h2>If Someone Confronts You</h2>
        <button className="btn btn-soft" onClick={() => onNavigate('release')}>
          <Sparkles size={15} /> Polite Scripts
        </button>
      </div>

      <div className="grid-4">
        {CALM_STEPS.map((s) => (
          <div key={s.step} className="card calm-step-card">
            <span className="calm-step-num" style={{ background: s.color }}>{s.step}</span>
            <h3 style={{ fontSize: '1.05rem', marginTop: 10 }}>{s.title}</h3>
            <p className="muted" style={{ fontSize: '0.84rem', lineHeight: 1.5, marginTop: 6 }}>{s.text}</p>
          </div>
        ))}
      </div>

      <div className="section-head">
        <div>
          <h2>Interactive Myths vs. Facts (10)</h2>
          <span className="muted" style={{ fontSize: '0.88rem' }}>
            Tap <strong>Myth</strong> or <strong>Fact</strong> on each card to reveal the truth and earn +10 XP!
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <span className="xp-chip">
            Score: {correctCount} / {MYTHS_FACTS.length}
          </span>
          <button className="btn btn-soft" style={{ padding: '8px 14px', fontSize: '0.82rem' }} onClick={handleRevealAll}>
            <Eye size={14} /> Reveal All
          </button>
          <button className="btn btn-soft" style={{ padding: '8px 14px', fontSize: '0.82rem' }} onClick={handleResetMyths}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="progress-track" style={{ marginTop: 0 }}>
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="grid-2">
        {MYTHS_FACTS.map((item) => {
          const guess = guesses[item.id]
          const isCorrect = guess ? (guess === 'fact') === item.isTrue : false
          return (
            <article
              key={item.id}
              className={`card myth-interactive-card ${guess ? (isCorrect ? 'myth-correct' : 'myth-wrong') : ''}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="sit-num">#{String(item.id).padStart(2, '0')}</span>
                {guess && (
                  <span
                    className="myth-tag"
                    style={
                      item.isTrue
                        ? { background: 'rgba(16,185,129,0.2)', color: '#10b981' }
                        : { background: 'rgba(139,92,246,0.2)', color: '#a78bfa' }
                    }
                  >
                    {item.verdict}
                  </span>
                )}
              </div>

              <p className="myth-statement">“{item.myth}”</p>

              {!guess ? (
                <div className="myth-btn-row">
                  <button
                    className="myth-choice-btn myth-btn-myth"
                    onClick={() => handleGuess(item, 'myth')}
                  >
                    <XCircle size={16} /> Myth
                  </button>
                  <button
                    className="myth-choice-btn myth-btn-fact"
                    onClick={() => handleGuess(item, 'fact')}
                  >
                    <CheckCircle2 size={16} /> Fact
                  </button>
                </div>
              ) : (
                <div className="myth-row myth-fact-box" style={{ animation: 'fadeUp 0.22s ease' }}>
                  {isCorrect ? (
                    <CheckCircle2 size={18} color="#10B981" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <XCircle size={18} color="#8B5CF6" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div>
                    <strong style={{ fontSize: '0.84rem', color: isCorrect ? '#10B981' : '#a78bfa' }}>
                      {isCorrect ? 'Correct! +10 XP' : `Answer: ${item.verdict}`}
                    </strong>
                    <p className="muted" style={{ fontSize: '0.85rem', lineHeight: 1.5, marginTop: 2 }}>
                      {item.fact}
                    </p>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}

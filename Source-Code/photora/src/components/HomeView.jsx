import { ArrowRight, Compass, FileSignature, Globe2, Lightbulb, RefreshCw, Sparkles, Trophy } from 'lucide-react'
import { COUNTRIES, STATUS_META } from '../data/laws.js'

export function HomeView({ onNavigate, onSelectCountry, xp, savedCount, tip, onNextTip }) {
  const featured = COUNTRIES.slice(0, 3)

  return (
    <div>
      <section className="hero">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="hero-badge">
            <Sparkles size={15} /> Global Public Photography Guide
          </span>
          <h1>Capture Free. Know the Law.</h1>
          <p>
            Photora is your colourful, creative companion for understanding public photography rights,
            privacy laws, drone rules, and respectful street etiquette around the world.
          </p>
          <div className="hero-actions">
            <button className="btn btn-white" onClick={() => onNavigate('atlas')}>
              Explore World Atlas <ArrowRight size={17} />
            </button>
            <button className="btn btn-glass" onClick={() => onNavigate('scenario')}>
              Can I Shoot This?
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-glass">
            <div className="num">{COUNTRIES.length}</div>
            <div className="lbl">Countries Covered</div>
          </div>
          <div className="stat-glass">
            <div className="num">6</div>
            <div className="lbl">World Regions</div>
          </div>
          <div className="stat-glass">
            <div className="num">{xp} XP</div>
            <div className="lbl">Quiz Progress</div>
          </div>
          <div className="stat-glass">
            <div className="num">{savedCount}</div>
            <div className="lbl">Saved Offline</div>
          </div>
        </div>
      </section>

      <div className="section-head">
        <h2>Creative Toolkit</h2>
        <span className="muted" style={{ fontSize: '0.88rem' }}>Learn laws in seconds, shoot with confidence</span>
      </div>

      <div className="grid-4">
        <button
          className="quick-tile"
          style={{ background: 'linear-gradient(135deg, #4361EE, #00B4D8)' }}
          onClick={() => onNavigate('atlas')}
        >
          <Globe2 size={28} />
          <div>
            <h3>World Atlas</h3>
            <p>Compare street & drone rules across 16 countries.</p>
          </div>
        </button>
        <button
          className="quick-tile"
          style={{ background: 'linear-gradient(135deg, #FF5A5F, #FFB703)' }}
          onClick={() => onNavigate('scenario')}
        >
          <Compass size={28} />
          <div>
            <h3>Shoot Checker</h3>
            <p>Instant green / amber / red verdict for any scene.</p>
          </div>
        </button>
        <button
          className="quick-tile"
          style={{ background: 'linear-gradient(135deg, #7B2CBF, #F72585)' }}
          onClick={() => onNavigate('quiz')}
        >
          <Trophy size={28} />
          <div>
            <h3>Quiz Arena</h3>
            <p>Test your global law knowledge & earn badges.</p>
          </div>
        </button>
        <button
          className="quick-tile"
          style={{ background: 'linear-gradient(135deg, #06D6A0, #4361EE)' }}
          onClick={() => onNavigate('release')}
        >
          <FileSignature size={28} />
          <div>
            <h3>Release Builder</h3>
            <p>Draft model releases & polite street scripts.</p>
          </div>
        </button>
      </div>

      <div className="section-head">
        <h2>Daily Street Tip</h2>
      </div>
      <div className="tip-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: '1 1 260px' }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 14,
              background: '#FFB703',
              color: '#1b1630',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Lightbulb size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#b77900' }}>
              Lens Wisdom
            </div>
            <p style={{ fontSize: '0.96rem', fontWeight: 600, marginTop: 3 }}>{tip}</p>
          </div>
        </div>
        <button className="btn btn-soft" onClick={onNextTip}>
          <RefreshCw size={15} /> Next Tip
        </button>
      </div>

      <div className="section-head">
        <h2>Spotlight Countries</h2>
        <button className="btn btn-soft" onClick={() => onNavigate('atlas')}>
          View All {COUNTRIES.length} <ArrowRight size={15} />
        </button>
      </div>
      <div className="grid-3">
        {featured.map((c) => {
          const meta = STATUS_META[c.status]
          return (
            <div
              key={c.id}
              className="card hoverable country-card"
              style={{ '--accent': c.accent }}
              onClick={() => onSelectCountry(c)}
            >
              <div className="country-top">
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div className="flag-circle">{c.flag}</div>
                  <div>
                    <h3 style={{ fontSize: '1.14rem' }}>{c.name}</h3>
                    <span className="muted" style={{ fontSize: '0.8rem' }}>{c.region}</span>
                  </div>
                </div>
                <span className="status-badge" style={{ color: meta.color, background: meta.bg }}>
                  <span className="status-dot" style={{ background: meta.color }} />
                  {meta.label}
                </span>
              </div>
              <p className="muted" style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{c.tagline}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

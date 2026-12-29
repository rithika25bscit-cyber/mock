import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Bookmark,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Landmark,
  Lightbulb,
  LogOut,
  Plane,
  Play,
  Search,
  Shield,
  Sparkles,
  Trophy,
  User,
  Users,
  X,
  XCircle
} from 'lucide-react'
import { COUNTRIES, DAILY_TIPS, QUIZ_QUESTIONS, STATUS_META } from '../data/laws.js'

const CATEGORIES = [
  {
    id: 'street',
    label: 'Street & Public',
    icon: Camera,
    color: '#3B82F6',
    gradient: 'linear-gradient(135deg, rgba(11,18,36,0.88), rgba(37,99,235,0.88))',
    summary: 'Open sidewalks, plazas, parks, and architecture rules worldwide.',
    rule: 'In most open countries (US, UK, Australia, Sweden), anything visible from public land is generally fine to photograph.',
    target: 'atlas'
  },
  {
    id: 'privacy',
    label: 'Privacy & Portraits',
    icon: Users,
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, rgba(24,14,48,0.88), rgba(124,58,237,0.88))',
    summary: 'Consent rules for candid portraits, crowds, and minors.',
    rule: 'France, Germany, UAE, South Korea, and Quebec strictly protect identifiable image rights—ask before posting close-ups.',
    target: 'scenario'
  },
  {
    id: 'drones',
    label: 'Drones & Aerial',
    icon: Plane,
    color: '#10B981',
    gradient: 'linear-gradient(135deg, rgba(6,34,26,0.88), rgba(16,185,129,0.88))',
    summary: 'Registration, height caps, and no-fly zones.',
    rule: 'Always check local aviation portals (FAA, DGCA, CAA, EASA, CASA) and stay away from airports, crowds, and wildlife parks.',
    target: 'atlas'
  },
  {
    id: 'police',
    label: 'Police & Security',
    icon: Shield,
    color: '#60A5FA',
    gradient: 'linear-gradient(135deg, rgba(15,23,42,0.92), rgba(59,130,246,0.86))',
    summary: 'Filming officials, borders, and restricted installations.',
    rule: 'Keep a safe non-obstructive distance and avoid military bases, borders, and marked "No Photography" zones.',
    target: 'atlas'
  },
  {
    id: 'commercial',
    label: 'Commercial & Releases',
    icon: FileText,
    color: '#00E5A0',
    gradient: 'linear-gradient(135deg, rgba(37,99,235,0.86), rgba(16,185,129,0.86))',
    summary: 'Model releases, property permits, and paid campaigns.',
    rule: 'Commercial advertising almost always requires written model/property releases for recognizable people and private brands.',
    target: 'release'
  },
  {
    id: 'heritage',
    label: 'Museums & Heritage',
    icon: Landmark,
    color: '#A78BFA',
    gradient: 'linear-gradient(135deg, rgba(30,27,75,0.9), rgba(139,92,246,0.86))',
    summary: 'Flash bans, tripod rules, and cultural monument permits.',
    rule: 'Turn off flash inside museums and temples to protect pigments, and pay camera/tripod fees at heritage ruins.',
    target: 'scenario'
  }
]

const BADGE_STEPS = [
  { min: 40, name: 'Street Scholar' },
  { min: 80, name: 'Privacy Pro' },
  { min: 140, name: 'Global Shutter' },
  { min: 220, name: 'Legal Legend' }
]

export function HomeView({
  user,
  onNavigate,
  onSelectCountry,
  xp,
  onAddXp,
  savedCount,
  onCopy,
  onSignOut,
  onReplaySplash
}) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0])
  const [tipIdx, setTipIdx] = useState(0)
  const [miniIdx, setMiniIdx] = useState(0)
  const [miniPick, setMiniPick] = useState(null)

  const homeCountry = COUNTRIES.find((c) => c.id === user?.country) || COUNTRIES[0]
  const nextBadge = BADGE_STEPS.find((b) => xp < b.min) || BADGE_STEPS[BADGE_STEPS.length - 1]
  const badgePct = Math.min(100, Math.round((xp / nextBadge.min) * 100))

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return null
    const countries = COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.keyLaw.toLowerCase().includes(q)
    ).slice(0, 4)
    const tips = DAILY_TIPS.filter((t) => t.toLowerCase().includes(q)).slice(0, 2)
    const cats = CATEGORIES.filter(
      (cat) => cat.label.toLowerCase().includes(q) || cat.summary.toLowerCase().includes(q)
    )
    return { countries, tips, cats }
  }, [query])

  const miniQ = QUIZ_QUESTIONS[miniIdx]

  function handleMiniPick(idx) {
    if (miniPick !== null) return
    setMiniPick(idx)
    if (idx === miniQ.answer) {
      onAddXp(20)
    }
  }

  function handleNextMini() {
    setMiniPick(null)
    setMiniIdx((i) => (i + 1) % QUIZ_QUESTIONS.length)
  }

  const firstName = user?.isGuest ? 'Explorer' : (user?.name || 'Photographer').split(' ')[0]

  return (
    <div className="dash-wrap">
      {/* Modern Hero Welcome + Smart Search */}
      <section className="hero dash-hero">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="hero-badge">
            <Sparkles size={14} /> {homeCountry.flag} {homeCountry.name} • {user?.role || 'Member'}
          </span>
          <h1>Hello, {firstName}!</h1>
          <p>
            Search global photography laws, explore legal categories, learn daily tips,
            and sharpen your street instincts with quick quizzes.
          </p>

          <div className="dash-search-box">
            <Search size={19} className="dash-search-icon" />
            <input
              type="text"
              placeholder="Search countries, drones, privacy, police, tips..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search Photora dashboard"
            />
            {query && (
              <button className="dash-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-glass">
            <div className="num">{COUNTRIES.length}</div>
            <div className="lbl">Countries</div>
          </div>
          <div className="stat-glass">
            <div className="num">{CATEGORIES.length}</div>
            <div className="lbl">Categories</div>
          </div>
          <div className="stat-glass">
            <div className="num">{xp} XP</div>
            <div className="lbl">Quiz Score</div>
          </div>
          <div className="stat-glass">
            <div className="num">{savedCount}</div>
            <div className="lbl">Saved Laws</div>
          </div>
        </div>
      </section>

      {/* Live Search Results Panel */}
      {searchResults && (
        <section className="card dash-search-results">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3>Search Results for “{query}”</h3>
            <button className="btn btn-soft" style={{ padding: '6px 12px', fontSize: '0.78rem' }} onClick={() => setQuery('')}>
              Clear
            </button>
          </div>

          {searchResults.countries.length === 0 && searchResults.tips.length === 0 && searchResults.cats.length === 0 ? (
            <p className="muted">No instant matches found. Try searching “Japan”, “drone”, “privacy”, or “USA”.</p>
          ) : (
            <div style={{ display: 'grid', gap: 12 }}>
              {searchResults.countries.length > 0 && (
                <div>
                  <div className="dash-mini-label">Countries</div>
                  <div className="grid-2" style={{ gap: 10 }}>
                    {searchResults.countries.map((c) => (
                      <button
                        key={c.id}
                        className="dash-result-item"
                        onClick={() => onSelectCountry(c)}
                      >
                        <span style={{ fontSize: '1.35rem' }}>{c.flag}</span>
                        <div style={{ textAlign: 'left', flex: 1 }}>
                          <strong>{c.name}</strong>
                          <div className="muted" style={{ fontSize: '0.78rem' }}>{c.keyLaw}</div>
                        </div>
                        <span
                          className="status-badge"
                          style={{ color: STATUS_META[c.status].color, background: STATUS_META[c.status].bg }}
                        >
                          {STATUS_META[c.status].label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.cats.length > 0 && (
                <div>
                  <div className="dash-mini-label">Categories</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {searchResults.cats.map((cat) => (
                      <button
                        key={cat.id}
                        className="filter-pill active"
                        style={{ background: cat.color, borderColor: cat.color }}
                        onClick={() => {
                          setActiveCategory(cat)
                          setQuery('')
                        }}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.tips.length > 0 && (
                <div>
                  <div className="dash-mini-label">Tips</div>
                  {searchResults.tips.map((t, i) => (
                    <div key={i} className="muted" style={{ fontSize: '0.88rem', marginTop: 4 }}>
                      • {t}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Categories Section */}
      <div className="section-head">
        <h2>Explore Categories</h2>
        <button className="btn btn-soft" onClick={() => onNavigate('atlas')}>
          Full Atlas <ArrowRight size={15} />
        </button>
      </div>

      <div className="dash-cat-grid">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon
          const isActive = activeCategory.id === cat.id
          return (
            <button
              key={cat.id}
              className={`dash-cat-card ${isActive ? 'active' : ''}`}
              style={{ background: cat.gradient }}
              onClick={() => setActiveCategory(cat)}
            >
              <div className="dash-cat-icon">
                <Icon size={22} />
              </div>
              <div className="dash-cat-title">{cat.label}</div>
              <div className="dash-cat-sub">{cat.summary}</div>
            </button>
          )
        })}
      </div>

      {/* Selected Category Quick Insight */}
      <div className="card dash-cat-insight" style={{ borderLeft: `6px solid ${activeCategory.color}` }}>
        <div style={{ flex: '1 1 280px' }}>
          <div className="dash-mini-label" style={{ color: activeCategory.color }}>
            Category Snapshot • {activeCategory.label}
          </div>
          <p style={{ fontSize: '0.96rem', fontWeight: 600, lineHeight: 1.5, marginTop: 4 }}>
            {activeCategory.rule}
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => onNavigate(activeCategory.target)}>
          Open Tool <ArrowRight size={16} />
        </button>
      </div>

      {/* Main 3-Column Bento: Tips + Quick Quiz + Profile */}
      <div className="dash-bento">
        {/* Tips Carousel Card */}
        <article className="card dash-bento-card dash-tips-card">
          <div className="dash-card-top">
            <span className="dash-card-pill" style={{ background: 'rgba(255,183,3,0.22)', color: '#b77900' }}>
              <Lightbulb size={14} /> Daily Tip {tipIdx + 1}/{DAILY_TIPS.length}
            </span>
            <button
              className="icon-btn"
              style={{ width: 32, height: 32 }}
              onClick={() => onCopy(DAILY_TIPS[tipIdx], 'Tip copied!')}
              aria-label="Copy tip"
              title="Copy tip"
            >
              <Copy size={14} />
            </button>
          </div>

          <h3 style={{ fontSize: '1.18rem', marginTop: 10 }}>Lens Wisdom</h3>
          <p className="dash-tip-text">{DAILY_TIPS[tipIdx]}</p>

          <div className="dash-tip-controls">
            <div className="dash-dots">
              {DAILY_TIPS.map((_, i) => (
                <button
                  key={i}
                  className={`dash-dot ${i === tipIdx ? 'active' : ''}`}
                  onClick={() => setTipIdx(i)}
                  aria-label={`View tip ${i + 1}`}
                />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="icon-btn"
                style={{ width: 34, height: 34 }}
                onClick={() => setTipIdx((i) => (i - 1 + DAILY_TIPS.length) % DAILY_TIPS.length)}
                aria-label="Previous tip"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                className="icon-btn"
                style={{ width: 34, height: 34 }}
                onClick={() => setTipIdx((i) => (i + 1) % DAILY_TIPS.length)}
                aria-label="Next tip"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </article>

        {/* Interactive Mini Quiz Card */}
        <article className="card dash-bento-card">
          <div className="dash-card-top">
            <span className="dash-card-pill" style={{ background: 'rgba(123,44,191,0.16)', color: '#7B2CBF' }}>
              <Trophy size={14} /> Quick Quiz
            </span>
            <button className="auth-link" style={{ fontSize: '0.8rem' }} onClick={() => onNavigate('quiz')}>
              Full Arena →
            </button>
          </div>

          <h3 style={{ fontSize: '1.05rem', lineHeight: 1.38, marginTop: 10 }}>{miniQ.q}</h3>

          <div className="dash-mini-opts">
            {miniQ.options.map((opt, idx) => {
              let cls = 'dash-mini-opt'
              if (miniPick !== null) {
                if (idx === miniQ.answer) cls += ' correct'
                else if (idx === miniPick) cls += ' wrong'
              }
              return (
                <button
                  key={idx}
                  className={cls}
                  disabled={miniPick !== null}
                  onClick={() => handleMiniPick(idx)}
                >
                  {opt}
                </button>
              )
            })}
          </div>

          {miniPick !== null && (
            <div className="dash-mini-feedback">
              {miniPick === miniQ.answer ? (
                <CheckCircle2 size={17} color="#06D6A0" style={{ flexShrink: 0 }} />
              ) : (
                <XCircle size={17} color="#FF5A5F" style={{ flexShrink: 0 }} />
              )}
              <span>
                {miniPick === miniQ.answer ? 'Nice! +20 XP. ' : 'Good try! '}
                <button className="auth-link" onClick={handleNextMini}>Next question →</button>
              </span>
            </div>
          )}
        </article>

        {/* Profile Summary Card */}
        <article className="card dash-bento-card dash-profile-card">
          <div className="dash-card-top">
            <span className="dash-card-pill" style={{ background: 'rgba(6,214,160,0.18)', color: '#059669' }}>
              <User size={14} /> Profile
            </span>
            <span className="muted" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
              {user?.isGuest ? 'Guest Mode' : 'Member'}
            </span>
          </div>

          <div className="dash-profile-head">
            <div className="dash-profile-avatar">
              {(user?.name || 'P').charAt(0).toUpperCase()}
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: '1.16rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.name || 'Photographer'}
              </h3>
              <div className="muted" style={{ fontSize: '0.82rem' }}>
                {homeCountry.flag} {homeCountry.name} • {user?.role || 'Explorer'}
              </div>
            </div>
          </div>

          <div className="dash-xp-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700 }}>
              <span>Next: {nextBadge.name}</span>
              <span style={{ color: 'var(--violet)' }}>{xp} / {nextBadge.min} XP</span>
            </div>
            <div className="progress-track" style={{ margin: '8px 0 0', height: 9 }}>
              <div className="progress-fill" style={{ width: `${badgePct}%` }} />
            </div>
          </div>

          <div className="dash-profile-actions">
            <button className="btn btn-soft" style={{ padding: '9px 12px', fontSize: '0.82rem' }} onClick={() => onNavigate('saved')}>
              <Bookmark size={14} /> Saved ({savedCount})
            </button>
            <button className="btn btn-soft" style={{ padding: '9px 12px', fontSize: '0.82rem' }} onClick={onReplaySplash}>
              <Play size={14} /> Splash
            </button>
            <button
              className="btn btn-soft"
              style={{ padding: '9px 12px', fontSize: '0.82rem', color: 'var(--coral)', gridColumn: 'span 2' }}
              onClick={onSignOut}
            >
              <LogOut size={14} /> Switch Account / Sign Out
            </button>
          </div>
        </article>
      </div>

      {/* Spotlight Countries */}
      <div className="section-head">
        <h2>Spotlight Countries</h2>
        <button className="btn btn-soft" onClick={() => onNavigate('atlas')}>
          View All {COUNTRIES.length} <ArrowRight size={15} />
        </button>
      </div>
      <div className="grid-3">
        {COUNTRIES.slice(0, 3).map((c) => {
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

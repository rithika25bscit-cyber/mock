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
  Play,
  Search,
  Share2,
  Shield,
  Sparkles,
  Trophy,
  TrendingUp,
  User,
  Users,
  X,
  XCircle
} from 'lucide-react'
import {
  COUNTRIES,
  DAILY_TIPS,
  PLACE_RULES,
  QUIZ_QUESTIONS,
  REAL_LIFE_SITUATIONS,
  SENSITIVE_ZONES,
  STATUS_META
} from '../data/laws.js'

const SUGGESTED_TOPICS = [
  'Airports',
  'Hospitals',
  'Drones',
  'Street',
  'Privacy',
  'Model Release',
  'Children',
  'Police',
  'France',
  'India'
]

const CATEGORIES = [
  {
    id: 'street',
    label: 'Street',
    icon: Camera,
    color: '#3B82F6',
    gradient: 'linear-gradient(135deg, #2563EB, #06B6D4)',
    summary: 'Sidewalks, architecture, candid scenes & city life.',
    rule: 'In most open countries (USA, UK, Australia, Sweden), scenes visible from public streets are generally legal to photograph.',
    target: 'atlas'
  },
  {
    id: 'public-events',
    label: 'Public Events',
    icon: Landmark,
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #059669, #34D399)',
    summary: 'Festivals, parades, street markets & live crowds.',
    rule: 'Public events are lively and camera-friendly—keep walkways clear and ask vendors or performers before shooting close-ups.',
    target: 'scenario'
  },
  {
    id: 'privacy',
    label: 'Privacy',
    icon: Users,
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #7C3AED, #C084FC)',
    summary: 'Portraits, personal space, homes & child consent.',
    rule: 'Never zoom into private homes or photograph children without guardian consent. Ask first in strict nations like France and Germany.',
    target: 'rights'
  },
  {
    id: 'social-media',
    label: 'Social Media',
    icon: Sparkles,
    color: '#0EA5E9',
    gradient: 'linear-gradient(135deg, #0284C7, #6366F1)',
    summary: 'Posting, tagging, copyright & online etiquette.',
    rule: 'Respect people’s image rights before posting identifiable faces online—especially in UAE, South Korea, Japan, and the EU.',
    target: 'rights'
  },
  {
    id: 'restriction',
    label: 'Restriction',
    icon: Shield,
    color: '#6366F1',
    gradient: 'linear-gradient(135deg, #1E1B4B, #7C3AED)',
    summary: 'Airports, hospitals, military & no-photo zones.',
    rule: 'Never photograph airport security checkpoints, hospital patients, borders, or areas marked “No Photography” or “Skyddsobjekt”.',
    target: 'rights'
  },
  {
    id: 'commercial',
    label: 'Commercial',
    icon: FileText,
    color: '#00E5A0',
    gradient: 'linear-gradient(135deg, #2563EB, #10B981)',
    summary: 'Paid ads, brands, permits & model releases.',
    rule: 'Using identifiable people or private venues in paid advertising almost always requires a signed model or property release.',
    target: 'release'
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
  completedLessonsCount = 0,
  totalLessonsCount = 8,
  onCopy,
  onSignOut,
  onReplaySplash
}) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0])
  const [tipIdx, setTipIdx] = useState(() => {
    const start = new Date(new Date().getFullYear(), 0, 0)
    const dayOfYear = Math.floor((Date.now() - start.getTime()) / 86400000)
    return dayOfYear % DAILY_TIPS.length
  })
  const [miniIdx, setMiniIdx] = useState(0)
  const [miniPick, setMiniPick] = useState(null)

  async function handleShareTip(tipText) {
    const sharePayload = `📸 Photora Daily Legal Awareness Tip:\n"${tipText}"\n\nCapture Free. Know the Law. #Photora #PhotographyRights`
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Photora — Daily Photography Law Tip',
          text: sharePayload
        })
        return
      } catch (err) {
        if (err?.name === 'AbortError') return
      }
    }
    onCopy(sharePayload, 'Tip ready to share — copied!')
  }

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
        c.keyLaw.toLowerCase().includes(q) ||
        c.drones.toLowerCase().includes(q) ||
        c.people.toLowerCase().includes(q) ||
        c.police.toLowerCase().includes(q)
    ).slice(0, 4)
    const places = PLACE_RULES.filter(
      (p) =>
        p.place.toLowerCase().includes(q) ||
        p.simple.toLowerCase().includes(q) ||
        p.worldNote.toLowerCase().includes(q)
    ).slice(0, 3)
    const situations = REAL_LIFE_SITUATIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.explanation.toLowerCase().includes(q) ||
        s.bestMove.toLowerCase().includes(q)
    ).slice(0, 3)
    const zones = SENSITIVE_ZONES.filter(
      (z) =>
        z.title.toLowerCase().includes(q) ||
        z.privacy.toLowerCase().includes(q) ||
        z.consent.toLowerCase().includes(q) ||
        z.rules.toLowerCase().includes(q)
    ).slice(0, 3)
    const tips = DAILY_TIPS.filter((t) => t.toLowerCase().includes(q)).slice(0, 2)
    const cats = CATEGORIES.filter(
      (cat) => cat.label.toLowerCase().includes(q) || cat.summary.toLowerCase().includes(q) || cat.rule.toLowerCase().includes(q)
    )
    const total = countries.length + places.length + situations.length + zones.length + tips.length + cats.length
    return { countries, places, situations, zones, tips, cats, total }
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
              placeholder="Search countries, airports, drones, privacy, situations..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setQuery('')
              }}
              aria-label="Search Photora dashboard"
            />
            {query && (
              <button className="dash-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
          </div>

          {/* Instant Topic Suggestion Chips */}
          <div className="topic-chip-row" aria-label="Suggested search topics">
            <span className="topic-chip-label">Try:</span>
            {SUGGESTED_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                className={`topic-chip ${query.toLowerCase() === topic.toLowerCase() ? 'active' : ''}`}
                onClick={() => setQuery(topic)}
              >
                {topic}
              </button>
            ))}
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
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <h3>Instant Suggestions for “{query}”</h3>
              <span className="xp-chip" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
                {searchResults.total} {searchResults.total === 1 ? 'match' : 'matches'}
              </span>
            </div>
            <button className="btn btn-soft" style={{ padding: '6px 12px', fontSize: '0.78rem' }} onClick={() => setQuery('')}>
              Clear
            </button>
          </div>

          {searchResults.total === 0 ? (
            <p className="muted">No instant matches found. Try tapping one of the topic chips like “Airports”, “Drones”, “Privacy”, or “India”.</p>
          ) : (
            <div style={{ display: 'grid', gap: 14 }}>
              {searchResults.zones.length > 0 && (
                <div>
                  <div className="dash-mini-label">Sensitive Zones (Privacy & Consent)</div>
                  <div className="grid-2" style={{ gap: 10 }}>
                    {searchResults.zones.map((z) => (
                      <button key={z.id} className="dash-result-item" onClick={() => onNavigate('rights')}>
                        <span style={{ fontSize: '1.3rem' }}>{z.emoji}</span>
                        <div style={{ textAlign: 'left', flex: 1 }}>
                          <strong>{z.title}</strong>
                          <div className="muted" style={{ fontSize: '0.78rem' }}>{z.level} • Open Know Your Rights →</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.countries.length > 0 && (
                <div>
                  <div className="dash-mini-label">Country Guides</div>
                  <div className="grid-2" style={{ gap: 10 }}>
                    {searchResults.countries.map((c) => (
                      <button key={c.id} className="dash-result-item" onClick={() => onSelectCountry(c)}>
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

              {searchResults.places.length > 0 && (
                <div>
                  <div className="dash-mini-label">Easy Place Rules</div>
                  <div className="grid-2" style={{ gap: 10 }}>
                    {searchResults.places.map((p) => (
                      <button key={p.id} className="dash-result-item" onClick={() => onNavigate('atlas')}>
                        <span style={{ fontSize: '1.25rem' }}>{p.emoji}</span>
                        <div style={{ textAlign: 'left', flex: 1 }}>
                          <strong>{p.place}</strong>
                          <div className="muted" style={{ fontSize: '0.78rem' }}>{p.simple}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.situations.length > 0 && (
                <div>
                  <div className="dash-mini-label">Real-Life Situations</div>
                  <div className="grid-2" style={{ gap: 10 }}>
                    {searchResults.situations.map((s) => (
                      <button key={s.id} className="dash-result-item" onClick={() => onNavigate('scenario')}>
                        <span style={{ fontSize: '1.25rem' }}>{s.emoji}</span>
                        <div style={{ textAlign: 'left', flex: 1 }}>
                          <strong>{s.title}</strong>
                          <div className="muted" style={{ fontSize: '0.78rem' }}>{s.label} • View explanation →</div>
                        </div>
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
            <span className="dash-card-pill" style={{ background: 'rgba(16,185,129,0.2)', color: '#10b981' }}>
              <Lightbulb size={14} /> Daily Legal Tip {tipIdx + 1}/{DAILY_TIPS.length}
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="icon-btn"
                style={{ width: 32, height: 32 }}
                onClick={() => onCopy(DAILY_TIPS[tipIdx], 'Daily tip copied!')}
                aria-label="Copy daily tip"
                title="Copy tip"
              >
                <Copy size={14} />
              </button>
              <button
                className="icon-btn tip-share-btn"
                style={{ width: 32, height: 32 }}
                onClick={() => handleShareTip(DAILY_TIPS[tipIdx])}
                aria-label="Share daily tip"
                title="Share tip"
              >
                <Share2 size={14} />
              </button>
            </div>
          </div>

          <h3 style={{ fontSize: '1.18rem', marginTop: 10 }}>Today’s Legal Awareness</h3>
          <p className="dash-tip-text">{DAILY_TIPS[tipIdx]}</p>

          <button
            className="btn btn-mint tip-share-cta"
            onClick={() => handleShareTip(DAILY_TIPS[tipIdx])}
          >
            <Share2 size={15} /> Share Today’s Tip
          </button>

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
            <button
              className="btn btn-primary"
              style={{ padding: '9px 12px', fontSize: '0.82rem', gridColumn: 'span 2' }}
              onClick={() => onNavigate('progress')}
            >
              <TrendingUp size={14} /> Progress Tracker ({completedLessonsCount}/{totalLessonsCount})
            </button>
            <button
              className="btn btn-mint"
              style={{ padding: '9px 12px', fontSize: '0.82rem', gridColumn: 'span 2' }}
              onClick={() => onNavigate('profile')}
            >
              <Trophy size={14} /> Profile, Badges & Settings
            </button>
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

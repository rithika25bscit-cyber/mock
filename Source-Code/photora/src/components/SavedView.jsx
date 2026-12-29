import { useMemo, useState } from 'react'
import { Bookmark, BookOpen, Copy, ExternalLink, Printer, Search, ShieldCheck, Trash2 } from 'lucide-react'
import { COUNTRIES, LEGAL_LIBRARY, LIBRARY_CATEGORIES, STATUS_META } from '../data/laws.js'

export function SavedView({ savedIds, onToggleSave, onSelectCountry, onNavigate, onCopy }) {
  const [mode, setMode] = useState('library') // 'library' | 'saved'
  const [cat, setCat] = useState('All')
  const [query, setQuery] = useState('')
  const [pocketId, setPocketId] = useState(savedIds[0] || 'usa')

  const savedCountries = COUNTRIES.filter((c) => savedIds.includes(c.id))
  const pocket = COUNTRIES.find((c) => c.id === pocketId) || COUNTRIES[0]
  const meta = STATUS_META[pocket.status]

  const filteredLib = useMemo(() => {
    const q = query.trim().toLowerCase()
    return LEGAL_LIBRARY.filter((item) => {
      if (cat !== 'All' && item.category !== cat) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.citation.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q)
      )
    })
  }, [cat, query])

  return (
    <div>
      <div className="section-head" style={{ marginTop: 4 }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Legal Library & Saved Laws</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Official law portals, drone regulators, copyright references, and your printable Pocket Rights Card.
          </p>
        </div>
        {mode === 'library' && (
          <div className="search-bar">
            <Search size={18} className="muted" />
            <input
              type="text"
              placeholder="Search laws, GDPR, FAA, DGCA..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search legal reference library"
            />
          </div>
        )}
      </div>

      <div className="atlas-switcher" role="tablist" aria-label="Library view mode">
        <button
          role="tab"
          aria-selected={mode === 'library'}
          className={`atlas-switch-btn ${mode === 'library' ? 'active' : ''}`}
          onClick={() => setMode('library')}
        >
          <BookOpen size={16} /> Legal Reference Library ({LEGAL_LIBRARY.length})
        </button>
        <button
          role="tab"
          aria-selected={mode === 'saved'}
          className={`atlas-switch-btn ${mode === 'saved' ? 'active' : ''}`}
          onClick={() => setMode('saved')}
        >
          <Bookmark size={16} /> Saved & Pocket Card ({savedCountries.length})
        </button>
      </div>

      {mode === 'library' ? (
        <>
          <div className="pill-row">
            {LIBRARY_CATEGORIES.map((c) => (
              <button
                key={c}
                className={`filter-pill ${cat === c ? 'active' : ''}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {filteredLib.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 36 }}>
              <h3>No matching references</h3>
              <p className="muted" style={{ marginTop: 6 }}>Try searching “GDPR”, “drone”, “Berne”, or “India”.</p>
            </div>
          ) : (
            <div className="grid-2">
              {filteredLib.map((item) => (
                <article key={item.id} className="card lib-card" style={{ '--lib-color': item.color }}>
                  <div className="country-top">
                    <span
                      className="status-badge"
                      style={{ color: item.color, background: `${item.color}20` }}
                    >
                      {item.category}
                    </span>
                    <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                      {item.region}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.14rem' }}>{item.title}</h3>
                  <div className="lib-citation">{item.citation}</div>
                  <p className="muted" style={{ fontSize: '0.88rem', lineHeight: 1.5, flex: 1 }}>
                    {item.summary}
                  </p>

                  <div className="lib-actions">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ padding: '9px 15px', fontSize: '0.82rem', textDecoration: 'none' }}
                    >
                      Official Link <ExternalLink size={14} />
                    </a>
                    <button
                      className="btn btn-soft"
                      style={{ padding: '9px 13px', fontSize: '0.82rem' }}
                      onClick={() => onCopy(`${item.title} — ${item.citation}\n${item.url}`, 'Citation copied!')}
                    >
                      <Copy size={14} /> Copy Citation
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      ) : (
        <div style={{ marginTop: 18 }}>
          <div className="card" style={{ marginBottom: 24, background: `linear-gradient(135deg, ${pocket.accent}, #7C3AED)`, color: '#fff' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <ShieldCheck size={30} />
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', opacity: 0.9 }}>
                    Photora Pocket Rights Card
                  </div>
                  <h2 style={{ fontSize: '1.5rem' }}>{pocket.flag} {pocket.name} — {meta.label}</h2>
                </div>
              </div>
              <div className="no-print" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <select
                  value={pocket.id}
                  onChange={(e) => setPocketId(e.target.value)}
                  style={{
                    background: 'rgba(255,255,255,0.22)',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.38)',
                    borderRadius: 999,
                    padding: '9px 14px',
                    fontWeight: 700
                  }}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.id} value={c.id} style={{ color: '#070a12' }}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
                <button className="btn btn-white" onClick={() => window.print()}>
                  <Printer size={16} /> Print Card
                </button>
              </div>
            </div>

            <div className="grid-2" style={{ gap: 12 }}>
              <div style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 14, padding: 14 }}>
                <strong>Public Spaces:</strong>
                <p style={{ fontSize: '0.87rem', marginTop: 4, opacity: 0.95 }}>{pocket.publicSpaces}</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 14, padding: 14 }}>
                <strong>People & Privacy:</strong>
                <p style={{ fontSize: '0.87rem', marginTop: 4, opacity: 0.95 }}>{pocket.people}</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 14, padding: 14 }}>
                <strong>Police & Security:</strong>
                <p style={{ fontSize: '0.87rem', marginTop: 4, opacity: 0.95 }}>{pocket.police}</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 14, padding: 14 }}>
                <strong>Key Law Reference:</strong>
                <p style={{ fontSize: '0.87rem', marginTop: 4, opacity: 0.95 }}>{pocket.keyLaw}</p>
              </div>
            </div>
          </div>

          <div className="section-head">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Bookmark size={20} /> Saved Countries ({savedCountries.length})
            </h2>
          </div>

          {savedCountries.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 36 }}>
              <h3>No countries saved yet</h3>
              <p className="muted" style={{ marginTop: 6 }}>
                Bookmark countries in the World Atlas so you can revisit them quickly offline.
              </p>
              <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate('atlas')}>
                Browse World Atlas
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {savedCountries.map((c) => {
                const m = STATUS_META[c.status]
                return (
                  <div
                    key={c.id}
                    className="card hoverable country-card"
                    style={{ '--accent': c.accent }}
                    onClick={() => onSelectCountry(c)}
                  >
                    <div className="country-top">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="flag-circle">{c.flag}</div>
                        <div>
                          <h3>{c.name}</h3>
                          <span className="status-badge" style={{ color: m.color, background: m.bg, marginTop: 4 }}>
                            {m.label}
                          </span>
                        </div>
                      </div>
                      <button
                        className="icon-btn"
                        style={{ width: 34, height: 34 }}
                        aria-label="Remove saved country"
                        onClick={(e) => {
                          e.stopPropagation()
                          onToggleSave(c.id)
                        }}
                      >
                        <Trash2 size={15} color="#8B5CF6" />
                      </button>
                    </div>
                    <p className="muted" style={{ fontSize: '0.88rem' }}>{c.tagline}</p>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

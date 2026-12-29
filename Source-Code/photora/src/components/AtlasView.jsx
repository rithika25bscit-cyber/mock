import { useMemo, useState } from 'react'
import { AlertTriangle, Bookmark, BookmarkCheck, CheckCircle2, Globe2, MapPin, Search } from 'lucide-react'
import { COUNTRIES, PLACE_RULES, REGIONS, STATUS_META } from '../data/laws.js'

export function AtlasView({ savedIds, onToggleSave, onSelectCountry }) {
  const [viewMode, setViewMode] = useState('places') // 'countries' | 'places'
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('All')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return COUNTRIES.filter((c) => {
      if (region !== 'All' && c.region !== region) return false
      if (statusFilter !== 'all' && c.status !== statusFilter) return false
      if (!q) return true
      return (
        c.name.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.keyLaw.toLowerCase().includes(q)
      )
    })
  }, [query, region, statusFilter])

  const filteredPlaces = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PLACE_RULES
    return PLACE_RULES.filter(
      (p) =>
        p.place.toLowerCase().includes(q) ||
        p.simple.toLowerCase().includes(q) ||
        p.worldNote.toLowerCase().includes(q) ||
        p.badge.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <div>
      <div className="section-head" style={{ marginTop: 4 }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>World Photography Atlas</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Switch between plain-English rules by place and detailed guides for 16 countries.
          </p>
        </div>
        <div className="search-bar">
          <Search size={18} className="muted" />
          <input
            type="text"
            placeholder={viewMode === 'places' ? 'Search beaches, malls, airports...' : 'Search country, law, or region...'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search photography rules"
          />
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="atlas-switcher" role="tablist" aria-label="Atlas view mode">
        <button
          role="tab"
          aria-selected={viewMode === 'places'}
          className={`atlas-switch-btn ${viewMode === 'places' ? 'active' : ''}`}
          onClick={() => setViewMode('places')}
        >
          <MapPin size={16} /> Easy Place Rules ({PLACE_RULES.length})
        </button>
        <button
          role="tab"
          aria-selected={viewMode === 'countries'}
          className={`atlas-switch-btn ${viewMode === 'countries' ? 'active' : ''}`}
          onClick={() => setViewMode('countries')}
        >
          <Globe2 size={16} /> Country Guides ({COUNTRIES.length})
        </button>
      </div>

      {viewMode === 'places' ? (
        <div className="grid-2" style={{ marginTop: 18 }}>
          {filteredPlaces.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 40, gridColumn: '1 / -1' }}>
              <h3>No matching places found</h3>
              <p className="muted" style={{ marginTop: 6 }}>Try searching “streets”, “museums”, “airports”, or “parks”.</p>
            </div>
          ) : (
            filteredPlaces.map((item) => (
              <article
                key={item.id}
                className="card place-rule-card"
                style={{ '--rule-color': item.color }}
              >
                <div className="country-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="flag-circle" style={{ fontSize: '1.5rem' }}>{item.emoji}</div>
                    <div>
                      <h3 style={{ fontSize: '1.16rem' }}>{item.place}</h3>
                      <span
                        className="status-badge"
                        style={{ color: item.color, background: `${item.color}22`, marginTop: 4 }}
                      >
                        <span className="status-dot" style={{ background: item.color }} />
                        {item.badge}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="place-simple">{item.simple}</p>

                <div className="place-lists">
                  <div className="place-list-box place-can">
                    <div className="place-list-head">
                      <CheckCircle2 size={15} color="#10B981" /> What You Can Do
                    </div>
                    <ul>
                      {item.canDo.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="place-list-box place-watch">
                    <div className="place-list-head">
                      <AlertTriangle size={15} color="#8B5CF6" /> Watch Out For
                    </div>
                    <ul>
                      {item.watchOut.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="place-world-note">
                  <strong>Around the World:</strong> {item.worldNote}
                </div>
              </article>
            ))
          )}
        </div>
      ) : (
        <>
          <div className="pill-row">
            {REGIONS.map((r) => (
              <button
                key={r}
                className={`filter-pill ${region === r ? 'active' : ''}`}
                onClick={() => setRegion(r)}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="pill-row" style={{ marginTop: -8 }}>
            {['all', 'open', 'caution', 'strict', 'restricted'].map((st) => {
              const active = statusFilter === st
              const label = st === 'all' ? 'All Ratings' : STATUS_META[st].label
              return (
                <button
                  key={st}
                  className={`filter-pill ${active ? 'active' : ''}`}
                  style={
                    active && st !== 'all'
                      ? { background: STATUS_META[st].color, borderColor: STATUS_META[st].color, color: st === 'caution' ? '#1b1630' : '#fff' }
                      : undefined
                  }
                  onClick={() => setStatusFilter(st)}
                >
                  {label}
                </button>
              )
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 40 }}>
              <h3>No matching countries found</h3>
              <p className="muted" style={{ marginTop: 6 }}>Try clearing your search or choosing another region.</p>
            </div>
          ) : (
            <div className="grid-3">
              {filtered.map((c) => {
                const meta = STATUS_META[c.status]
                const isSaved = savedIds.includes(c.id)
                return (
                  <article
                    key={c.id}
                    className="card hoverable country-card"
                    style={{ '--accent': c.accent }}
                    onClick={() => onSelectCountry(c)}
                  >
                    <div className="country-top">
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <div className="flag-circle">{c.flag}</div>
                        <div>
                          <h3 style={{ fontSize: '1.15rem' }}>{c.name}</h3>
                          <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 600 }}>{c.region}</span>
                        </div>
                      </div>
                      <button
                        className="icon-btn"
                        style={{ width: 34, height: 34 }}
                        aria-label={isSaved ? 'Remove bookmark' : 'Save country'}
                        onClick={(e) => {
                          e.stopPropagation()
                          onToggleSave(c.id)
                        }}
                      >
                        {isSaved ? <BookmarkCheck size={16} color="#10B981" /> : <Bookmark size={16} />}
                      </button>
                    </div>

                    <div>
                      <span className="status-badge" style={{ color: meta.color, background: meta.bg }}>
                        <span className="status-dot" style={{ background: meta.color }} />
                        {meta.label}
                      </span>
                    </div>

                    <p className="muted" style={{ fontSize: '0.88rem', lineHeight: 1.5, flex: 1 }}>
                      {c.tagline}
                    </p>

                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: c.accent }}>
                      {c.keyLaw} →
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </>
      )}
    </div>
  )
}

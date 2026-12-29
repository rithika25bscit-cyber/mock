import { Bookmark, BookmarkCheck, Camera, Check, Copy, FileText, Shield, Users, Plane, X } from 'lucide-react'
import { STATUS_META } from '../data/laws.js'

export function CountryModal({ country, saved, onToggleSave, onCopy, onClose }) {
  if (!country) return null
  const meta = STATUS_META[country.status]

  const summaryText = `Photora Legal Guide — ${country.flag} ${country.name} (${meta.label})
Key Law: ${country.keyLaw}
Public Spaces: ${country.publicSpaces}
People & Privacy: ${country.people}
Police / Security: ${country.police}
Drones: ${country.drones}
Commercial Use: ${country.commercial}
Tip: ${country.tip}
(Educational awareness only — not formal legal advice.)`

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div
          className="modal-hero"
          style={{ background: `linear-gradient(135deg, ${country.accent}, #7B2CBF)` }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <span style={{ fontSize: '2.3rem', lineHeight: 1 }}>{country.flag}</span>
              <div>
                <h2 style={{ fontSize: '1.75rem' }}>{country.name}</h2>
                <span style={{ fontSize: '0.84rem', opacity: 0.9, fontWeight: 600 }}>
                  {country.region} • {meta.label} Street Rating
                </span>
              </div>
            </div>
            <p style={{ opacity: 0.95, fontSize: '0.94rem', maxWidth: 500 }}>{country.tagline}</p>
          </div>
          <button
            className="icon-btn"
            onClick={onClose}
            aria-label="Close details"
            style={{ background: 'rgba(255,255,255,0.22)', color: '#fff', border: 'none' }}
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              className={`btn ${saved ? 'btn-mint' : 'btn-primary'}`}
              onClick={() => onToggleSave(country.id)}
            >
              {saved ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
              {saved ? 'Saved Offline' : 'Save Country'}
            </button>
            <button className="btn btn-soft" onClick={() => onCopy(summaryText, `${country.name} summary copied!`)}>
              <Copy size={17} /> Copy Summary
            </button>
          </div>

          <div
            style={{
              background: 'rgba(59, 130, 246, 0.14)',
              border: '1px solid rgba(59, 130, 246, 0.32)',
              borderRadius: 14,
              padding: '13px 16px',
              fontSize: '0.9rem',
              lineHeight: 1.5
            }}
          >
            <strong>In Simple Words:</strong>{' '}
            {country.status === 'open' && `In ${country.name}, public street photography is generally relaxed—just stay on public land and respect private property.`}
            {country.status === 'caution' && `In ${country.name}, you can enjoy public sightseeing freely, but watch for "No Photo" signs, cultural etiquette, and drone permits.`}
            {country.status === 'strict' && `In ${country.name}, personal privacy is strongly protected—ask permission before posting close-up faces of strangers.`}
            {country.status === 'restricted' && `In ${country.name}, laws around people and security sites are strict—avoid shooting strangers, officials, or accidents without consent.`}
          </div>

          <div className="law-row">
            <h4><Camera size={16} color={country.accent} /> Public Spaces & Street Photography</h4>
            <p>{country.publicSpaces}</p>
          </div>
          <div className="law-row">
            <h4><Users size={16} color="#F72585" /> People & Privacy Expectations</h4>
            <p>{country.people}</p>
          </div>
          <div className="law-row">
            <h4><Shield size={16} color="#4361EE" /> Police, Security & Restricted Sites</h4>
            <p>{country.police}</p>
          </div>
          <div className="law-row">
            <h4><Plane size={16} color="#00B4D8" /> Drones & Aerial Rules</h4>
            <p>{country.drones}</p>
          </div>
          <div className="law-row">
            <h4><FileText size={16} color="#FFB703" /> Commercial vs. Editorial Use</h4>
            <p>{country.commercial}</p>
          </div>

          <div
            style={{
              background: 'rgba(6, 214, 160, 0.14)',
              border: '1px solid rgba(6, 214, 160, 0.32)',
              borderRadius: 14,
              padding: '13px 16px',
              display: 'flex',
              gap: 10,
              alignItems: 'flex-start'
            }}
          >
            <Check size={18} color="#06D6A0" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: '0.88rem' }}>
              <strong>Pro Tip:</strong> {country.tip}
              <div className="muted" style={{ marginTop: 4, fontSize: '0.8rem' }}>
                Reference: {country.keyLaw}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

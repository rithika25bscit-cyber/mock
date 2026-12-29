import { useState } from 'react'
import { Copy, Download, MessageCircleHeart, Printer } from 'lucide-react'
import { ETIQUETTE_SCRIPTS } from '../data/laws.js'

export function ReleaseView({ onCopy }) {
  const [photographer, setPhotographer] = useState('')
  const [subject, setSubject] = useState('')
  const [location, setLocation] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [usage, setUsage] = useState('Editorial & Educational')
  const [notes, setNotes] = useState('')

  const docText = `PHOTORA — PHOTOGRAPHY MODEL RELEASE (DRAFT)
--------------------------------------------------
Date: ${date || '[Date]'}
Location: ${location || '[City / Country / Venue]'}

Photographer: ${photographer || '[Photographer Full Name]'}
Subject / Model: ${subject || '[Subject Full Name]'}
Permitted Usage: ${usage}

Consent Statement:
I, ${subject || '[Subject Full Name]'}, hereby grant ${photographer || '[Photographer Full Name]'} permission to photograph and use the images captured on ${date || '[Date]'} at ${location || '[Location]'} strictly for: ${usage}.

I understand I may request clarification on how the images will be displayed or credited. ${notes ? `\nAdditional Notes: ${notes}` : ''}

Photographer Signature: ______________________   Date: __________
Subject / Guardian Signature: ________________   Date: __________

Note: Generated with Photora for educational & practical convenience.
For high-value commercial contracts, consult a qualified legal professional.`

  function handleDownload() {
    const blob = new Blob([docText], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `photora-release-${(subject || 'draft').toLowerCase().replace(/\s+/g, '-')}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <div className="section-head" style={{ marginTop: 4 }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Release Builder & Street Scripts</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Draft a clean model release right on location or use friendly de-escalation phrases.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          <h3 style={{ marginBottom: 14 }}>Model / Consent Details</h3>
          <div className="field">
            <label>Photographer Name</label>
            <input value={photographer} onChange={(e) => setPhotographer(e.target.value)} placeholder="e.g. Rithika S." />
          </div>
          <div className="field">
            <label>Subject / Model Name</label>
            <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Alex Rivera" />
          </div>
          <div className="field">
            <label>Shoot Location</label>
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Marina Beach, Chennai, India" />
          </div>
          <div className="grid-2" style={{ gap: 12 }}>
            <div className="field">
              <label>Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="field">
              <label>Usage Type</label>
              <select value={usage} onChange={(e) => setUsage(e.target.value)}>
                <option>Editorial & Educational</option>
                <option>Portfolio & Exhibition</option>
                <option>Social Media Feature</option>
                <option>Commercial & Advertising</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label>Special Notes (optional)</label>
            <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Credit handle, expiry, or restrictions..." />
          </div>
        </div>

        <div style={{ display: 'grid', gap: 14 }}>
          <div className="release-preview">
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '0.88rem' }}>{docText}</pre>
          </div>
          <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button className="btn btn-primary" onClick={() => onCopy(docText, 'Release draft copied!')}>
              <Copy size={16} /> Copy Text
            </button>
            <button className="btn btn-mint" onClick={handleDownload}>
              <Download size={16} /> Download .txt
            </button>
            <button className="btn btn-soft" onClick={() => window.print()}>
              <Printer size={16} /> Print / PDF
            </button>
          </div>
        </div>
      </div>

      <div className="section-head">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <MessageCircleHeart size={22} color="#F72585" /> “What to Say” Street Etiquette Scripts
        </h2>
      </div>
      <div className="grid-2">
        {ETIQUETTE_SCRIPTS.map((s) => (
          <div key={s.id} className="card" style={{ borderLeft: `5px solid ${s.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <h3 style={{ fontSize: '1.08rem' }}>{s.title}</h3>
              <button
                className="btn btn-soft"
                style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                onClick={() => onCopy(s.script, 'Script copied!')}
              >
                <Copy size={13} /> Copy
              </button>
            </div>
            <p className="muted" style={{ fontSize: '0.82rem', marginTop: 4 }}>{s.context}</p>
            <p style={{ marginTop: 10, fontSize: '0.94rem', fontWeight: 600, lineHeight: 1.5 }}>{s.script}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

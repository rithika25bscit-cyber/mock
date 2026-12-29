import { useState } from 'react'
import { AlertTriangle, CheckCircle2, FileSignature, OctagonAlert, RotateCcw } from 'lucide-react'
import { evaluateScenario, SCENARIO_OPTIONS } from '../data/laws.js'

export function ScenarioView({ onNavigate }) {
  const [place, setPlace] = useState('street')
  const [subject, setSubject] = useState('arch')
  const [purpose, setPurpose] = useState('personal')

  const verdict = evaluateScenario(place, subject, purpose)
  const Icon = verdict.level === 'green' ? CheckCircle2 : verdict.level === 'amber' ? AlertTriangle : OctagonAlert

  return (
    <div>
      <div className="section-head" style={{ marginTop: 4 }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Can I Shoot This?</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Pick your location, subject, and purpose to get an instant global legal guidance verdict.
          </p>
        </div>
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
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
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
    </div>
  )
}

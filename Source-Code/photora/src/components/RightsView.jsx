import { ArrowRight, CheckCircle2, Copy, ShieldCheck, Sparkles, XCircle } from 'lucide-react'
import { CALM_STEPS, KNOW_YOUR_RIGHTS, MYTHS_FACTS } from '../data/laws.js'

export function RightsView({ onNavigate, onCopy }) {
  const quickCardText = `PHOTORA — KNOW YOUR RIGHTS QUICK SUMMARY
1. Public View: In many countries, openly visible public scenes are legal to shoot.
2. Your Gear: Private guards normally cannot seize your camera or force deletion.
3. Copyright: You automatically own your original photographs in most countries.
4. Privacy: Respect private spaces, sensitive sites, and guardian consent for minors.
5. Boundaries: Malls/cafés/museums are private property and may set photo rules.
6. Commercial Use: Signed model releases are usually needed for paid ads.
(Educational awareness only — not formal legal advice.)`

  return (
    <div className="rights-wrap">
      <section className="hero" style={{ marginBottom: 22 }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="hero-badge">
            <ShieldCheck size={15} /> Simple Legal Awareness
          </span>
          <h1>Know Your Rights</h1>
          <p>
            Six plain-English photography rights every creator, traveller, and student should know
            before stepping out with a camera anywhere in the world.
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
            <div className="num">4</div>
            <div className="lbl">Calm Steps</div>
          </div>
          <div className="stat-glass">
            <div className="num">4</div>
            <div className="lbl">Myths Busted</div>
          </div>
          <div className="stat-glass">
            <div className="num">100%</div>
            <div className="lbl">Plain English</div>
          </div>
        </div>
      </section>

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
        <h2>Common Myths vs. Facts</h2>
      </div>

      <div className="grid-2">
        {MYTHS_FACTS.map((item, i) => (
          <div key={i} className="card myth-card">
            <div className="myth-row">
              <XCircle size={18} color="#8B5CF6" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <span className="myth-tag myth-tag-myth">Myth</span>
                <p style={{ fontWeight: 700, fontSize: '0.92rem', marginTop: 2 }}>{item.myth}</p>
              </div>
            </div>
            <div className="myth-row myth-fact-box">
              <CheckCircle2 size={18} color="#10B981" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <span className="myth-tag myth-tag-fact">Fact</span>
                <p className="muted" style={{ fontSize: '0.86rem', lineHeight: 1.5, marginTop: 2 }}>{item.fact}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Compass,
  Copy,
  FileSignature,
  Globe2,
  HeartHandshake,
  HelpCircle,
  LifeBuoy,
  Lock,
  MessageSquareHeart,
  PhoneCall,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Trophy,
  User
} from 'lucide-react'

const SAFE_PILLARS = [
  {
    id: 'privacy',
    emoji: '🔒',
    title: 'Respect Privacy First',
    summary: 'Never zoom into private homes, medical rooms, or changing areas—even from a public street.',
    gradient: 'linear-gradient(135deg, #1d4ed8, #3b82f6)'
  },
  {
    id: 'rules',
    emoji: '📜',
    title: 'Know Local Laws',
    summary: 'Photography rules differ by country and venue. Check signs and the Atlas before shooting.',
    gradient: 'linear-gradient(135deg, #7c3aed, #a78bfa)'
  },
  {
    id: 'consent',
    emoji: '🤝',
    title: 'Ask First When Unsure',
    summary: 'When taking close-up portraits, photographing children, or shooting commercial work, ask permission.',
    gradient: 'linear-gradient(135deg, #059669, #10b981)'
  },
  {
    id: 'calm',
    emoji: '🕊️',
    title: 'Stay Calm & Lawful',
    summary: 'If asked to stop on private property, cooperate politely, avoid arguing, and step back to public view.',
    gradient: 'linear-gradient(135deg, #0284c7, #8b5cf6)'
  }
]

const CALM_GUIDANCE = [
  {
    step: '01',
    title: 'Pause & Smile',
    detail: 'Lower your camera slightly and keep your posture relaxed so the situation stays friendly and safe.',
    color: '#3B82F6'
  },
  {
    step: '02',
    title: 'Explain Politely',
    detail: 'Share that you are taking photos for personal learning, architecture, or travel memories.',
    color: '#10B981'
  },
  {
    step: '03',
    title: 'Respect Boundaries',
    detail: 'Private venues (malls, cafés, hospitals, museums) can set photography rules. Step onto public property if needed.',
    color: '#8B5CF6'
  },
  {
    step: '04',
    title: 'Prioritize Safety',
    detail: 'Never obstruct police, paramedics, or airport security. Walk away if things feel tense and seek official advice later.',
    color: '#0EA5E9'
  }
]

const FEATURE_LINKS = [
  { tab: 'atlas', label: 'World Atlas', desc: 'Compare photography laws across countries', icon: Globe2, color: '#3B82F6' },
  { tab: 'rights', label: 'Know Your Rights', desc: 'Core rights, sensitive zones & myth busters', icon: ShieldCheck, color: '#10B981' },
  { tab: 'scenario', label: 'Scenario Checker', desc: '15 real-life situations & instant checker', icon: Compass, color: '#8B5CF6' },
  { tab: 'quiz', label: 'Quiz Arena', desc: '3 interactive games & explained 10-Q quiz', icon: Trophy, color: '#0EA5E9' },
  { tab: 'progress', label: 'Progress Tracker', desc: 'Completed lessons & saved quiz history', icon: TrendingUp, color: '#10B981' },
  { tab: 'release', label: 'Release Builder', desc: 'Model release forms & polite scripts', icon: FileSignature, color: '#3B82F6' },
  { tab: 'saved', label: 'Saved & Library', desc: 'Official links & printable Pocket Card', icon: Bookmark, color: '#7C3AED' },
  { tab: 'profile', label: 'Profile & Settings', desc: 'Badges, rewards, dark mode & alerts', icon: User, color: '#059669' }
]

const SAFETY_TIPS = [
  'Never photograph airport X-ray monitors, immigration counters, or security checkpoints.',
  'Always ask a parent or legal guardian before photographing identifiable children.',
  'Avoid filming road accidents or medical emergencies—give responders space.',
  'Check drone registration, altitude limits, and no-fly zones before launching.',
  'Get signed model or property releases before using photos in paid ads.',
  'Keep a copy of your local Pocket Rights Card saved offline when traveling.'
]

const FAQS = [
  {
    q: 'Is Photora formal legal advice?',
    a: 'No. Photora is an educational awareness tool designed to help photographers understand general public photography principles, privacy etiquette, and official resources. Laws change and vary by city and venue—always consult a qualified local lawyer for specific legal disputes.'
  },
  {
    q: 'Can I save country laws for offline use while traveling?',
    a: 'Yes! Open the World Atlas and tap the bookmark icon on any country. Your saved countries appear in Saved & Library along with a printable Pocket Rights Card stored directly in your browser.'
  },
  {
    q: 'How do I earn XP, unlock badges, and claim rewards?',
    a: 'Earn XP by completing lessons in the Progress Tracker, answering Myths vs. Facts, playing Legal or Illegal, finishing What Would You Do?, and completing the 10-Question Quiz. Visit Profile → Badges & Rewards to claim unlocked XP crates, avatar frames, and titles.'
  },
  {
    q: 'Where can I turn Dark Mode or Notifications on and off?',
    a: 'Open the Profile tab (or click your avatar chip in the top-right corner) and switch to Settings & Notifications. You can toggle Dark Mode, Celebration Animations, Badge Alerts, Daily Tip Reminders, and Quiz Streak Nudges.'
  },
  {
    q: 'What should I do if someone asks me to delete a photo?',
    a: 'Stay calm and polite. In many countries, private guards cannot lawfully force you to delete photos or seize your gear. However, respecting a stranger’s privacy request—or deleting an accidental close-up of someone uncomfortable—is often the safest and kindest choice.'
  },
  {
    q: 'Do I need a model release for street photography?',
    a: 'Generally, non-commercial artistic or travel photos taken legally in public do not require a model release in open jurisdictions—though countries like France, Germany, and the UAE have stricter image-rights rules. Paid advertising and commercial campaigns almost always require a signed release.'
  },
  {
    q: 'Are my quiz scores, settings, and profile stored safely?',
    a: 'Yes. All Photora preferences, saved countries, completed lessons, quiz history, and profile edits are saved locally in your browser using localStorage so your data stays private on your device.'
  },
  {
    q: 'Where can I find official government law portals?',
    a: 'Open the Saved tab and browse the Legal Reference Library. It links directly to official privacy, copyright, and aviation/drone portals (such as GDPR, FAA, and DGCA).'
  }
]

const POLITE_SCRIPT = `“Hi there! I’m just practicing photography and capturing the scenery—I’m happy to avoid including you in the frame or show you the photo if you’d like. I always want to be respectful of everyone’s space and local rules.”`

const SAFETY_CHECKLIST_TEXT = `PHOTORA — SAFE & LAWFUL PHOTOGRAPHY CHECKLIST
${SAFETY_TIPS.map((t, i) => `${i + 1}. ${t}`).join('\n')}
(Educational awareness only — not formal legal advice.)`

export function HelpView({ onNavigate, onCopy }) {
  const [faqQuery, setFaqQuery] = useState('')
  const [openFaq, setOpenFaq] = useState(0)

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase()
    if (!q) return FAQS
    return FAQS.filter(
      (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    )
  }, [faqQuery])

  return (
    <div className="help-wrap">
      {/* Colourful Help Hero */}
      <section className="hero help-hero">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="hero-badge">
            <LifeBuoy size={15} /> Safe, Respectful & Lawful
          </span>
          <h1>Help & Guidance</h1>
          <p>
            Practical safety advice, calm communication scripts, quick guides to every Photora feature,
            and answers to frequently asked photography law questions.
          </p>
          <div className="hero-actions">
            <button className="btn btn-white" onClick={() => onCopy(POLITE_SCRIPT, 'Polite response script copied!')}>
              <Copy size={16} /> Copy Polite Script
            </button>
            <button className="btn btn-glass" onClick={() => onNavigate('saved')}>
              Official Law Portals <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-glass">
            <div className="num">4</div>
            <div className="lbl">Safe Pillars</div>
          </div>
          <div className="stat-glass">
            <div className="num">6</div>
            <div className="lbl">Safety Rules</div>
          </div>
          <div className="stat-glass">
            <div className="num">{FAQS.length}</div>
            <div className="lbl">Helpful FAQs</div>
          </div>
          <div className="stat-glass">
            <div className="num">100%</div>
            <div className="lbl">Free & Private</div>
          </div>
        </div>
      </section>

      {/* 4 Colourful Safe & Lawful Pillars */}
      <div className="section-head">
        <h2>4 Pillars of Safe & Lawful Photography</h2>
        <span className="muted" style={{ fontSize: '0.86rem' }}>Kind, respectful habits that keep everyone safe</span>
      </div>
      <div className="help-pillar-grid">
        {SAFE_PILLARS.map((p) => (
          <article key={p.id} className="help-pillar-card" style={{ background: p.gradient }}>
            <span className="help-pillar-emoji">{p.emoji}</span>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
          </article>
        ))}
      </div>

      {/* Calm De-escalation + Polite Script */}
      <div className="grid-2" style={{ marginTop: 26, alignItems: 'start' }}>
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <HeartHandshake size={20} color="#10B981" /> Calm Guidance If Stopped
          </h3>
          <div className="help-step-list">
            {CALM_GUIDANCE.map((item) => (
              <div key={item.step} className="help-step-item">
                <span className="help-step-num" style={{ background: item.color }}>{item.step}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p className="muted" style={{ fontSize: '0.84rem', lineHeight: 1.48, marginTop: 2 }}>
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 16 }}>
          <div className="card help-script-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MessageSquareHeart size={20} color="#8B5CF6" /> Polite Response Script
              </h3>
              <button
                type="button"
                className="btn btn-soft"
                style={{ padding: '7px 12px', fontSize: '0.78rem' }}
                onClick={() => onCopy(POLITE_SCRIPT, 'Polite script copied!')}
              >
                <Copy size={13} /> Copy
              </button>
            </div>
            <p className="help-script-quote">{POLITE_SCRIPT}</p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldAlert size={20} color="#3B82F6" /> Safety Checklist
              </h3>
              <button
                type="button"
                className="btn btn-soft"
                style={{ padding: '7px 12px', fontSize: '0.78rem' }}
                onClick={() => onCopy(SAFETY_CHECKLIST_TEXT, 'Safety checklist copied!')}
              >
                <Copy size={13} /> Copy All
              </button>
            </div>
            <ul className="help-safety-list">
              {SAFETY_TIPS.map((tip, i) => (
                <li key={i}>
                  <CheckCircle2 size={16} color="#10B981" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Feature Guide */}
      <div className="section-head" style={{ marginTop: 28 }}>
        <div>
          <h2>Explore Every Photora Feature</h2>
          <span className="muted" style={{ fontSize: '0.86rem' }}>Tap any card to jump directly to that tool</span>
        </div>
      </div>
      <div className="help-feature-grid">
        {FEATURE_LINKS.map((feat) => {
          const Icon = feat.icon
          return (
            <button
              key={feat.tab}
              type="button"
              className="card hoverable help-feature-card"
              onClick={() => onNavigate(feat.tab)}
            >
              <span className="help-feature-icon" style={{ background: `${feat.color}20`, color: feat.color }}>
                <Icon size={20} />
              </span>
              <div style={{ textAlign: 'left', flex: 1, minWidth: 0 }}>
                <strong>{feat.label}</strong>
                <div className="muted" style={{ fontSize: '0.78rem', lineHeight: 1.38 }}>{feat.desc}</div>
              </div>
              <ArrowRight size={15} className="muted" />
            </button>
          )
        })}
      </div>

      {/* Searchable FAQ Accordion */}
      <div className="section-head" style={{ marginTop: 30 }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <HelpCircle size={22} color="#8B5CF6" /> Frequently Asked Questions
          </h2>
          <span className="muted" style={{ fontSize: '0.86rem' }}>Quick answers about safety, laws, and app features</span>
        </div>
        <div className="search-bar">
          <Search size={17} className="muted" />
          <input
            type="text"
            placeholder="Search help & FAQs..."
            value={faqQuery}
            onChange={(e) => setFaqQuery(e.target.value)}
            aria-label="Search FAQs"
          />
        </div>
      </div>

      <div className="faq-list">
        {filteredFaqs.length === 0 ? (
          <div className="card progress-empty">
            <Sparkles size={28} color="#3B82F6" />
            <h3>No matching questions found</h3>
            <p className="muted">Try searching “offline”, “badges”, “dark mode”, or “release”.</p>
          </div>
        ) : (
          filteredFaqs.map((item, idx) => {
            const isOpen = openFaq === idx
            return (
              <div key={idx} className={`card faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={18} className="faq-chevron" />
                </button>
                {isOpen && (
                  <p className="muted faq-answer">{item.a}</p>
                )}
              </div>
            )
          })
        )}
      </div>

      {/* Safe & Lawful Responsibility Notice */}
      <div className="card help-legal-note" style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
          <span className="help-feature-icon" style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#A78BFA', width: 46, height: 46 }}>
            <Scale size={22} />
          </span>
          <div style={{ flex: '1 1 260px' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Safe, Lawful & Educational Purpose</h3>
            <p className="muted" style={{ fontSize: '0.86rem', lineHeight: 1.55 }}>
              Photora encourages lawful, respectful, and privacy-conscious photography worldwide.
              Never trespass, harass individuals, evade security checkpoints, or use this app as a substitute
              for professional legal counsel. For urgent legal help while traveling, contact your local
              embassy, consulate, or licensed legal aid organization.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="xp-chip" style={{ fontSize: '0.76rem' }}>
              <Lock size={13} /> Local Data Privacy
            </span>
            <span className="xp-chip" style={{ fontSize: '0.76rem', color: '#60a5fa', borderColor: 'rgba(96,165,250,0.34)', background: 'rgba(59,130,246,0.16)' }}>
              <PhoneCall size={13} /> Consult Local Aid
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Globe2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Trophy,
  User,
  UserCheck,
  UserPlus
} from 'lucide-react'
import { COUNTRIES } from '../data/laws.js'
import { PhotoraLogo } from './Logo.jsx'

const STORAGE_USERS_KEY = 'photora_users'

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '[]')
  } catch {
    return []
  }
}

function getPasswordStrength(pw) {
  let score = 0
  if (pw.length >= 6) score += 1
  if (pw.length >= 10) score += 1
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score += 1
  if (/[^A-Za-z0-9]/.test(pw)) score += 1
  if (score <= 1) return { pct: 25, label: 'Weak', color: '#FF5A5F' }
  if (score === 2) return { pct: 55, label: 'Fair', color: '#FFB703' }
  if (score === 3) return { pct: 80, label: 'Good', color: '#00B4D8' }
  return { pct: 100, label: 'Strong', color: '#06D6A0' }
}

const GUEST_ROLES = [
  { id: 'street', label: 'Street Photographer', emoji: '📸' },
  { id: 'traveler', label: 'Traveler', emoji: '✈️' },
  { id: 'student', label: 'Student / Learner', emoji: '🎓' },
  { id: 'journalist', label: 'Journalist', emoji: '📰' }
]

export function AuthGate({ onAuthenticated, onToast }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup' | 'guest'
  const [error, setError] = useState('')
  const [showPw, setShowPw] = useState(false)

  // Login state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [remember, setRemember] = useState(true)

  // Signup state
  const [signupName, setSignupName] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [signupCountry, setSignupCountry] = useState('india')
  const [signupPassword, setSignupPassword] = useState('')
  const [signupConfirm, setSignupConfirm] = useState('')

  // Guest state
  const [guestName, setGuestName] = useState('')
  const [guestRole, setGuestRole] = useState('street')
  const [guestCountry, setGuestCountry] = useState('india')

  const pwStrength = useMemo(() => getPasswordStrength(signupPassword), [signupPassword])

  function switchMode(next) {
    setMode(next)
    setError('')
  }

  function handleLoginSubmit(e) {
    e.preventDefault()
    setError('')
    const email = loginEmail.trim().toLowerCase()
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    if (loginPassword.length < 4) {
      setError('Please enter your password (at least 4 characters).')
      return
    }

    const users = loadUsers()
    const match = users.find((u) => u.email === email)

    if (match) {
      if (match.password !== loginPassword) {
        setError('Incorrect password for this account. Please try again.')
        return
      }
      onAuthenticated({
        name: match.name,
        email: match.email,
        country: match.country || 'usa',
        role: 'Member',
        isGuest: false
      }, remember)
      onToast(`Welcome back, ${match.name}!`)
      return
    }

    // Friendly local demo sign-in when no account exists yet
    const derivedName = email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    onAuthenticated({
      name: derivedName || 'Photographer',
      email,
      country: 'usa',
      role: 'Member',
      isGuest: false
    }, remember)
    onToast(`Signed in as ${derivedName || 'Photographer'}!`)
  }

  function handleSignupSubmit(e) {
    e.preventDefault()
    setError('')
    const name = signupName.trim()
    const email = signupEmail.trim().toLowerCase()

    if (name.length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    if (signupPassword.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }
    if (signupPassword !== signupConfirm) {
      setError('Passwords do not match.')
      return
    }

    const users = loadUsers()
    if (users.some((u) => u.email === email)) {
      setError('An account with this email already exists. Please log in instead.')
      return
    }

    const newUser = { name, email, country: signupCountry, password: signupPassword }
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify([...users, newUser]))

    onAuthenticated({
      name,
      email,
      country: signupCountry,
      role: 'Member',
      isGuest: false
    }, true)
    onToast(`Account created! Welcome to Photora, ${name}!`)
  }

  function handleGuestSubmit(e) {
    e.preventDefault()
    setError('')
    const chosenRole = GUEST_ROLES.find((r) => r.id === guestRole)?.label || 'Explorer'
    const displayName = guestName.trim() || 'Guest Explorer'
    onAuthenticated({
      name: displayName,
      email: 'guest@photora.local',
      country: guestCountry,
      role: chosenRole,
      isGuest: true
    }, false)
    onToast(`Exploring as ${displayName}!`)
  }

  return (
    <div className="auth-shell">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="auth-frame">
        {/* Left Colourful Brand Panel */}
        <aside className="auth-showcase">
          <div className="auth-brand-row">
            <PhotoraLogo size={46} />
            <div>
              <div className="brand-font" style={{ fontSize: '1.6rem', fontWeight: 700, lineHeight: 1.05 }}>
                Photora
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.9, fontWeight: 600 }}>
                Global Public Photography Law
              </div>
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <span className="hero-badge" style={{ marginBottom: 12 }}>
              <Sparkles size={14} /> Capture Free. Know the Law.
            </span>
            <h1 className="auth-showcase-title">
              Your Lens. Your Rights. Worldwide.
            </h1>
            <p className="auth-showcase-sub">
              Explore street photography laws, check real-world shooting scenarios, earn legal awareness badges,
              and draft model releases right from your pocket.
            </p>
          </div>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <span className="auth-feature-icon" style={{ background: 'rgba(6,214,160,0.28)' }}>
                <Globe2 size={18} />
              </span>
              <div>
                <strong>16-Country World Atlas</strong>
                <span>Street, privacy, police & drone rules</span>
              </div>
            </div>
            <div className="auth-feature-item">
              <span className="auth-feature-icon" style={{ background: 'rgba(255,183,3,0.32)' }}>
                <Compass size={18} />
              </span>
              <div>
                <strong>“Can I Shoot This?” Checker</strong>
                <span>Instant green, amber & red verdicts</span>
              </div>
            </div>
            <div className="auth-feature-item">
              <span className="auth-feature-icon" style={{ background: 'rgba(247,37,133,0.32)' }}>
                <Trophy size={18} />
              </span>
              <div>
                <strong>Quiz Arena & Badges</strong>
                <span>Learn with XP & printable rights cards</span>
              </div>
            </div>
          </div>

          <div className="auth-floating-note">
            <ShieldCheck size={18} />
            <span>Offline-first & privacy friendly. Demo accounts stay locally on your device.</span>
          </div>
        </aside>

        {/* Right Interactive Auth Card */}
        <section className="auth-card">
          <div className="auth-tabs" role="tablist" aria-label="Authentication options">
            <button
              role="tab"
              aria-selected={mode === 'login'}
              className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => switchMode('login')}
            >
              <UserCheck size={15} /> Login
            </button>
            <button
              role="tab"
              aria-selected={mode === 'signup'}
              className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
              onClick={() => switchMode('signup')}
            >
              <UserPlus size={15} /> Sign Up
            </button>
            <button
              role="tab"
              aria-selected={mode === 'guest'}
              className={`auth-tab ${mode === 'guest' ? 'active' : ''}`}
              onClick={() => switchMode('guest')}
            >
              <Sparkles size={15} /> Guest
            </button>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <form className="auth-form" onSubmit={handleLoginSubmit} noValidate>
              <div>
                <h2 className="auth-heading">Welcome back! 👋</h2>
                <p className="muted auth-sub">Sign in to access your saved laws, XP, and pocket rights card.</p>
              </div>

              <div className="auth-field">
                <label htmlFor="login-email">Email Address</label>
                <div className="input-wrap">
                  <Mail size={17} className="input-icon" />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="login-password">Password</label>
                <div className="input-wrap">
                  <Lock size={17} className="input-icon" />
                  <input
                    id="login-password"
                    type={showPw ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="input-eye"
                    onClick={() => setShowPw((s) => !s)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                  >
                    {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div className="auth-row-between">
                <label className="auth-check">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <span>Remember me on this device</span>
                </label>
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => onToast('Demo tip: use any email + password or Sign Up!')}
                >
                  Need help?
                </button>
              </div>

              <button type="submit" className="btn btn-primary auth-submit">
                Log In to Photora <ArrowRight size={17} />
              </button>

              <div className="auth-divider"><span>or explore right away</span></div>

              <button
                type="button"
                className="btn btn-mint auth-submit"
                onClick={() => switchMode('guest')}
              >
                <Sparkles size={16} /> Continue as Guest
              </button>

              <p className="auth-footer-text">
                New to Photora?{' '}
                <button type="button" className="auth-link" onClick={() => switchMode('signup')}>
                  Create a free account
                </button>
              </p>
            </form>
          )}

          {/* SIGN UP FORM */}
          {mode === 'signup' && (
            <form className="auth-form" onSubmit={handleSignupSubmit} noValidate>
              <div>
                <h2 className="auth-heading">Join Photora ✨</h2>
                <p className="muted auth-sub">Create your free profile to save countries and track Quiz XP.</p>
              </div>

              <div className="auth-field">
                <label htmlFor="su-name">Full Name</label>
                <div className="input-wrap">
                  <User size={17} className="input-icon" />
                  <input
                    id="su-name"
                    type="text"
                    placeholder="e.g. Rithika S."
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    autoComplete="name"
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: 12 }}>
                <div className="auth-field">
                  <label htmlFor="su-email">Email Address</label>
                  <div className="input-wrap">
                    <Mail size={17} className="input-icon" />
                    <input
                      id="su-email"
                      type="email"
                      placeholder="you@example.com"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="su-country">Home Country</label>
                  <select
                    id="su-country"
                    className="auth-select"
                    value={signupCountry}
                    onChange={(e) => setSignupCountry(e.target.value)}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="su-password">Password</label>
                <div className="input-wrap">
                  <Lock size={17} className="input-icon" />
                  <input
                    id="su-password"
                    type={showPw ? 'text' : 'password'}
                    placeholder="At least 6 characters"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="input-eye"
                    onClick={() => setShowPw((s) => !s)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                  >
                    {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {signupPassword && (
                  <div className="pw-meter">
                    <div className="pw-track">
                      <div
                        className="pw-fill"
                        style={{ width: `${pwStrength.pct}%`, background: pwStrength.color }}
                      />
                    </div>
                    <span style={{ color: pwStrength.color, fontWeight: 700, fontSize: '0.75rem' }}>
                      {pwStrength.label}
                    </span>
                  </div>
                )}
              </div>

              <div className="auth-field">
                <label htmlFor="su-confirm">Confirm Password</label>
                <div className="input-wrap">
                  <Lock size={17} className="input-icon" />
                  <input
                    id="su-confirm"
                    type={showPw ? 'text' : 'password'}
                    placeholder="Re-enter password"
                    value={signupConfirm}
                    onChange={(e) => setSignupConfirm(e.target.value)}
                    autoComplete="new-password"
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary auth-submit">
                Create Free Account <ArrowRight size={17} />
              </button>

              <p className="auth-footer-text">
                Already have an account?{' '}
                <button type="button" className="auth-link" onClick={() => switchMode('login')}>
                  Log in here
                </button>
              </p>
            </form>
          )}

          {/* GUEST LOGIN FORM */}
          {mode === 'guest' && (
            <form className="auth-form" onSubmit={handleGuestSubmit} noValidate>
              <div>
                <h2 className="auth-heading">Explore as Guest 🌍</h2>
                <p className="muted auth-sub">Jump right in with zero sign-up required. Personalize your quick visit below.</p>
              </div>

              <div className="auth-field">
                <label htmlFor="guest-name">Display Name (optional)</label>
                <div className="input-wrap">
                  <User size={17} className="input-icon" />
                  <input
                    id="guest-name"
                    type="text"
                    placeholder="Guest Explorer"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                  />
                </div>
              </div>

              <div className="auth-field">
                <label>I am exploring as a...</label>
                <div className="guest-role-grid">
                  {GUEST_ROLES.map((r) => (
                    <button
                      type="button"
                      key={r.id}
                      className={`guest-role-btn ${guestRole === r.id ? 'selected' : ''}`}
                      onClick={() => setGuestRole(r.id)}
                    >
                      <span style={{ fontSize: '1.15rem' }}>{r.emoji}</span>
                      <span>{r.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="guest-country">Starting Country</label>
                <select
                  id="guest-country"
                  className="auth-select"
                  value={guestCountry}
                  onChange={(e) => setGuestCountry(e.target.value)}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="guest-perks">
                <div className="guest-perk-title">Included in Guest Access:</div>
                <div className="guest-perk-row"><CheckCircle2 size={15} color="#06D6A0" /> Full 16-country World Atlas</div>
                <div className="guest-perk-row"><CheckCircle2 size={15} color="#06D6A0" /> “Can I Shoot This?” checker & Quiz Arena</div>
                <div className="guest-perk-row"><CheckCircle2 size={15} color="#06D6A0" /> Model Release Builder & Pocket Rights Card</div>
              </div>

              <button type="submit" className="btn btn-mint auth-submit">
                Enter Photora as Guest <ArrowRight size={17} />
              </button>

              <p className="auth-footer-text">
                Want to save your profile?{' '}
                <button type="button" className="auth-link" onClick={() => switchMode('signup')}>
                  Sign up in 15 seconds
                </button>
              </p>
            </form>
          )}
        </section>
      </div>
    </div>
  )
}

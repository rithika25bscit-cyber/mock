import { useEffect, useState } from 'react'
import { Bookmark, Compass, FileSignature, Globe2, Home, Info, LogOut, Moon, Play, ShieldCheck, Sparkles, Sun, TrendingUp, Trophy } from 'lucide-react'
import { PhotoraLogo } from './components/Logo.jsx'
import { SplashScreen } from './components/SplashScreen.jsx'
import { AuthGate } from './components/AuthGate.jsx'
import { HomeView } from './components/HomeView.jsx'
import { AtlasView } from './components/AtlasView.jsx'
import { ScenarioView } from './components/ScenarioView.jsx'
import { QuizView } from './components/QuizView.jsx'
import { ReleaseView } from './components/ReleaseView.jsx'
import { RightsView } from './components/RightsView.jsx'
import { SavedView } from './components/SavedView.jsx'
import { ProgressView } from './components/ProgressView.jsx'
import { CountryModal } from './components/CountryModal.jsx'
import { LESSONS } from './data/lessons.js'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'atlas', label: 'Atlas', icon: Globe2 },
  { id: 'rights', label: 'Rights', icon: ShieldCheck },
  { id: 'scenario', label: 'Check', icon: Compass },
  { id: 'quiz', label: 'Quiz', icon: Trophy },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'release', label: 'Release', icon: FileSignature },
  { id: 'saved', label: 'Saved', icon: Bookmark }
]

export default function App() {
  const [tab, setTab] = useState('home')
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('photora_theme')
    return saved ? saved === 'dark' : true
  })
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('photora_saved') || '["usa","india"]')
    } catch {
      return ['usa', 'india']
    }
  })
  const [xp, setXp] = useState(() => Number(localStorage.getItem('photora_xp') || '0'))
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('photora_completed_lessons') || '[]')
    } catch {
      return []
    }
  })
  const [awardedLessons, setAwardedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('photora_awarded_lessons') || '[]')
    } catch {
      return []
    }
  })
  const [quizHistory, setQuizHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('photora_quiz_history') || '[]')
    } catch {
      return []
    }
  })
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [toast, setToast] = useState('')
  const [showSplash, setShowSplash] = useState(true)
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('photora_session') || 'null')
    } catch {
      return null
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    localStorage.setItem('photora_theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    localStorage.setItem('photora_saved', JSON.stringify(savedIds))
  }, [savedIds])

  useEffect(() => {
    localStorage.setItem('photora_xp', String(xp))
  }, [xp])

  useEffect(() => {
    localStorage.setItem('photora_completed_lessons', JSON.stringify(completedLessons))
  }, [completedLessons])

  useEffect(() => {
    localStorage.setItem('photora_awarded_lessons', JSON.stringify(awardedLessons))
  }, [awardedLessons])

  useEffect(() => {
    localStorage.setItem('photora_quiz_history', JSON.stringify(quizHistory))
  }, [quizHistory])

  function handleToggleLesson(lesson) {
    const isDone = completedLessons.includes(lesson.id)
    if (isDone) {
      setCompletedLessons((prev) => prev.filter((id) => id !== lesson.id))
      showToast(`Marked "${lesson.title}" as remaining`)
      return
    }
    setCompletedLessons((prev) => [...prev, lesson.id])
    if (!awardedLessons.includes(lesson.id)) {
      setAwardedLessons((prev) => [...prev, lesson.id])
      setXp((x) => x + lesson.xpReward)
      showToast(`Lesson complete! +${lesson.xpReward} XP earned!`)
    } else {
      showToast(`Lesson marked complete!`)
    }
  }

  function handleRecordQuiz(entry) {
    const record = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      ...entry
    }
    setQuizHistory((prev) => [record, ...prev].slice(0, 50))
  }

  function handleClearHistory() {
    setQuizHistory([])
    showToast('Quiz history cleared')
  }

  function showToast(msg) {
    setToast(msg)
    window.clearTimeout(window.__photoraToast)
    window.__photoraToast = window.setTimeout(() => setToast(''), 2400)
  }

  function handleToggleSave(id) {
    setSavedIds((prev) => {
      const exists = prev.includes(id)
      showToast(exists ? 'Removed from saved laws' : 'Saved offline for quick access!')
      return exists ? prev.filter((x) => x !== id) : [...prev, id]
    })
  }

  async function handleCopy(text, msg = 'Copied to clipboard!') {
    try {
      await navigator.clipboard.writeText(text)
      showToast(msg)
    } catch {
      showToast('Select text manually to copy')
    }
  }

  function handleAuthenticated(profile, persist) {
    setUser(profile)
    if (persist) {
      localStorage.setItem('photora_session', JSON.stringify(profile))
    } else {
      localStorage.removeItem('photora_session')
    }
    setTab('home')
  }

  function handleSignOut() {
    setUser(null)
    localStorage.removeItem('photora_session')
    showToast('Signed out — switch account or continue as guest!')
  }

  function handleNavigate(nextTab) {
    setTab(nextTab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!user) {
    return (
      <>
        <AuthGate onAuthenticated={handleAuthenticated} onToast={showToast} />
        {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
        {toast && <div className="toast">{toast}</div>}
      </>
    )
  }

  return (
    <div className="app-shell">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand-btn" onClick={() => handleNavigate('home')}>
            <PhotoraLogo size={38} />
            <div style={{ textAlign: 'left' }}>
              <span className="brand-name brand-font">Photora</span>
              <span className="brand-sub">Public Photography Law</span>
            </div>
          </button>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`nav-pill ${tab === id ? 'active' : ''}`}
                onClick={() => handleNavigate(id)}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </nav>

          <div className="topbar-actions">
            <span className="xp-chip" title="Awareness XP">
              <Sparkles size={14} /> {xp} XP
            </span>
            <button
              className="icon-btn"
              onClick={() => setShowSplash(true)}
              aria-label="Replay splash screen"
              title="Replay splash intro"
            >
              <Play size={16} color="#F72585" />
            </button>
            <button
              className="icon-btn"
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle dark mode"
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? <Sun size={18} color="#FFB703" /> : <Moon size={18} color="#4361EE" />}
            </button>
            <button
              className="user-chip"
              onClick={handleSignOut}
              title={`${user.name} (${user.isGuest ? 'Guest' : 'Member'}) — click to sign out`}
              aria-label="Sign out or switch account"
            >
              <span className="user-avatar">{(user.name || 'P').charAt(0).toUpperCase()}</span>
              <span className="user-chip-name">{user.isGuest ? 'Guest' : user.name.split(' ')[0]}</span>
              <LogOut size={14} className="muted" />
            </button>
          </div>
        </div>
      </header>

      <main className="main-container" key={tab}>
        {tab === 'home' && (
          <HomeView
            user={user}
            onNavigate={handleNavigate}
            onSelectCountry={setSelectedCountry}
            xp={xp}
            onAddXp={(n) => {
              setXp((x) => x + n)
              showToast(`+${n} XP earned!`)
            }}
            savedCount={savedIds.length}
            completedLessonsCount={completedLessons.length}
            totalLessonsCount={LESSONS.length}
            onCopy={handleCopy}
            onSignOut={handleSignOut}
            onReplaySplash={() => setShowSplash(true)}
          />
        )}
        {tab === 'atlas' && (
          <AtlasView
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onSelectCountry={setSelectedCountry}
          />
        )}
        {tab === 'rights' && (
          <RightsView
            onNavigate={handleNavigate}
            onCopy={handleCopy}
            onAddXp={(n) => {
              setXp((x) => x + n)
              showToast(`+${n} XP earned!`)
            }}
          />
        )}
        {tab === 'scenario' && <ScenarioView onNavigate={handleNavigate} />}
        {tab === 'quiz' && <QuizView xp={xp} onAddXp={(n) => setXp((x) => x + n)} onRecordQuiz={handleRecordQuiz} />}
        {tab === 'progress' && (
          <ProgressView
            xp={xp}
            completedLessons={completedLessons}
            onToggleLesson={handleToggleLesson}
            quizHistory={quizHistory}
            onClearHistory={handleClearHistory}
            onNavigate={handleNavigate}
          />
        )}
        {tab === 'release' && <ReleaseView onCopy={handleCopy} />}
        {tab === 'saved' && (
          <SavedView
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onSelectCountry={setSelectedCountry}
            onNavigate={handleNavigate}
            onCopy={handleCopy}
          />
        )}

        <div className="disclaimer-banner no-print">
          <Info size={18} style={{ flexShrink: 0 }} />
          <span>
            <strong>Photora Educational Notice:</strong> Laws change and vary by city, venue, and situation.
            Photora promotes global public photography awareness and does not constitute formal legal advice.
          </span>
        </div>
      </main>

      <nav className="bottom-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`bottom-nav-btn ${tab === id ? 'active' : ''}`}
            onClick={() => handleNavigate(id)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <CountryModal
        country={selectedCountry}
        saved={selectedCountry ? savedIds.includes(selectedCountry.id) : false}
        onToggleSave={handleToggleSave}
        onCopy={handleCopy}
        onClose={() => setSelectedCountry(null)}
      />

      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

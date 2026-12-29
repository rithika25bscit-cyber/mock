import { useEffect, useMemo, useState } from 'react'
import { Bookmark, Compass, FileSignature, Globe2, HelpCircle, Home, Info, Moon, Play, ShieldCheck, Sparkles, Sun, TrendingUp, Trophy, User } from 'lucide-react'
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
import { ProfileView } from './components/ProfileView.jsx'
import { HelpView } from './components/HelpView.jsx'
import { CountryModal } from './components/CountryModal.jsx'
import { LESSONS } from './data/lessons.js'
import { ACHIEVEMENTS, REWARDS } from './data/achievements.js'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'atlas', label: 'Atlas', icon: Globe2 },
  { id: 'rights', label: 'Rights', icon: ShieldCheck },
  { id: 'scenario', label: 'Check', icon: Compass },
  { id: 'quiz', label: 'Quiz', icon: Trophy },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'release', label: 'Release', icon: FileSignature },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'help', label: 'Help', icon: HelpCircle }
]

const DEFAULT_SETTINGS = {
  badgeAlerts: true,
  dailyTips: true,
  quizNudges: true,
  animations: true,
  browserAlerts: false,
  reminderTime: '09:00'
}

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
  const [settings, setSettings] = useState(() => {
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem('photora_settings') || '{}') }
    } catch {
      return DEFAULT_SETTINGS
    }
  })
  const [claimedRewards, setClaimedRewards] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('photora_claimed_rewards') || '[]')
    } catch {
      return []
    }
  })
  const [notifiedBadges, setNotifiedBadges] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('photora_notified_badges') || '[]')
    } catch {
      return []
    }
  })
  const [celebration, setCelebration] = useState(null)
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

  useEffect(() => {
    localStorage.setItem('photora_settings', JSON.stringify(settings))
  }, [settings])

  useEffect(() => {
    localStorage.setItem('photora_claimed_rewards', JSON.stringify(claimedRewards))
  }, [claimedRewards])

  useEffect(() => {
    localStorage.setItem('photora_notified_badges', JSON.stringify(notifiedBadges))
  }, [notifiedBadges])

  const stats = useMemo(() => {
    const bestAccuracy = quizHistory.length > 0
      ? Math.max(...quizHistory.map((item) => item.accuracy || 0))
      : 0
    return {
      xp,
      completedLessonsCount: completedLessons.length,
      quizCount: quizHistory.length,
      bestAccuracy,
      savedCount: savedIds.length
    }
  }, [xp, completedLessons.length, quizHistory, savedIds.length])

  const unlockedCount = useMemo(
    () => ACHIEVEMENTS.filter((a) => a.current(stats) >= a.target).length,
    [stats]
  )

  const claimableRewardsCount = useMemo(
    () => REWARDS.filter((r) => r.isEligible({ ...stats, unlockedCount }) && !claimedRewards.includes(r.id)).length,
    [stats, unlockedCount, claimedRewards]
  )

  useEffect(() => {
    const newlyUnlocked = ACHIEVEMENTS.filter(
      (a) => a.current(stats) >= a.target && !notifiedBadges.includes(a.id)
    )
    if (newlyUnlocked.length === 0) return
    setNotifiedBadges((prev) => [...prev, ...newlyUnlocked.map((a) => a.id)])
    const totalBonus = newlyUnlocked.reduce((sum, a) => sum + a.xpBonus, 0)
    if (totalBonus > 0) setXp((x) => x + totalBonus)
    if (settings.badgeAlerts && user) {
      const first = newlyUnlocked[0]
      triggerCelebration({
        icon: first.icon,
        label: newlyUnlocked.length > 1 ? `${newlyUnlocked.length} Badges Unlocked!` : 'Badge Unlocked!',
        title: first.title,
        xp: totalBonus
      })
    }
  }, [stats, notifiedBadges, settings.badgeAlerts, user])

  function triggerCelebration(payload) {
    setCelebration(payload)
    window.clearTimeout(window.__photoraCelebrate)
    window.__photoraCelebrate = window.setTimeout(() => setCelebration(null), 3600)
  }

  function handleUpdateSettings(patch) {
    setSettings((prev) => ({ ...prev, ...patch }))
    showToast('Settings saved!')
  }

  function handleUpdateUser(patch) {
    setUser((prev) => {
      if (!prev) return prev
      const next = { ...prev, ...patch }
      if (localStorage.getItem('photora_session')) {
        localStorage.setItem('photora_session', JSON.stringify(next))
      }
      return next
    })
    showToast('Profile updated!')
  }

  function handleClaimReward(reward) {
    if (claimedRewards.includes(reward.id)) return
    setClaimedRewards((prev) => [...prev, reward.id])
    if (reward.bonusXp) {
      setXp((x) => x + reward.bonusXp)
    }
    if (reward.type === 'frame' && reward.frameClass) {
      handleUpdateUser({ avatarFrame: reward.frameClass })
    } else if (reward.type === 'title' && reward.titleValue) {
      handleUpdateUser({ title: reward.titleValue })
    }
    if (settings.badgeAlerts) {
      triggerCelebration({
        icon: reward.icon,
        label: 'Reward Claimed!',
        title: reward.title,
        xp: reward.bonusXp || 0
      })
    } else {
      showToast(`Claimed ${reward.title}!`)
    }
  }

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
              onClick={() => handleNavigate('profile')}
              title={`${user.name} — Open Profile, Badges & Settings`}
              aria-label="Open profile and settings"
            >
              <span className={`user-avatar ${user.avatarFrame || ''}`}>
                {(user.name || 'P').charAt(0).toUpperCase()}
              </span>
              <span className="user-chip-name">{user.isGuest ? 'Guest' : user.name.split(' ')[0]}</span>
              {claimableRewardsCount > 0 && (
                <span className="reward-nav-dot" title={`${claimableRewardsCount} rewards ready`} />
              )}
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
        {tab === 'profile' && (
          <ProfileView
            user={user}
            onUpdateUser={handleUpdateUser}
            onSignOut={handleSignOut}
            onReplaySplash={() => setShowSplash(true)}
            dark={dark}
            onToggleDark={() => setDark((d) => !d)}
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onTestNotification={showToast}
            stats={stats}
            claimedRewards={claimedRewards}
            onClaimReward={handleClaimReward}
          />
        )}
        {tab === 'help' && <HelpView onNavigate={handleNavigate} onCopy={handleCopy} />}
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

      {celebration && (
        <div
          className={`celebration-banner ${settings.animations ? 'celebrate-anim' : ''}`}
          role="status"
          onClick={() => setCelebration(null)}
        >
          {settings.animations && (
            <div className="confetti-burst" aria-hidden="true">
              {Array.from({ length: 12 }, (_, idx) => (
                <span key={idx} className={`confetti-piece cp-${idx}`} />
              ))}
            </div>
          )}
          <div className="celebration-icon">{celebration.icon}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="celebration-label">{celebration.label}</div>
            <div className="celebration-title">{celebration.title}</div>
          </div>
          {celebration.xp > 0 && (
            <span className="lesson-xp-pill">+{celebration.xp} XP</span>
          )}
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

import { useState } from 'react'
import {
  Award,
  Bell,
  BellRing,
  Check,
  Edit3,
  LogOut,
  Moon,
  Play,
  Settings,
  Sparkles,
  Sun,
  User
} from 'lucide-react'
import { COUNTRIES } from '../data/laws.js'
import { ACHIEVEMENTS } from '../data/achievements.js'
import { AchievementsPanel } from './AchievementsPanel.jsx'

export function ProfileView({
  user,
  onUpdateUser,
  onSignOut,
  onReplaySplash,
  dark,
  onToggleDark,
  settings,
  onUpdateSettings,
  onTestNotification,
  stats,
  claimedRewards,
  onClaimReward
}) {
  const [section, setSection] = useState('badges') // 'badges' | 'settings'
  const [editing, setEditing] = useState(false)
  const [draftName, setDraftName] = useState(user?.name || '')
  const [draftRole, setDraftRole] = useState(user?.role || 'Street Photographer')
  const [draftCountry, setDraftCountry] = useState(user?.country || 'usa')

  const unlockedCount = ACHIEVEMENTS.filter((a) => a.current(stats) >= a.target).length
  const homeCountry = COUNTRIES.find((c) => c.id === user?.country) || COUNTRIES[0]
  const activeFrame = user?.avatarFrame || ''
  const activeTitle = user?.title || ''

  const browserPerm =
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'unsupported'

  function handleSaveProfile(e) {
    e.preventDefault()
    const cleanName = draftName.trim() || user?.name || 'Photographer'
    onUpdateUser({
      name: cleanName,
      role: draftRole.trim() || 'Photographer',
      country: draftCountry
    })
    setEditing(false)
  }

  async function handleEnableBrowserNotifications() {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      onTestNotification('Browser notifications are not supported on this device.')
      return
    }
    try {
      const result = await Notification.requestPermission()
      if (result === 'granted') {
        onUpdateSettings({ browserAlerts: true })
        new Notification('Photora Notifications Enabled! 📸', {
          body: 'You’ll get daily legal awareness reminders and achievement alerts.'
        })
      } else {
        onUpdateSettings({ browserAlerts: false })
        onTestNotification('Browser notifications were not granted — in-app alerts stay active!')
      }
    } catch {
      onTestNotification('Could not request browser permission.')
    }
  }

  return (
    <div className="profile-wrap">
      {/* User Profile Hero Card */}
      <section className="hero profile-hero">
        <div className="profile-hero-left">
          <div className={`profile-avatar-lg ${activeFrame}`}>
            <span>{(user?.name || 'P').charAt(0).toUpperCase()}</span>
          </div>
          <div style={{ minWidth: 0 }}>
            <span className="hero-badge" style={{ marginBottom: 8 }}>
              <Sparkles size={13} /> {activeTitle || (user?.isGuest ? 'Guest Explorer' : 'Photora Member')}
            </span>
            <h1 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}>
              {user?.name || 'Photographer'}
            </h1>
            <p style={{ marginTop: 4, opacity: 0.92 }}>
              {homeCountry.flag} {homeCountry.name} • {user?.role || 'Photographer'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
              <button
                type="button"
                className="btn btn-white"
                style={{ padding: '8px 15px', fontSize: '0.84rem' }}
                onClick={() => {
                  setDraftName(user?.name || '')
                  setDraftRole(user?.role || 'Street Photographer')
                  setDraftCountry(user?.country || 'usa')
                  setEditing((v) => !v)
                }}
              >
                <Edit3 size={14} /> {editing ? 'Cancel Edit' : 'Edit Profile'}
              </button>
              <button
                type="button"
                className="btn btn-glass"
                style={{ padding: '8px 15px', fontSize: '0.84rem' }}
                onClick={onSignOut}
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-glass">
            <div className="num">{stats.xp} XP</div>
            <div className="lbl">Awareness XP</div>
          </div>
          <div className="stat-glass">
            <div className="num">{unlockedCount}/{ACHIEVEMENTS.length}</div>
            <div className="lbl">Badges</div>
          </div>
          <div className="stat-glass">
            <div className="num">{stats.completedLessonsCount}</div>
            <div className="lbl">Lessons Done</div>
          </div>
          <div className="stat-glass">
            <div className="num">{stats.quizCount}</div>
            <div className="lbl">Quiz Runs</div>
          </div>
        </div>
      </section>

      {/* Inline Edit Profile Form */}
      {editing && (
        <form className="card profile-edit-card" onSubmit={handleSaveProfile}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <User size={19} color="#3B82F6" /> Update Profile Details
          </h3>
          <div className="grid-3" style={{ gap: 14 }}>
            <label className="field-label">
              <span>Display Name</span>
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Your name"
                maxLength={40}
              />
            </label>
            <label className="field-label">
              <span>Photography Role</span>
              <input
                type="text"
                value={draftRole}
                onChange={(e) => setDraftRole(e.target.value)}
                placeholder="Street Photographer"
                maxLength={36}
              />
            </label>
            <label className="field-label">
              <span>Home Country</span>
              <select
                value={draftCountry}
                onChange={(e) => setDraftCountry(e.target.value)}
              >
                {COUNTRIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 16 }}>
            <button type="button" className="btn btn-soft" onClick={() => setEditing(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={16} /> Save Changes
            </button>
          </div>
        </form>
      )}

      {/* Sub-navigation: Badges & Rewards vs Settings */}
      <div className="atlas-switcher" role="tablist" aria-label="Profile sections" style={{ marginBottom: 20 }}>
        <button
          role="tab"
          aria-selected={section === 'badges'}
          className={`atlas-switch-btn ${section === 'badges' ? 'active' : ''}`}
          onClick={() => setSection('badges')}
        >
          <Award size={16} /> Badges & Rewards ({unlockedCount}/{ACHIEVEMENTS.length})
        </button>
        <button
          role="tab"
          aria-selected={section === 'settings'}
          className={`atlas-switch-btn ${section === 'settings' ? 'active' : ''}`}
          onClick={() => setSection('settings')}
        >
          <Settings size={16} /> Settings & Notifications
        </button>
      </div>

      {section === 'badges' ? (
        <AchievementsPanel
          stats={stats}
          claimedRewards={claimedRewards}
          onClaimReward={onClaimReward}
          activeFrame={activeFrame}
          onSelectFrame={(frameClass) => onUpdateUser({ avatarFrame: frameClass })}
          activeTitle={activeTitle}
          onSelectTitle={(titleValue) => onUpdateUser({ title: titleValue })}
        />
      ) : (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Appearance & Preferences */}
          <div className="card settings-card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              {dark ? <Moon size={19} color="#A78BFA" /> : <Sun size={19} color="#D97706" />}
              Appearance & Experience
            </h3>

            <div className="settings-row">
              <div>
                <strong>Dark Mode</strong>
                <div className="muted" style={{ fontSize: '0.82rem' }}>
                  Switch between dark glassmorphism and crisp light mode.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={dark}
                aria-label="Toggle dark mode"
                className={`toggle-switch ${dark ? 'on' : ''}`}
                onClick={onToggleDark}
              >
                <span className="toggle-thumb" />
              </button>
            </div>

            <div className="settings-row">
              <div>
                <strong>Celebration Animations</strong>
                <div className="muted" style={{ fontSize: '0.82rem' }}>
                  Show confetti bursts when unlocking badges or claiming rewards.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.animations}
                aria-label="Toggle celebration animations"
                className={`toggle-switch ${settings.animations ? 'on' : ''}`}
                onClick={() => onUpdateSettings({ animations: !settings.animations })}
              >
                <span className="toggle-thumb" />
              </button>
            </div>

            <div className="settings-row">
              <div>
                <strong>Replay Splash Intro</strong>
                <div className="muted" style={{ fontSize: '0.82rem' }}>
                  Watch the animated Photora shutter intro again.
                </div>
              </div>
              <button type="button" className="btn btn-soft" style={{ padding: '7px 13px', fontSize: '0.8rem' }} onClick={onReplaySplash}>
                <Play size={14} /> Replay
              </button>
            </div>
          </div>

          {/* Notifications Settings */}
          <div className="card settings-card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Bell size={19} color="#10B981" /> Notifications & Reminders
            </h3>

            <div className="settings-row">
              <div>
                <strong>Badge & Reward Alerts</strong>
                <div className="muted" style={{ fontSize: '0.82rem' }}>
                  Notify me immediately when I unlock a new achievement.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.badgeAlerts}
                aria-label="Toggle badge alerts"
                className={`toggle-switch ${settings.badgeAlerts ? 'on' : ''}`}
                onClick={() => onUpdateSettings({ badgeAlerts: !settings.badgeAlerts })}
              >
                <span className="toggle-thumb" />
              </button>
            </div>

            <div className="settings-row">
              <div>
                <strong>Daily Legal Tip Reminder</strong>
                <div className="muted" style={{ fontSize: '0.82rem' }}>
                  Receive a friendly daily awareness tip nudge.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.dailyTips}
                aria-label="Toggle daily tip reminder"
                className={`toggle-switch ${settings.dailyTips ? 'on' : ''}`}
                onClick={() => onUpdateSettings({ dailyTips: !settings.dailyTips })}
              >
                <span className="toggle-thumb" />
              </button>
            </div>

            {settings.dailyTips && (
              <div className="settings-row">
                <div>
                  <strong>Preferred Reminder Time</strong>
                  <div className="muted" style={{ fontSize: '0.82rem' }}>
                    When you like to read your daily tip.
                  </div>
                </div>
                <input
                  type="time"
                  className="settings-time-input"
                  value={settings.reminderTime || '09:00'}
                  onChange={(e) => onUpdateSettings({ reminderTime: e.target.value })}
                  aria-label="Preferred reminder time"
                />
              </div>
            )}

            <div className="settings-row">
              <div>
                <strong>Quiz Streak Nudges</strong>
                <div className="muted" style={{ fontSize: '0.82rem' }}>
                  Remind me to keep my legal awareness streak going.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.quizNudges}
                aria-label="Toggle quiz streak nudges"
                className={`toggle-switch ${settings.quizNudges ? 'on' : ''}`}
                onClick={() => onUpdateSettings({ quizNudges: !settings.quizNudges })}
              >
                <span className="toggle-thumb" />
              </button>
            </div>

            <div className="settings-actions">
              <button
                type="button"
                className="btn btn-primary"
                style={{ padding: '9px 14px', fontSize: '0.82rem' }}
                onClick={handleEnableBrowserNotifications}
              >
                <BellRing size={14} />
                {browserPerm === 'granted' ? 'Browser Alerts Enabled' : 'Enable Browser Alerts'}
              </button>
              <button
                type="button"
                className="btn btn-soft"
                style={{ padding: '9px 14px', fontSize: '0.82rem' }}
                onClick={() => onTestNotification('Test alert: Stay sharp and capture responsibly! 📸')}
              >
                Send Test Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

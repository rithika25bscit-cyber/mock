import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  Gamepad2,
  HelpCircle,
  History,
  Sparkles,
  Trash2,
  TrendingUp,
  Trophy
} from 'lucide-react'
import { LESSONS } from '../data/lessons.js'

const BADGES = [
  { min: 40, name: 'Street Scholar', color: '#10B981', icon: '📸' },
  { min: 80, name: 'Privacy Pro', color: '#3B82F6', icon: '🛡️' },
  { min: 140, name: 'Global Shutter', color: '#8B5CF6', icon: '🌍' },
  { min: 220, name: 'Legal Legend', color: '#00E5A0', icon: '🏆' }
]

const MODE_META = {
  quiz: { label: '10-Question Quiz', icon: HelpCircle, color: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.16)' },
  game: { label: 'Legal or Illegal', icon: Gamepad2, color: '#10B981', bg: 'rgba(16, 185, 129, 0.16)' },
  wwyd: { label: 'What Would You Do?', icon: Compass, color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.16)' }
}

function formatDateTime(iso) {
  try {
    const d = new Date(iso)
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch {
    return ''
  }
}

export function ProgressView({
  xp,
  completedLessons,
  onToggleLesson,
  quizHistory,
  onClearHistory,
  onNavigate
}) {
  const [lessonFilter, setLessonFilter] = useState('all') // 'all' | 'done' | 'todo'
  const [historyFilter, setHistoryFilter] = useState('all') // 'all' | 'quiz' | 'game' | 'wwyd'

  const completedCount = completedLessons.length
  const totalLessons = LESSONS.length
  const lessonPct = Math.round((completedCount / totalLessons) * 100)

  const avgAccuracy = useMemo(() => {
    if (quizHistory.length === 0) return 0
    const sum = quizHistory.reduce((acc, item) => acc + (item.accuracy || 0), 0)
    return Math.round(sum / quizHistory.length)
  }, [quizHistory])

  const bestAccuracy = useMemo(() => {
    if (quizHistory.length === 0) return 0
    return Math.max(...quizHistory.map((item) => item.accuracy || 0))
  }, [quizHistory])

  const filteredLessons = useMemo(() => {
    return LESSONS.filter((lesson) => {
      const done = completedLessons.includes(lesson.id)
      if (lessonFilter === 'done') return done
      if (lessonFilter === 'todo') return !done
      return true
    })
  }, [completedLessons, lessonFilter])

  const filteredHistory = useMemo(() => {
    if (historyFilter === 'all') return quizHistory
    return quizHistory.filter((item) => item.mode === historyFilter)
  }, [quizHistory, historyFilter])

  const nextBadge = BADGES.find((b) => xp < b.min) || BADGES[BADGES.length - 1]
  const badgePct = Math.min(100, Math.round((xp / nextBadge.min) * 100))

  const milestoneMessage =
    lessonPct === 100
      ? 'All lessons completed! You are a certified Photora legal explorer.'
      : lessonPct >= 50
      ? 'Great momentum — over halfway through your awareness curriculum!'
      : lessonPct > 0
      ? 'Solid start! Keep checking off lessons as you explore.'
      : 'Start your learning journey by opening a lesson and marking it complete.'

  return (
    <div className="progress-wrap">
      <section className="hero" style={{ marginBottom: 22 }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="hero-badge">
            <TrendingUp size={15} /> Personal Learning Dashboard
          </span>
          <h1>Progress Tracker</h1>
          <p>
            Track completed photography law lessons, review your quiz and game history,
            and watch your awareness XP grow over time.
          </p>
          <div className="hero-actions">
            <button className="btn btn-white" onClick={() => onNavigate('quiz')}>
              Take a Quiz <ArrowRight size={17} />
            </button>
            <button className="btn btn-glass" onClick={() => onNavigate('atlas')}>
              Explore Atlas
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-glass">
            <div className="num">{completedCount}/{totalLessons}</div>
            <div className="lbl">Lessons Done</div>
          </div>
          <div className="stat-glass">
            <div className="num">{quizHistory.length}</div>
            <div className="lbl">Quiz Runs</div>
          </div>
          <div className="stat-glass">
            <div className="num">{avgAccuracy}%</div>
            <div className="lbl">Avg Score</div>
          </div>
          <div className="stat-glass">
            <div className="num">{xp} XP</div>
            <div className="lbl">Total XP</div>
          </div>
        </div>
      </section>

      {/* Overall Completion Bar + Next Badge */}
      <div className="grid-2" style={{ marginBottom: 22 }}>
        <div className="card progress-overview-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookOpen size={19} color="#3B82F6" /> Lesson Completion
            </h3>
            <span className="xp-chip" style={{ padding: '4px 11px', fontSize: '0.82rem' }}>
              {lessonPct}%
            </span>
          </div>
          <div className="progress-track" style={{ margin: '12px 0 10px', height: 12 }}>
            <div className="progress-fill" style={{ width: `${lessonPct}%` }} />
          </div>
          <p className="muted" style={{ fontSize: '0.88rem', lineHeight: 1.5 }}>{milestoneMessage}</p>
        </div>

        <div className="card progress-overview-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Award size={19} color="#10B981" /> Next Badge: {nextBadge.name}
            </h3>
            <span style={{ fontSize: '0.84rem', fontWeight: 800, color: nextBadge.color }}>
              {xp} / {nextBadge.min} XP
            </span>
          </div>
          <div className="progress-track" style={{ margin: '12px 0 10px', height: 12 }}>
            <div className="progress-fill" style={{ width: `${badgePct}%` }} />
          </div>
          <div className="progress-badge-row">
            {BADGES.map((b) => {
              const unlocked = xp >= b.min
              return (
                <span
                  key={b.name}
                  className={`progress-mini-badge ${unlocked ? 'unlocked' : ''}`}
                  title={`${b.name} (${b.min} XP)`}
                >
                  {b.icon} {b.name}
                </span>
              )
            })}
          </div>
        </div>
      </div>

      {/* Completed Lessons Section */}
      <div className="section-head">
        <div>
          <h2>Lessons Checklist</h2>
          <span className="muted" style={{ fontSize: '0.86rem' }}>
            Mark lessons complete as you finish them to earn bonus XP.
          </span>
        </div>
        <div className="pill-row" style={{ margin: 0 }}>
          {[
            { id: 'all', label: `All (${totalLessons})` },
            { id: 'done', label: `Completed (${completedCount})` },
            { id: 'todo', label: `Remaining (${totalLessons - completedCount})` }
          ].map((f) => (
            <button
              key={f.id}
              className={`filter-pill ${lessonFilter === f.id ? 'active' : ''}`}
              onClick={() => setLessonFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filteredLessons.length === 0 ? (
        <div className="card progress-empty">
          <CheckCircle2 size={32} color="#10B981" />
          <h3>
            {lessonFilter === 'done'
              ? 'No completed lessons yet'
              : 'Every lesson is complete!'}
          </h3>
          <p className="muted">
            {lessonFilter === 'done'
              ? 'Check off any lesson in the list to track your progress here.'
              : 'Amazing work — you have finished the entire Photora checklist.'}
          </p>
        </div>
      ) : (
        <div className="lesson-grid">
          {filteredLessons.map((lesson) => {
            const done = completedLessons.includes(lesson.id)
            return (
              <article
                key={lesson.id}
                className={`card lesson-card ${done ? 'lesson-done' : ''}`}
              >
                <div className="lesson-card-top">
                  <button
                    type="button"
                    className={`lesson-check-btn ${done ? 'checked' : ''}`}
                    onClick={() => onToggleLesson(lesson)}
                    aria-label={done ? `Mark ${lesson.title} incomplete` : `Mark ${lesson.title} complete`}
                  >
                    {done ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                  </button>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="lesson-meta-row">
                      <span className="lesson-emoji">{lesson.emoji}</span>
                      <span className="lesson-cat-pill">{lesson.category}</span>
                      <span className="muted" style={{ fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                        <Clock size={12} /> {lesson.duration}
                      </span>
                    </div>
                    <h3 className={`lesson-title ${done ? 'done-text' : ''}`}>{lesson.title}</h3>
                  </div>

                  <span className="lesson-xp-pill">+{lesson.xpReward} XP</span>
                </div>

                <p className="muted" style={{ fontSize: '0.84rem', lineHeight: 1.48 }}>
                  {lesson.description}
                </p>

                <div className="lesson-card-foot">
                  <button
                    type="button"
                    className="btn btn-soft"
                    style={{ padding: '7px 13px', fontSize: '0.8rem' }}
                    onClick={() => onToggleLesson(lesson)}
                  >
                    {done ? 'Completed ✓' : 'Mark Complete'}
                  </button>
                  <button
                    type="button"
                    className="auth-link"
                    style={{ fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    onClick={() => onNavigate(lesson.targetTab)}
                  >
                    Open Lesson <ArrowRight size={13} />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* Quiz & Game History Section */}
      <div className="section-head" style={{ marginTop: 32 }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <History size={22} color="#8B5CF6" /> Quiz & Game History
          </h2>
          <span className="muted" style={{ fontSize: '0.86rem' }}>
            {quizHistory.length > 0
              ? `Best score: ${bestAccuracy}% across ${quizHistory.length} completed ${quizHistory.length === 1 ? 'run' : 'runs'}`
              : 'Your completed quizzes and awareness games will appear here automatically.'}
          </span>
        </div>
        {quizHistory.length > 0 && (
          <button
            type="button"
            className="btn btn-soft"
            style={{ padding: '8px 13px', fontSize: '0.8rem', color: '#a78bfa' }}
            onClick={onClearHistory}
          >
            <Trash2 size={14} /> Clear History
          </button>
        )}
      </div>

      {quizHistory.length > 0 && (
        <div className="pill-row">
          {[
            { id: 'all', label: `All (${quizHistory.length})` },
            { id: 'quiz', label: '10-Question Quiz' },
            { id: 'game', label: 'Legal or Illegal' },
            { id: 'wwyd', label: 'What Would You Do?' }
          ].map((f) => (
            <button
              key={f.id}
              className={`filter-pill ${historyFilter === f.id ? 'active' : ''}`}
              onClick={() => setHistoryFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {filteredHistory.length === 0 ? (
        <div className="card progress-empty">
          <Trophy size={34} color="#8B5CF6" />
          <h3>
            {quizHistory.length === 0
              ? 'No quiz history recorded yet'
              : 'No runs for this mode yet'}
          </h3>
          <p className="muted" style={{ maxWidth: 420 }}>
            Complete a 10-Question Quiz, Legal or Illegal round, or What Would You Do? story
            to save your score and accuracy history automatically.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 8 }}
            onClick={() => onNavigate('quiz')}
          >
            <Sparkles size={15} /> Go to Quiz Arena
          </button>
        </div>
      ) : (
        <div className="history-list">
          {filteredHistory.map((entry) => {
            const meta = MODE_META[entry.mode] || MODE_META.quiz
            const ModeIcon = meta.icon
            const barColor =
              entry.accuracy >= 80
                ? '#10B981'
                : entry.accuracy >= 50
                ? '#3B82F6'
                : '#8B5CF6'
            return (
              <div key={entry.id} className="card history-item">
                <div className="history-item-main">
                  <span
                    className="history-mode-badge"
                    style={{ color: meta.color, background: meta.bg }}
                  >
                    <ModeIcon size={14} /> {entry.label || meta.label}
                  </span>
                  <span className="muted" style={{ fontSize: '0.78rem' }}>
                    {formatDateTime(entry.timestamp)}
                  </span>
                </div>

                <div className="history-item-stats">
                  <div className="history-score">
                    <strong>{entry.score}/{entry.total}</strong>
                    <span className="muted" style={{ fontSize: '0.78rem' }}>
                      {entry.accuracy}%
                    </span>
                  </div>

                  <div className="history-bar-wrap">
                    <div className="progress-track" style={{ margin: 0, height: 8 }}>
                      <div
                        className="progress-fill"
                        style={{ width: `${entry.accuracy}%`, background: barColor }}
                      />
                    </div>
                  </div>

                  <span className="lesson-xp-pill">+{entry.xpEarned || 0} XP</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

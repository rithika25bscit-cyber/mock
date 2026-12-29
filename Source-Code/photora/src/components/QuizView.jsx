import { useState } from 'react'
import { Award, CheckCircle2, Flame, RotateCcw, Sparkles, XCircle } from 'lucide-react'
import { QUIZ_QUESTIONS } from '../data/laws.js'

const BADGES = [
  { min: 40, name: 'Street Scholar', color: '#06D6A0', icon: '📸' },
  { min: 80, name: 'Privacy Pro', color: '#00B4D8', icon: '🛡️' },
  { min: 140, name: 'Global Shutter', color: '#FFB703', icon: '🌍' },
  { min: 220, name: 'Legal Legend', color: '#F72585', icon: '🏆' }
]

export function QuizView({ xp, onAddXp }) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = QUIZ_QUESTIONS[index]
  const progress = ((index + (finished ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100

  function handlePick(optIdx) {
    if (picked !== null) return
    setPicked(optIdx)
    if (optIdx === current.answer) {
      setScore((s) => s + 1)
      setStreak((st) => st + 1)
      onAddXp(20)
    } else {
      setStreak(0)
    }
  }

  function handleNext() {
    if (index + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true)
    } else {
      setIndex((i) => i + 1)
      setPicked(null)
    }
  }

  function handleRestart() {
    setIndex(0)
    setPicked(null)
    setScore(0)
    setStreak(0)
    setFinished(false)
  }

  return (
    <div>
      <div className="section-head" style={{ marginTop: 4 }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Legal Awareness Quiz Arena</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Answer real-world photography law questions and earn +20 XP for every correct answer.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <span className="xp-chip"><Flame size={15} /> Streak: {streak}</span>
          <span className="xp-chip" style={{ background: 'rgba(123,44,191,0.14)', color: '#7B2CBF' }}>
            <Sparkles size={15} /> Total: {xp} XP
          </span>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          {finished ? (
            <div style={{ textAlign: 'center', padding: '24px 12px' }}>
              <div style={{ fontSize: '3.4rem', marginBottom: 8 }}>🎉</div>
              <h2 style={{ fontSize: '1.8rem' }}>Quiz Complete!</h2>
              <p className="muted" style={{ marginTop: 8, fontSize: '1rem' }}>
                You scored <strong>{score} / {QUIZ_QUESTIONS.length}</strong> and earned{' '}
                <strong>{score * 20} XP</strong> this round!
              </p>
              <button className="btn btn-primary" style={{ marginTop: 22 }} onClick={handleRestart}>
                <RotateCcw size={16} /> Play Again
              </button>
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700 }}>
                <span className="muted">Question {index + 1} of {QUIZ_QUESTIONS.length}</span>
                <span style={{ color: 'var(--indigo)' }}>Score: {score}</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>

              <h2 style={{ fontSize: '1.3rem', lineHeight: 1.38, marginBottom: 18 }}>{current.q}</h2>

              <div style={{ display: 'grid', gap: 10 }}>
                {current.options.map((opt, i) => {
                  let cls = 'quiz-option'
                  if (picked !== null) {
                    if (i === current.answer) cls += ' correct'
                    else if (i === picked) cls += ' wrong'
                  }
                  return (
                    <button key={i} className={cls} disabled={picked !== null} onClick={() => handlePick(i)}>
                      {opt}
                    </button>
                  )
                })}
              </div>

              {picked !== null && (
                <div
                  style={{
                    marginTop: 18,
                    padding: 15,
                    borderRadius: 14,
                    background: picked === current.answer ? 'rgba(6,214,160,0.14)' : 'rgba(255,90,95,0.13)',
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start'
                  }}
                >
                  {picked === current.answer ? (
                    <CheckCircle2 size={20} color="#06D6A0" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <XCircle size={20} color="#FF5A5F" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
                    <strong>{picked === current.answer ? 'Spot on! +20 XP' : 'Not quite!'}</strong>{' '}
                    {current.explanation}
                  </div>
                </div>
              )}

              {picked !== null && (
                <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={handleNext}>
                  {index + 1 >= QUIZ_QUESTIONS.length ? 'See Results' : 'Next Question →'}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Award size={20} color="#FFB703" /> Your Awareness Badges
          </h3>
          <div style={{ display: 'grid', gap: 10 }}>
            {BADGES.map((b) => {
              const unlocked = xp >= b.min
              return (
                <div
                  key={b.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderRadius: 14,
                    background: unlocked ? `${b.color}20` : 'var(--bg-soft)',
                    border: `1px solid ${unlocked ? b.color : 'var(--border)'}`,
                    opacity: unlocked ? 1 : 0.65
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: '1.4rem' }}>{b.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{b.name}</div>
                      <div className="muted" style={{ fontSize: '0.78rem' }}>Unlocks at {b.min} XP</div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: unlocked ? b.color : 'var(--text-muted)' }}>
                    {unlocked ? 'UNLOCKED' : 'LOCKED'}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

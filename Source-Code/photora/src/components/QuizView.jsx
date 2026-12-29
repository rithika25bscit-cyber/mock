import { useMemo, useState } from 'react'
import { Award, CheckCircle2, Compass, Flame, Gamepad2, HelpCircle, RotateCcw, Share2, Sparkles, XCircle } from 'lucide-react'
import { QUIZ_QUESTIONS } from '../data/laws.js'
import { LegalGame } from './LegalGame.jsx'
import { WhatWouldYouDoGame } from './WhatWouldYouDoGame.jsx'

const BADGES = [
  { min: 40, name: 'Street Scholar', color: '#10B981', icon: '📸' },
  { min: 80, name: 'Privacy Pro', color: '#3B82F6', icon: '🛡️' },
  { min: 140, name: 'Global Shutter', color: '#8B5CF6', icon: '🌍' },
  { min: 220, name: 'Legal Legend', color: '#00E5A0', icon: '🏆' }
]

const QUIZ_LENGTH = 10

export function QuizView({ xp, onAddXp, onRecordQuiz }) {
  const [mode, setMode] = useState('game') // 'game' | 'quiz'
  const [round, setRound] = useState(0)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [history, setHistory] = useState([]) // [{ q, picked, answer, explanation, correct }]
  const [finished, setFinished] = useState(false)

  const questions = useMemo(() => {
    const start = (round * 2) % QUIZ_QUESTIONS.length
    const rotated = [...QUIZ_QUESTIONS.slice(start), ...QUIZ_QUESTIONS.slice(0, start)]
    return rotated.slice(0, QUIZ_LENGTH)
  }, [round])

  const current = questions[index]
  const progress = ((index + (finished ? 1 : 0)) / QUIZ_LENGTH) * 100
  const accuracy = Math.round((score / QUIZ_LENGTH) * 100)

  function getGrade() {
    if (score >= 9) return { title: 'Legal Legend!', emoji: '🏆', color: '#00E5A0' }
    if (score >= 7) return { title: 'Privacy Pro!', emoji: '🌟', color: '#10B981' }
    if (score >= 5) return { title: 'Street Scholar!', emoji: '📸', color: '#3B82F6' }
    return { title: 'Keep Exploring!', emoji: '🚀', color: '#8B5CF6' }
  }

  function handlePick(optIdx) {
    if (picked !== null) return
    const isCorrect = optIdx === current.answer
    setPicked(optIdx)
    setHistory((prev) => [
      ...prev,
      {
        q: current.q,
        picked: current.options[optIdx],
        correctOption: current.options[current.answer],
        explanation: current.explanation,
        isCorrect
      }
    ])
    if (isCorrect) {
      setScore((s) => s + 1)
      setStreak((st) => st + 1)
      onAddXp(20)
    } else {
      setStreak(0)
    }
  }

  function handleNext() {
    if (index + 1 >= QUIZ_LENGTH) {
      setFinished(true)
      if (onRecordQuiz) {
        onRecordQuiz({
          mode: 'quiz',
          label: '10-Question Quiz',
          score,
          total: QUIZ_LENGTH,
          accuracy: Math.round((score / QUIZ_LENGTH) * 100),
          xpEarned: score * 20
        })
      }
    } else {
      setIndex((i) => i + 1)
      setPicked(null)
    }
  }

  function handleRestart() {
    setRound((r) => r + 1)
    setIndex(0)
    setPicked(null)
    setScore(0)
    setStreak(0)
    setHistory([])
    setFinished(false)
  }

  async function handleShareScore() {
    const text = `📸 I scored ${score}/${QUIZ_LENGTH} (${accuracy}%) on the Photora 10-Question Photography Law Quiz! #Photora #KnowYourRights`
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Photora Quiz Score', text })
        return
      } catch (err) {
        if (err?.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Ignore clipboard failure silently
    }
  }

  const grade = getGrade()

  return (
    <div>
      <div className="section-head" style={{ marginTop: 4 }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Legal Awareness Arena</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Play the rapid-fire Legal or Illegal game or take the 10-question explained quiz.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <span className="xp-chip"><Flame size={15} /> Streak: {streak}</span>
          <span className="xp-chip" style={{ background: 'rgba(139,92,246,0.16)', borderColor: 'rgba(139,92,246,0.34)', color: '#a78bfa' }}>
            <Sparkles size={15} /> Total: {xp} XP
          </span>
        </div>
      </div>

      <div className="atlas-switcher" role="tablist" aria-label="Quiz Arena mode" style={{ marginBottom: 18 }}>
        <button
          role="tab"
          aria-selected={mode === 'game'}
          className={`atlas-switch-btn ${mode === 'game' ? 'active' : ''}`}
          onClick={() => setMode('game')}
        >
          <Gamepad2 size={16} /> Legal or Illegal
        </button>
        <button
          role="tab"
          aria-selected={mode === 'wwyd'}
          className={`atlas-switch-btn ${mode === 'wwyd' ? 'active' : ''}`}
          onClick={() => setMode('wwyd')}
        >
          <Compass size={16} /> What Would You Do?
        </button>
        <button
          role="tab"
          aria-selected={mode === 'quiz'}
          className={`atlas-switch-btn ${mode === 'quiz' ? 'active' : ''}`}
          onClick={() => setMode('quiz')}
        >
          <HelpCircle size={16} /> 10-Question Quiz
        </button>
      </div>

      {mode === 'game' ? (
        <LegalGame onAddXp={onAddXp} onRecordQuiz={onRecordQuiz} />
      ) : mode === 'wwyd' ? (
        <WhatWouldYouDoGame onAddXp={onAddXp} onRecordQuiz={onRecordQuiz} />
      ) : (
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          {finished ? (
            <div>
              <div style={{ textAlign: 'center', padding: '14px 8px 20px' }}>
                <div style={{ fontSize: '3.2rem', marginBottom: 6 }}>{grade.emoji}</div>
                <h2 style={{ fontSize: '1.85rem', color: grade.color }}>{grade.title}</h2>
                <p className="muted" style={{ marginTop: 8, fontSize: '1rem' }}>
                  You scored <strong>{score} / {QUIZ_LENGTH}</strong> ({accuracy}% accuracy) and earned{' '}
                  <strong>{score * 20} XP</strong>!
                </p>

                <div className="progress-track" style={{ maxWidth: 320, margin: '16px auto' }}>
                  <div className="progress-fill" style={{ width: `${accuracy}%` }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
                  <button className="btn btn-primary" onClick={handleRestart}>
                    <RotateCcw size={16} /> Play Again
                  </button>
                  <button className="btn btn-mint" onClick={handleShareScore}>
                    <Share2 size={16} /> Share Score
                  </button>
                </div>
              </div>

              <div className="quiz-review-list">
                <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>Answer Explanations Review</h3>
                {history.map((item, i) => (
                  <div
                    key={i}
                    className={`quiz-review-item ${item.isCorrect ? 'rev-correct' : 'rev-wrong'}`}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      {item.isCorrect ? (
                        <CheckCircle2 size={17} color="#10B981" style={{ flexShrink: 0, marginTop: 2 }} />
                      ) : (
                        <XCircle size={17} color="#8B5CF6" style={{ flexShrink: 0, marginTop: 2 }} />
                      )}
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                          Q{i + 1}. {item.q}
                        </div>
                        {!item.isCorrect && (
                          <div style={{ fontSize: '0.8rem', color: '#a78bfa', marginTop: 3 }}>
                            Your answer: {item.picked} • Correct: <strong>{item.correctOption}</strong>
                          </div>
                        )}
                        <div className="muted" style={{ fontSize: '0.81rem', lineHeight: 1.45, marginTop: 4 }}>
                          {item.explanation}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700 }}>
                <span className="muted">Question {index + 1} of {QUIZ_LENGTH}</span>
                <span style={{ color: '#10B981' }}>Score: {score} / {index + (picked !== null ? 1 : 0)}</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>

              <h2 style={{ fontSize: '1.28rem', lineHeight: 1.38, marginBottom: 18 }}>{current.q}</h2>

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
                    background: picked === current.answer ? 'rgba(16,185,129,0.14)' : 'rgba(139,92,246,0.14)',
                    border: `1px solid ${picked === current.answer ? 'rgba(16,185,129,0.34)' : 'rgba(139,92,246,0.34)'}`,
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start'
                  }}
                >
                  {picked === current.answer ? (
                    <CheckCircle2 size={20} color="#10B981" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <XCircle size={20} color="#8B5CF6" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
                    <strong>{picked === current.answer ? 'Spot on! +20 XP' : 'Not quite!'}</strong>{' '}
                    {current.explanation}
                  </div>
                </div>
              )}

              {picked !== null && (
                <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={handleNext}>
                  {index + 1 >= QUIZ_LENGTH ? 'See Score & Review →' : 'Next Question →'}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Award size={20} color="#10B981" /> Your Awareness Badges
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
      )}
    </div>
  )
}

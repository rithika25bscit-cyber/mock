import { useState } from 'react'
import { CheckCircle2, Flame, Heart, RotateCcw, Share2, Trophy, XCircle, Zap } from 'lucide-react'

const GAME_CARDS = [
  {
    id: 1,
    emoji: '🌅',
    region: 'USA • Public Sidewalk',
    scene: 'Photographing a city skyline at sunset from an open public sidewalk.',
    isLegal: true,
    label: 'Legal',
    reason: 'In the USA, anything visible in plain view from a public sidewalk is generally protected under the First Amendment.'
  },
  {
    id: 2,
    emoji: '✈️',
    region: 'Global • Airport',
    scene: 'Taking a close-up photo of airport X-ray security scanners and passport officers.',
    isLegal: false,
    label: 'Illegal / Restricted',
    reason: 'Security screening monitors and immigration checkpoints are strictly prohibited in nearly every airport worldwide.'
  },
  {
    id: 3,
    emoji: '🚑',
    region: 'UAE • Public Road',
    scene: 'Posting a video of a road accident and injured victims online without consent.',
    isLegal: false,
    label: 'Illegal / Restricted',
    reason: 'UAE Cybercrime Law strictly penalizes photographing or sharing accidents and identifiable victims without permission.'
  },
  {
    id: 4,
    emoji: '🏛️',
    region: 'UK • Public Square',
    scene: 'Photographing a famous permanent public sculpture in London for your portfolio.',
    isLegal: true,
    label: 'Legal',
    reason: 'The UK recognizes Freedom of Panorama for buildings and permanent sculptures located in public spaces.'
  },
  {
    id: 5,
    emoji: '🪟',
    region: 'Global • Residential',
    scene: 'Using a telephoto zoom lens from the street to shoot inside a neighbour’s bedroom window.',
    isLegal: false,
    label: 'Illegal / Restricted',
    reason: 'Zooming into a private home violates a person’s reasonable expectation of privacy almost everywhere.'
  },
  {
    id: 6,
    emoji: '🛡️',
    region: 'Sweden • Restricted Site',
    scene: 'Photographing a power facility marked with a yellow-and-blue “Skyddsobjekt” sign.',
    isLegal: false,
    label: 'Illegal / Restricted',
    reason: 'Skyddsobjekt signs designate protected security sites where photography is strictly prohibited by law.'
  },
  {
    id: 7,
    emoji: '🌳',
    region: 'Australia • City Park',
    scene: 'Taking a scenic wide photo of trees, joggers, and ducks in a public park.',
    isLegal: true,
    label: 'Legal',
    reason: 'Public park photography is broadly legal in Australia when respectful and non-harassing.'
  },
  {
    id: 8,
    emoji: '🏥',
    region: 'USA / EU • Hospital',
    scene: 'Snapping photos of other patients and medical charts in a clinic waiting room.',
    isLegal: false,
    label: 'Illegal / Restricted',
    reason: 'Medical privacy laws (HIPAA, GDPR) strictly protect patients, faces, and health records.'
  },
  {
    id: 9,
    emoji: '🛍️',
    region: 'Global • Advertising',
    scene: 'Using a stranger’s close-up candid portrait in a paid billboard ad without a release.',
    isLegal: false,
    label: 'Illegal / Restricted',
    reason: 'Commercial advertising almost universally requires a signed Model Release from recognizable people.'
  },
  {
    id: 10,
    emoji: '📸',
    region: 'Canada • Street',
    scene: 'Taking a picture of historic architecture from a public plaza in Toronto.',
    isLegal: true,
    label: 'Legal',
    reason: 'Public architectural photography from public property is broadly permitted across Canada.'
  },
  {
    id: 11,
    emoji: '🚁',
    region: 'India • Crowd Event',
    scene: 'Flying an unregistered drone directly over a packed festival crowd.',
    isLegal: false,
    label: 'Illegal / Restricted',
    reason: 'DGCA Digital Sky rules require registration and prohibit unsafe flight over uninvolved crowds.'
  },
  {
    id: 12,
    emoji: '🎪',
    region: 'Japan • Street Festival',
    scene: 'Taking wide colourful photos of glowing lanterns and parade floats in public.',
    isLegal: true,
    label: 'Legal',
    reason: 'Wide festival scenery and lanterns are welcome and widely photographed—just avoid intrusive close-ups of strangers.'
  }
]

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function LegalGame({ onAddXp, onRecordQuiz }) {
  const [deck, setDeck] = useState(() => shuffle(GAME_CARDS))
  const [index, setIndex] = useState(0)
  const [lives, setLives] = useState(3)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [result, setResult] = useState(null) // { ok, chosenLegal }
  const [gameOver, setGameOver] = useState(false)
  const [bestScore, setBestScore] = useState(() => Number(localStorage.getItem('photora_game_best') || '0'))

  const card = deck[index]
  const multiplier = streak >= 3 ? 2 : 1

  function updateBest(nextScore) {
    if (nextScore > bestScore) {
      setBestScore(nextScore)
      localStorage.setItem('photora_game_best', String(nextScore))
    }
  }

  function handleAnswer(chosenLegal) {
    if (result || gameOver) return
    const ok = chosenLegal === card.isLegal
    setResult({ ok, chosenLegal })

    if (ok) {
      const gained = 100 * multiplier
      const nextScore = score + gained
      setScore(nextScore)
      setStreak((s) => s + 1)
      setCorrectCount((c) => c + 1)
      updateBest(nextScore)
      if (onAddXp) onAddXp(15)
    } else {
      setStreak(0)
      setLives((l) => Math.max(0, l - 1))
    }
  }

  function handleNext() {
    if (lives === 0 || index + 1 >= deck.length) {
      setGameOver(true)
      if (onRecordQuiz) {
        onRecordQuiz({
          mode: 'game',
          label: 'Legal or Illegal',
          score: correctCount,
          total: deck.length,
          accuracy: Math.round((correctCount / deck.length) * 100),
          xpEarned: correctCount * 15
        })
      }
      return
    }
    setIndex((i) => i + 1)
    setResult(null)
  }

  function handleRestart() {
    setDeck(shuffle(GAME_CARDS))
    setIndex(0)
    setLives(3)
    setScore(0)
    setStreak(0)
    setCorrectCount(0)
    setResult(null)
    setGameOver(false)
  }

  async function handleShare() {
    const text = `🎮 I scored ${score} pts (${correctCount}/${deck.length} correct) in Photora’s “Legal or Illegal?” Photography Game! #Photora #KnowYourRights`
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Photora Game Score', text })
        return
      } catch (err) {
        if (err?.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Ignore silently
    }
  }

  const grade =
    correctCount >= 10
      ? { title: 'Master Shutter Judge!', emoji: '👑', color: '#00E5A0' }
      : correctCount >= 7
      ? { title: 'Street Law Pro!', emoji: '🏆', color: '#10B981' }
      : correctCount >= 4
      ? { title: 'Legal Explorer!', emoji: '📸', color: '#3B82F6' }
      : { title: 'Rookie Lens — Try Again!', emoji: '🚀', color: '#8B5CF6' }

  return (
    <div className="game-wrap">
      {/* Live Arcade HUD */}
      <div className="game-hud">
        <div className="game-stat">
          <Trophy size={16} color="#10B981" />
          <span>Score: <strong>{score}</strong></span>
        </div>
        <div className="game-stat">
          <Flame size={16} color="#60A5FA" />
          <span>Streak: <strong>{streak}</strong> {multiplier > 1 && <em className="game-combo">x{multiplier}</em>}</span>
        </div>
        <div className="game-stat">
          <span style={{ display: 'inline-flex', gap: 3 }}>
            {[0, 1, 2].map((h) => (
              <Heart
                key={h}
                size={16}
                fill={h < lives ? '#8B5CF6' : 'transparent'}
                color={h < lives ? '#8B5CF6' : 'var(--text-muted)'}
              />
            ))}
          </span>
        </div>
        <div className="game-stat">
          <Zap size={16} color="#00E5A0" />
          <span>Best: <strong>{bestScore}</strong></span>
        </div>
      </div>

      {gameOver ? (
        <div className="card game-end-card">
          <div style={{ fontSize: '3.6rem' }}>{grade.emoji}</div>
          <h2 style={{ fontSize: '1.9rem', color: grade.color, marginTop: 6 }}>{grade.title}</h2>
          <p className="muted" style={{ fontSize: '1rem', marginTop: 8 }}>
            Final Score: <strong>{score} pts</strong> • Correct: <strong>{correctCount} / {deck.length}</strong> • Best: <strong>{bestScore} pts</strong>
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
            <button className="btn btn-primary" onClick={handleRestart}>
              <RotateCcw size={16} /> Play Again
            </button>
            <button className="btn btn-mint" onClick={handleShare}>
              <Share2 size={16} /> Share Score
            </button>
          </div>
        </div>
      ) : (
        <div className={`card game-card ${result ? (result.ok ? 'game-ok' : 'game-miss') : ''}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <span className="status-badge" style={{ color: '#60A5FA', background: 'rgba(59,130,246,0.18)' }}>
              {card.region}
            </span>
            <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
              Card {index + 1} / {deck.length}
            </span>
          </div>

          <div className="progress-track" style={{ width: '100%', margin: '10px 0 4px' }}>
            <div className="progress-fill" style={{ width: `${((index + (result ? 1 : 0)) / deck.length) * 100}%` }} />
          </div>

          <div className="game-emoji">{card.emoji}</div>
          <h2 className="game-scene">{card.scene}</h2>

          {!result ? (
            <div className="game-btn-row">
              <button className="game-btn game-btn-legal" onClick={() => handleAnswer(true)}>
                <CheckCircle2 size={20} /> LEGAL
              </button>
              <button className="game-btn game-btn-illegal" onClick={() => handleAnswer(false)}>
                <XCircle size={20} /> ILLEGAL
              </button>
            </div>
          ) : (
            <div className="game-feedback" style={{ animation: 'fadeUp 0.22s ease' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                {result.ok ? (
                  <CheckCircle2 size={20} color="#10B981" />
                ) : (
                  <XCircle size={20} color="#8B5CF6" />
                )}
                <strong style={{ color: result.ok ? '#10B981' : '#a78bfa', fontSize: '1rem' }}>
                  {result.ok ? `Correct! +${100 * multiplier} pts (+15 XP)` : `Oops! It’s ${card.label}`}
                </strong>
              </div>
              <p className="muted" style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{card.reason}</p>
              <button className="btn btn-primary" style={{ marginTop: 14 }} onClick={handleNext}>
                {lives === 0 || index + 1 >= deck.length ? 'See Final Score →' : 'Next Scenario →'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

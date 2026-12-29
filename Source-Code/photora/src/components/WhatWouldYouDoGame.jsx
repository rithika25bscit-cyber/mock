import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Compass, RotateCcw, Sparkles, XCircle } from 'lucide-react'

const STORIES = [
  {
    id: 1,
    emoji: '☕',
    setting: 'Private Mall • Security Approach',
    prompt: 'You’re taking wide photos of a fountain inside a shopping mall. A security guard walks over and says, “No photography allowed here.” What would you do?',
    choices: [
      {
        text: 'Smile, lower your camera, and politely step outside onto the public sidewalk if you still want exterior shots.',
        rating: 'best',
        points: 100,
        outcome: 'Perfect move! Malls are private property and owners set photo rules. Respecting the guard keeps everything calm and lawful.'
      },
      {
        text: 'Argue loudly that you know your rights and keep shooting inside.',
        rating: 'bad',
        points: 0,
        outcome: 'Risky mistake. Private property owners can legally ask you to stop or leave—escalating can get you escorted out or banned.'
      },
      {
        text: 'Pretend to put the camera away, then secretly snap photos behind a pillar.',
        rating: 'risky',
        points: 40,
        outcome: 'Not ideal. Sneaking shots breaks trust and still violates the venue’s property policy.'
      }
    ]
  },
  {
    id: 2,
    emoji: '🇫🇷',
    setting: 'Paris Street • Close-Up Portrait',
    prompt: 'While visiting France, you capture an amazing candid close-up of a stranger’s expressive face. You want to post it publicly on Instagram. What would you do?',
    choices: [
      {
        text: 'Approach warmly, show the photo, and ask for permission before posting—or keep it private if you can’t ask.',
        rating: 'best',
        points: 100,
        outcome: 'Smart & respectful! France’s “Droit à l’image” strongly protects identifiable close-up images from non-consensual publication.'
      },
      {
        text: 'Post it immediately and tag the city because it was taken outdoors.',
        rating: 'bad',
        points: 0,
        outcome: 'Be careful! In France (and Germany), being outdoors does not automatically grant permission to publish close-up faces.'
      },
      {
        text: 'Crop it to a wider silhouette or back view so the person isn’t identifiable.',
        rating: 'risky',
        points: 40,
        outcome: 'Good fallback! Removing identifiability reduces privacy risk, though asking directly is always best when possible.'
      }
    ]
  },
  {
    id: 3,
    emoji: '✈️',
    setting: 'Airport • Security Screening',
    prompt: 'Your friend strikes a funny pose right next to the airport X-ray scanner and passport desk. They yell, “Take a quick selfie!” What would you do?',
    choices: [
      {
        text: 'Say “Let’s wait until after security!” and take the selfie at your departure gate.',
        rating: 'best',
        points: 100,
        outcome: 'Great judgment! Security scanners and immigration booths are strictly no-photo zones in airports worldwide.'
      },
      {
        text: 'Snap it really fast before any officer notices.',
        rating: 'bad',
        points: 0,
        outcome: 'Bad idea. Airport security takes checkpoint photography seriously—you could face questioning, fines, or miss your flight.'
      },
      {
        text: 'Try angling the camera slightly away while standing in the screening lane.',
        rating: 'risky',
        points: 40,
        outcome: 'Still risky. Even angled shots inside checkpoints can trigger security intervention.'
      }
    ]
  },
  {
    id: 4,
    emoji: '🏛️',
    setting: 'Art Museum • Dim Gallery',
    prompt: 'You see a breathtaking 400-year-old painting in a dim gallery with a clear “No Flash” sign. Your handheld shot looks slightly dark. What would you do?',
    choices: [
      {
        text: 'Keep flash OFF, brace your elbows, and raise ISO slightly for a clean natural-light shot.',
        rating: 'best',
        points: 100,
        outcome: 'Awesome! Flash bursts slowly degrade historic pigments and textiles. Raising ISO protects the artwork AND looks more natural.'
      },
      {
        text: 'Turn flash on just once because “one flash won’t hurt.”',
        rating: 'bad',
        points: 0,
        outcome: 'Not cool. If thousands of visitors say “just once,” the artwork suffers permanent light damage.'
      },
      {
        text: 'Use your phone’s bright flashlight to light up the painting.',
        rating: 'risky',
        points: 40,
        outcome: 'Avoid that too—direct bright LED light still exposes delicate paints and distracts other visitors.'
      }
    ]
  },
  {
    id: 5,
    emoji: '🧒',
    setting: 'Public Park • Kids & Bubbles',
    prompt: 'A child is chasing giant glowing soap bubbles in golden-hour light at a public park. It would make a joyful frame. What would you do?',
    choices: [
      {
        text: 'Find the parent or guardian nearby and ask politely before photographing—or skip the shot.',
        rating: 'best',
        points: 100,
        outcome: 'Gold standard! Asking guardian consent protects children’s privacy, builds trust, and keeps you completely safe legally.'
      },
      {
        text: 'Shoot a close-up quietly from behind a bush so you don’t interrupt.',
        rating: 'bad',
        points: 0,
        outcome: 'Never do this. Secretly photographing minors can alarm parents immediately and create serious legal and safety consequences.'
      },
      {
        text: 'Shoot only the floating bubbles against the sky with no child in frame.',
        rating: 'risky',
        points: 40,
        outcome: 'Safe creative pivot! Capturing the bubbles without recognizable kids keeps the magic while respecting privacy.'
      }
    ]
  },
  {
    id: 6,
    emoji: '🚁',
    setting: 'Beach Festival • Drone Launch',
    prompt: 'Sunset hits a packed beach music festival and you have your mini drone in your backpack. Everyone says, “Send it up!” What would you do?',
    choices: [
      {
        text: 'Keep the drone packed, check local airspace rules, and enjoy shooting safely from the ground.',
        rating: 'best',
        points: 100,
        outcome: 'Responsible pilot! Aviation rules worldwide strictly prohibit flying drones over uninvolved crowds without special permits.'
      },
      {
        text: 'Fly straight over the stage so you get the best Instagram reel.',
        rating: 'bad',
        points: 0,
        outcome: 'Dangerous and illegal in most countries! A single battery or signal failure over a crowd can cause serious injury and heavy fines.'
      },
      {
        text: 'Launch only for 30 seconds at low altitude over the sand.',
        rating: 'risky',
        points: 40,
        outcome: 'Still risky near festival crowds—always confirm official no-fly zones and keep safe distance from people.'
      }
    ]
  },
  {
    id: 7,
    emoji: '🚑',
    setting: 'City Street • Road Accident',
    prompt: 'A cyclist crashes near an intersection and paramedics arrive. People pull out phones to record for social media. What would you do?',
    choices: [
      {
        text: 'Keep your camera away, give emergency responders space, and only offer help if needed.',
        rating: 'best',
        points: 100,
        outcome: 'Compassionate & lawful! Posting accident victims violates dignity and carries severe fines under cybercrime/privacy laws (e.g., UAE).'
      },
      {
        text: 'Livestream the injured person’s face to get viral views.',
        rating: 'bad',
        points: 0,
        outcome: 'Deeply unethical and potentially illegal. Victims deserve privacy and medical responders must never be obstructed.'
      },
      {
        text: 'Take a distant photo of traffic backed up without showing any people.',
        rating: 'risky',
        points: 40,
        outcome: 'Less harmful than filming victims, though keeping clear of emergency scenes is still the safest choice.'
      }
    ]
  },
  {
    id: 8,
    emoji: '🏥',
    setting: 'Hospital • Waiting Room',
    prompt: 'You’re doing a personal documentary project about community life and pass a moody hospital waiting room. What would you do?',
    choices: [
      {
        text: 'Leave the room unphotographed unless you receive written hospital approval and patient consent.',
        rating: 'best',
        points: 100,
        outcome: 'Spot on! Medical privacy laws (HIPAA, GDPR, national codes) strongly protect vulnerable patients, faces, and health records.'
      },
      {
        text: 'Take photos of patients on the benches because you’re standing in a hallway.',
        rating: 'bad',
        points: 0,
        outcome: 'Major privacy violation. Patients inside clinics have a strong legal right not to be photographed without permission.'
      },
      {
        text: 'Ask the front desk how to apply for an official documentary permit.',
        rating: 'risky',
        points: 40,
        outcome: 'Good step! Formal requests through hospital communications are the right path for approved documentary work.'
      }
    ]
  }
]

export function WhatWouldYouDoGame({ onAddXp, onRecordQuiz }) {
  const [step, setStep] = useState(0)
  const [pickedIdx, setPickedIdx] = useState(null)
  const [totalPoints, setTotalPoints] = useState(0)
  const [bestCount, setBestCount] = useState(0)
  const [done, setDone] = useState(false)

  const story = STORIES[step]
  const maxPoints = STORIES.length * 100
  const pct = Math.round(((step + (done ? 1 : 0)) / STORIES.length) * 100)

  function handleChoose(idx) {
    if (pickedIdx !== null) return
    const choice = story.choices[idx]
    setPickedIdx(idx)
    setTotalPoints((p) => p + choice.points)
    if (choice.rating === 'best') {
      setBestCount((b) => b + 1)
      if (onAddXp) onAddXp(20)
    }
  }

  function handleNext() {
    if (step + 1 >= STORIES.length) {
      setDone(true)
      if (onRecordQuiz) {
        onRecordQuiz({
          mode: 'wwyd',
          label: 'What Would You Do?',
          score: bestCount,
          total: STORIES.length,
          accuracy: Math.round((totalPoints / maxPoints) * 100),
          xpEarned: bestCount * 20
        })
      }
    } else {
      setStep((s) => s + 1)
      setPickedIdx(null)
    }
  }

  function handleRestart() {
    setStep(0)
    setPickedIdx(null)
    setTotalPoints(0)
    setBestCount(0)
    setDone(false)
  }

  const chosen = pickedIdx !== null ? story.choices[pickedIdx] : null

  return (
    <div className="wwyd-wrap">
      <div className="game-hud">
        <div className="game-stat">
          <Compass size={16} color="#3B82F6" />
          <span>Scenario: <strong>{Math.min(step + 1, STORIES.length)} / {STORIES.length}</strong></span>
        </div>
        <div className="game-stat">
          <Sparkles size={16} color="#10B981" />
          <span>Best Choices: <strong>{bestCount}</strong></span>
        </div>
        <div className="game-stat">
          <span>Wisdom: <strong>{totalPoints} / {maxPoints}</strong></span>
        </div>
      </div>

      {done ? (
        <div className="card game-end-card">
          <div style={{ fontSize: '3.4rem' }}>{bestCount >= 6 ? '🏆' : bestCount >= 4 ? '🌟' : '📸'}</div>
          <h2 style={{ fontSize: '1.85rem', marginTop: 6, color: bestCount >= 6 ? '#00E5A0' : '#60A5FA' }}>
            {bestCount >= 6 ? 'Ethical Pro Photographer!' : bestCount >= 4 ? 'Thoughtful Creator!' : 'Rising Legal Explorer!'}
          </h2>
          <p className="muted" style={{ marginTop: 8, fontSize: '1rem' }}>
            You made <strong>{bestCount} / {STORIES.length}</strong> best decisions and scored{' '}
            <strong>{totalPoints} / {maxPoints}</strong> wisdom points!
          </p>
          <div className="progress-track" style={{ maxWidth: 340, margin: '18px auto' }}>
            <div className="progress-fill" style={{ width: `${Math.round((totalPoints / maxPoints) * 100)}%` }} />
          </div>
          <button className="btn btn-primary" onClick={handleRestart}>
            <RotateCcw size={16} /> Replay Scenarios
          </button>
        </div>
      ) : (
        <div className="card wwyd-card">
          <div className="progress-track" style={{ margin: '0 0 8px' }}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="flag-circle" style={{ fontSize: '1.55rem' }}>{story.emoji}</div>
            <div>
              <span className="status-badge" style={{ color: '#60A5FA', background: 'rgba(59,130,246,0.18)' }}>
                {story.setting}
              </span>
            </div>
          </div>

          <h2 style={{ fontSize: '1.25rem', lineHeight: 1.42, marginTop: 4 }}>{story.prompt}</h2>

          <div className="wwyd-choices">
            {story.choices.map((c, i) => {
              let cls = 'wwyd-choice'
              if (pickedIdx !== null) {
                if (c.rating === 'best') cls += ' wwyd-best'
                else if (i === pickedIdx && c.rating === 'bad') cls += ' wwyd-bad'
                else if (i === pickedIdx && c.rating === 'risky') cls += ' wwyd-risky'
                else cls += ' wwyd-muted'
              }
              return (
                <button
                  key={i}
                  className={cls}
                  disabled={pickedIdx !== null}
                  onClick={() => handleChoose(i)}
                >
                  <span className="wwyd-letter">{String.fromCharCode(65 + i)}</span>
                  <span style={{ flex: 1 }}>{c.text}</span>
                </button>
              )
            })}
          </div>

          {chosen && (
            <div
              className={`wwyd-outcome wwyd-out-${chosen.rating}`}
              style={{ animation: 'fadeUp 0.22s ease' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                {chosen.rating === 'best' ? (
                  <CheckCircle2 size={20} color="#10B981" />
                ) : chosen.rating === 'risky' ? (
                  <AlertTriangle size={20} color="#60A5FA" />
                ) : (
                  <XCircle size={20} color="#A78BFA" />
                )}
                <strong>
                  {chosen.rating === 'best'
                    ? 'Best Move! +100 pts (+20 XP)'
                    : chosen.rating === 'risky'
                    ? 'Okay / Risky — +40 pts'
                    : 'Not Recommended — +0 pts'}
                </strong>
              </div>
              <p className="muted" style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{chosen.outcome}</p>
              <button className="btn btn-primary" style={{ marginTop: 14 }} onClick={handleNext}>
                {step + 1 >= STORIES.length ? 'See My Rank →' : 'Next Scenario →'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

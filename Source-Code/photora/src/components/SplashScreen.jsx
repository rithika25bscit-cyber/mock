import { useEffect, useState } from 'react'
import { ArrowRight, Globe2, Sparkles } from 'lucide-react'

export function SplashScreen({ onFinish }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setExiting(true)
    }, 2700)

    const doneTimer = window.setTimeout(() => {
      onFinish()
    }, 3350)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onFinish])

  function handleSkip() {
    if (exiting) return
    setExiting(true)
    window.setTimeout(() => onFinish(), 480)
  }

  return (
    <div
      className={`splash-overlay ${exiting ? 'splash-exit' : ''}`}
      role="status"
      aria-label="Loading Photora"
    >
      {/* Ambient floating gradient orbs */}
      <div className="splash-orb splash-orb-a" />
      <div className="splash-orb splash-orb-b" />
      <div className="splash-orb splash-orb-c" />

      {/* Decorative bokeh rings */}
      <div className="splash-ring splash-ring-1" />
      <div className="splash-ring splash-ring-2" />

      {/* Skip control */}
      <button className="splash-skip" onClick={handleSkip} aria-label="Skip intro">
        Skip <ArrowRight size={14} />
      </button>

      {/* Center hero showcase */}
      <div className="splash-content">
        <div className="splash-logo-wrap">
          <div className="splash-flash-ring" />
          <svg
            className="splash-camera-svg"
            width="136"
            height="136"
            viewBox="0 0 140 140"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="spBodyGrad" x1="12" y1="22" x2="128" y2="118" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(255,255,255,0.98)" />
                <stop offset="100%" stopColor="rgba(255,244,255,0.88)" />
              </linearGradient>
              <linearGradient id="spLensRing" x1="36" y1="36" x2="104" y2="104" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4361EE" />
                <stop offset="35%" stopColor="#7B2CBF" />
                <stop offset="70%" stopColor="#F72585" />
                <stop offset="100%" stopColor="#FFB703" />
              </linearGradient>
              <linearGradient id="spLensGlass" x1="48" y1="48" x2="92" y2="92" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1B1630" />
                <stop offset="55%" stopColor="#2E2257" />
                <stop offset="100%" stopColor="#4361EE" />
              </linearGradient>
            </defs>

            {/* Camera top prism / viewfinder hump */}
            <path
              d="M46 38L54 25C55.8 22.2 58.9 20.5 62.2 20.5H77.8C81.1 20.5 84.2 22.2 86 25L94 38H46Z"
              fill="url(#spBodyGrad)"
            />
            {/* Shutter button */}
            <rect x="28" y="31" width="14" height="7" rx="3.5" fill="#FFB703" />

            {/* Camera main body */}
            <rect
              x="14"
              y="36"
              width="112"
              height="78"
              rx="26"
              fill="url(#spBodyGrad)"
            />

            {/* Soft colourful accent strip */}
            <rect
              x="14"
              y="52"
              width="112"
              height="8"
              fill="url(#spLensRing)"
              opacity="0.18"
            />

            {/* Flash indicator dot */}
            <circle className="splash-flash-dot" cx="106" cy="54" r="6" fill="#06D6A0" />

            {/* Outer gradient lens ring */}
            <circle cx="70" cy="75" r="31" fill="url(#spLensRing)" />
            <circle cx="70" cy="75" r="24" fill="url(#spLensGlass)" />

            {/* Rotating colourful aperture iris blades */}
            <g className="splash-iris">
              <path d="M70 55L81 71L70 75Z" fill="#FFB703" />
              <path d="M87.3 65L78.5 82.2L70 75Z" fill="#06D6A0" />
              <path d="M87.3 85L68.2 86.2L70 75Z" fill="#00B4D8" />
              <path d="M70 95L59 79L70 75Z" fill="#4361EE" />
              <path d="M52.7 85L61.5 67.8L70 75Z" fill="#F72585" />
              <path d="M52.7 65L71.8 63.8L70 75Z" fill="#FF5A5F" />
            </g>

            {/* Inner lens pupil & glass highlight */}
            <circle cx="70" cy="75" r="8.5" fill="#1B1630" stroke="#fff" strokeWidth="2.5" />
            <circle cx="66" cy="70.5" r="3" fill="rgba(255,255,255,0.85)" />
            <circle cx="74" cy="79" r="1.5" fill="rgba(255,255,255,0.55)" />
          </svg>
        </div>

        <div className="splash-pill">
          <Sparkles size={13} />
          <span>Public Photography Legal Awareness</span>
          <Globe2 size={13} />
        </div>

        <h1 className="splash-title brand-font">Photora</h1>
        <p className="splash-tagline">Capture Free. Know the Law.</p>

        <div className="splash-progress" aria-hidden="true">
          <div className="splash-progress-bar" />
        </div>
        <span className="splash-status">Loading global photography rights…</span>
      </div>
    </div>
  )
}

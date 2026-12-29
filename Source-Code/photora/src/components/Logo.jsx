export function PhotoraLogo({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="photoraGrad" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4361EE" />
          <stop offset="45%" stopColor="#7B2CBF" />
          <stop offset="78%" stopColor="#F72585" />
          <stop offset="100%" stopColor="#FFB703" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#photoraGrad)" />
      <circle cx="32" cy="32" r="16" fill="rgba(255,255,255,0.22)" />
      <circle cx="32" cy="32" r="11" stroke="#fff" strokeWidth="3.2" />
      <path d="M32 21L38 30L32 32Z" fill="#FFB703" />
      <path d="M43 32L34 38L32 32Z" fill="#06D6A0" />
      <path d="M32 43L26 34L32 32Z" fill="#00B4D8" />
      <path d="M21 32L30 26L32 32Z" fill="#FF5A5F" />
      <circle cx="32" cy="32" r="4.2" fill="#fff" />
      <circle cx="46" cy="18" r="3" fill="#fff" />
    </svg>
  )
}

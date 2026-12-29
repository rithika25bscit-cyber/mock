import { useState } from 'react'
import { Award, CheckCircle2, Gift, Lock, Sparkles } from 'lucide-react'
import { ACHIEVEMENTS, REWARDS, TIER_META } from '../data/achievements.js'

const CONFETTI_PIECES = Array.from({ length: 12 }, (_, i) => i)

export function AchievementsPanel({
  stats,
  claimedRewards,
  onClaimReward,
  activeFrame,
  onSelectFrame,
  activeTitle,
  onSelectTitle
}) {
  const [filter, setFilter] = useState('all') // 'all' | 'unlocked' | 'locked'
  const [burstId, setBurstId] = useState(null)

  const unlockedCount = ACHIEVEMENTS.filter((a) => a.current(stats) >= a.target).length
  const enhancedStats = { ...stats, unlockedCount }

  const visibleBadges = ACHIEVEMENTS.filter((a) => {
    const done = a.current(stats) >= a.target
    if (filter === 'unlocked') return done
    if (filter === 'locked') return !done
    return true
  })

  const claimableCount = REWARDS.filter(
    (r) => r.isEligible(enhancedStats) && !claimedRewards.includes(r.id)
  ).length

  function handleClaim(reward) {
    if (claimedRewards.includes(reward.id) || !reward.isEligible(enhancedStats)) return
    setBurstId(reward.id)
    window.setTimeout(() => setBurstId((prev) => (prev === reward.id ? null : prev)), 1100)
    onClaimReward(reward)
  }

  return (
    <div className="ach-wrap">
      {/* Rewards Vault */}
      <div className="section-head" style={{ marginTop: 4 }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Gift size={22} color="#10B981" /> Rewards Vault
            {claimableCount > 0 && (
              <span className="ach-claim-dot">{claimableCount} ready</span>
            )}
          </h2>
          <span className="muted" style={{ fontSize: '0.86rem' }}>
            Claim bonus XP, glowing avatar frames, and exclusive profile titles as you progress.
          </span>
        </div>
      </div>

      <div className="reward-grid">
        {REWARDS.map((reward) => {
          const eligible = reward.isEligible(enhancedStats)
          const claimed = claimedRewards.includes(reward.id)
          const isBursting = burstId === reward.id
          const isEquippedFrame = reward.type === 'frame' && activeFrame === reward.frameClass
          const isEquippedTitle = reward.type === 'title' && activeTitle === reward.titleValue

          return (
            <article
              key={reward.id}
              className={`card reward-card ${claimed ? 'reward-claimed' : eligible ? 'reward-ready' : 'reward-locked'}`}
            >
              {isBursting && (
                <div className="confetti-burst" aria-hidden="true">
                  {CONFETTI_PIECES.map((idx) => (
                    <span key={idx} className={`confetti-piece cp-${idx}`} />
                  ))}
                </div>
              )}

              <div className="reward-top">
                <div className={`reward-icon-orb ${eligible && !claimed ? 'float-anim' : ''}`}>
                  {reward.icon}
                </div>
                <span className="lesson-xp-pill">+{reward.bonusXp} XP</span>
              </div>

              <h3 style={{ fontSize: '1.05rem' }}>{reward.title}</h3>
              <p className="muted" style={{ fontSize: '0.83rem', lineHeight: 1.48, flex: 1 }}>
                {reward.description}
              </p>

              <div className="reward-foot">
                {claimed ? (
                  reward.type === 'frame' ? (
                    <button
                      type="button"
                      className={`btn ${isEquippedFrame ? 'btn-mint' : 'btn-soft'}`}
                      style={{ padding: '7px 13px', fontSize: '0.78rem', width: '100%' }}
                      onClick={() => onSelectFrame(isEquippedFrame ? '' : reward.frameClass)}
                    >
                      {isEquippedFrame ? 'Frame Equipped ✓' : 'Equip Frame'}
                    </button>
                  ) : reward.type === 'title' ? (
                    <button
                      type="button"
                      className={`btn ${isEquippedTitle ? 'btn-mint' : 'btn-soft'}`}
                      style={{ padding: '7px 13px', fontSize: '0.78rem', width: '100%' }}
                      onClick={() => onSelectTitle(isEquippedTitle ? '' : reward.titleValue)}
                    >
                      {isEquippedTitle ? 'Title Equipped ✓' : 'Equip Title'}
                    </button>
                  ) : (
                    <span className="reward-claimed-tag">
                      <CheckCircle2 size={15} /> Claimed
                    </span>
                  )
                ) : eligible ? (
                  <button
                    type="button"
                    className="btn btn-primary reward-claim-btn"
                    style={{ width: '100%', padding: '9px 14px', fontSize: '0.83rem' }}
                    onClick={() => handleClaim(reward)}
                  >
                    <Sparkles size={15} /> Claim Reward
                  </button>
                ) : (
                  <span className="reward-req-tag">
                    <Lock size={13} /> {reward.reqText}
                  </span>
                )}
              </div>
            </article>
          )
        })}
      </div>

      {/* Achievement Badges Grid */}
      <div className="section-head" style={{ marginTop: 28 }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={22} color="#8B5CF6" /> Achievement Badges ({unlockedCount}/{ACHIEVEMENTS.length})
          </h2>
          <span className="muted" style={{ fontSize: '0.86rem' }}>
            Unlock shiny badges automatically by learning laws, saving guides, and acing quizzes.
          </span>
        </div>
        <div className="pill-row" style={{ margin: 0 }}>
          {[
            { id: 'all', label: `All (${ACHIEVEMENTS.length})` },
            { id: 'unlocked', label: `Unlocked (${unlockedCount})` },
            { id: 'locked', label: `Locked (${ACHIEVEMENTS.length - unlockedCount})` }
          ].map((f) => (
            <button
              key={f.id}
              className={`filter-pill ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="badge-grid">
        {visibleBadges.map((badge) => {
          const tier = TIER_META[badge.tier]
          const cur = Math.min(badge.current(stats), badge.target)
          const unlocked = cur >= badge.target
          const pct = Math.round((cur / badge.target) * 100)

          return (
            <article
              key={badge.id}
              className={`card badge-card ${unlocked ? 'badge-unlocked' : 'badge-locked'}`}
              style={{ '--badge-color': tier.color, '--badge-glow': tier.glow }}
            >
              <div className="badge-top">
                <div className={`badge-medal ${unlocked ? 'badge-shine' : ''}`}>
                  <span>{badge.icon}</span>
                </div>
                <span
                  className="status-badge"
                  style={{ color: tier.color, background: tier.bg }}
                >
                  {tier.label}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: '1.04rem', marginBottom: 3 }}>{badge.title}</h3>
                <p className="muted" style={{ fontSize: '0.82rem', lineHeight: 1.45 }}>
                  {badge.description}
                </p>
              </div>

              <div className="badge-progress-wrap">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700 }}>
                  <span style={{ color: unlocked ? tier.color : 'var(--text-muted)' }}>
                    {unlocked ? 'Unlocked!' : `${cur} / ${badge.target}`}
                  </span>
                  <span style={{ color: '#a78bfa' }}>+{badge.xpBonus} XP</span>
                </div>
                <div className="progress-track" style={{ margin: '6px 0 0', height: 7 }}>
                  <div
                    className="progress-fill"
                    style={{ width: `${pct}%`, background: unlocked ? tier.color : undefined }}
                  />
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

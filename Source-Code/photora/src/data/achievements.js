import { LESSONS } from './lessons.js'

export const TIER_META = {
  bronze: { label: 'Bronze', color: '#D97706', bg: 'rgba(217, 119, 6, 0.16)', glow: 'rgba(217, 119, 6, 0.35)' },
  silver: { label: 'Silver', color: '#60A5FA', bg: 'rgba(96, 165, 250, 0.16)', glow: 'rgba(96, 165, 250, 0.35)' },
  gold: { label: 'Gold', color: '#10B981', bg: 'rgba(16, 185, 129, 0.18)', glow: 'rgba(16, 185, 129, 0.4)' },
  diamond: { label: 'Diamond', color: '#A78BFA', bg: 'rgba(167, 139, 250, 0.2)', glow: 'rgba(167, 139, 250, 0.45)' }
}

export const ACHIEVEMENTS = [
  {
    id: 'first-xp',
    title: 'First Spark',
    description: 'Earn your first 20 Awareness XP.',
    icon: '✨',
    tier: 'bronze',
    xpBonus: 15,
    current: (s) => s.xp,
    target: 20
  },
  {
    id: 'first-lesson',
    title: 'Quick Learner',
    description: 'Complete your first photography law lesson.',
    icon: '📘',
    tier: 'bronze',
    xpBonus: 20,
    current: (s) => s.completedLessonsCount,
    target: 1
  },
  {
    id: 'first-quiz',
    title: 'Quiz Rookie',
    description: 'Finish any quiz or awareness game once.',
    icon: '🎮',
    tier: 'bronze',
    xpBonus: 20,
    current: (s) => s.quizCount,
    target: 1
  },
  {
    id: 'saved-explorer',
    title: 'World Bookmark',
    description: 'Save 3 or more countries for offline reference.',
    icon: '🌍',
    tier: 'silver',
    xpBonus: 25,
    current: (s) => s.savedCount,
    target: 3
  },
  {
    id: 'street-scholar',
    title: 'Street Scholar',
    description: 'Reach 80 Awareness XP.',
    icon: '📸',
    tier: 'silver',
    xpBonus: 30,
    current: (s) => s.xp,
    target: 80
  },
  {
    id: 'half-curriculum',
    title: 'Halfway Hero',
    description: `Complete 4 of ${LESSONS.length} core lessons.`,
    icon: '🧭',
    tier: 'silver',
    xpBonus: 35,
    current: (s) => s.completedLessonsCount,
    target: 4
  },
  {
    id: 'sharp-mind',
    title: 'Sharp Eye',
    description: 'Score 80% or higher on any quiz or game.',
    icon: '🎯',
    tier: 'gold',
    xpBonus: 40,
    current: (s) => s.bestAccuracy,
    target: 80
  },
  {
    id: 'quiz-veteran',
    title: 'Arena Veteran',
    description: 'Complete 3 quiz or game sessions.',
    icon: '🔥',
    tier: 'gold',
    xpBonus: 45,
    current: (s) => s.quizCount,
    target: 3
  },
  {
    id: 'curriculum-master',
    title: 'Law Graduate',
    description: `Complete all ${LESSONS.length} photography law lessons.`,
    icon: '🎓',
    tier: 'diamond',
    xpBonus: 75,
    current: (s) => s.completedLessonsCount,
    target: LESSONS.length
  },
  {
    id: 'legal-legend',
    title: 'Legal Legend',
    description: 'Reach 220 Awareness XP across Photora.',
    icon: '🏆',
    tier: 'diamond',
    xpBonus: 100,
    current: (s) => s.xp,
    target: 220
  }
]

export const REWARDS = [
  {
    id: 'frame-neon',
    type: 'frame',
    title: 'Prism Aura Frame',
    description: 'Unlock an animated gradient ring around your profile avatar.',
    icon: '🌈',
    xpCost: 0,
    reqText: 'Unlock 2 Badges',
    isEligible: (s) => s.unlockedCount >= 2,
    frameClass: 'frame-prism',
    bonusXp: 25
  },
  {
    id: 'xp-chest-1',
    type: 'xp',
    title: 'Explorer XP Crate',
    description: 'Claim a bonus +50 XP boost to level up faster.',
    icon: '🎁',
    xpCost: 0,
    reqText: 'Complete 1 Lesson',
    isEligible: (s) => s.completedLessonsCount >= 1,
    bonusXp: 50
  },
  {
    id: 'title-guardian',
    type: 'title',
    title: 'Title: Rights Guardian',
    description: 'Display the "Rights Guardian" title on your profile.',
    icon: '🛡️',
    xpCost: 0,
    reqText: 'Reach 80 XP',
    isEligible: (s) => s.xp >= 80,
    titleValue: 'Rights Guardian',
    bonusXp: 30
  },
  {
    id: 'frame-emerald',
    type: 'frame',
    title: 'Emerald Shield Frame',
    description: 'Unlock a glowing emerald pulse ring for your avatar.',
    icon: '💎',
    xpCost: 0,
    reqText: 'Score 80%+ on a Quiz',
    isEligible: (s) => s.bestAccuracy >= 80,
    frameClass: 'frame-emerald',
    bonusXp: 40
  },
  {
    id: 'xp-chest-2',
    type: 'xp',
    title: 'Master XP Vault',
    description: 'Claim a massive +100 XP reward for dedicated learners.',
    icon: '⚡',
    xpCost: 0,
    reqText: 'Unlock 5 Badges',
    isEligible: (s) => s.unlockedCount >= 5,
    bonusXp: 100
  },
  {
    id: 'title-legend',
    type: 'title',
    title: 'Title: Legal Legend',
    description: 'Earn the prestigious "Legal Legend" profile title.',
    icon: '👑',
    xpCost: 0,
    reqText: 'Reach 220 XP',
    isEligible: (s) => s.xp >= 220,
    titleValue: 'Legal Legend',
    bonusXp: 80
  }
]

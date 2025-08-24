import { getAllDiagnosticProgress, getPhaseData } from '@/lib/dashboard-tracking'
import { getActivities } from '@/lib/activity-manager'

interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  points: number
  unlocked: boolean
  unlockedAt?: number
  category: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

interface Level {
  level: number
  name: string
  pointsRequired: number
  rewards: string[]
  unlocked: boolean
  progress: number
}

interface Challenge {
  id: string
  name: string
  description: string
  type: 'daily' | 'weekly' | 'monthly' | 'special'
  target: number
  current: number
  reward: number
  expiresAt: number
  completed: boolean
}

interface GamificationData {
  totalPoints: number
  currentLevel: Level
  achievements: Achievement[]
  challenges: Challenge[]
  leaderboard: any[]
  streak: number
  nextMilestone: string
}

export async function gamification(action: string, data: any): Promise<any> {
  switch (action) {
    case 'get-user-progress':
      return await getUserProgress(data)
    case 'unlock-achievement':
      return await unlockAchievement(data)
    case 'complete-challenge':
      return await completeChallenge(data)
    case 'get-leaderboard':
      return await getLeaderboard(data)
    case 'get-streak-info':
      return await getStreakInfo(data)
    case 'get-next-milestones':
      return await getNextMilestones(data)
    default:
      throw new Error('Unknown action')
  }
}

async function getUserProgress(data: any): Promise<GamificationData> {
  const diagnostics = getAllDiagnosticProgress()
  const activities = getActivities()
  
  // Calculate total points
  const totalPoints = calculateTotalPoints(diagnostics, activities)
  
  // Get current level
  const currentLevel = calculateCurrentLevel(totalPoints)
  
  // Get achievements
  const achievements = generateAchievements(diagnostics, activities)
  
  // Get challenges
  const challenges = generateChallenges(diagnostics, activities)
  
  // Calculate streak
  const streak = calculateStreak(activities)
  
  // Get next milestone
  const nextMilestone = getNextMilestone(totalPoints, currentLevel)
  
  return {
    totalPoints,
    currentLevel,
    achievements,
    challenges,
    leaderboard: [], // Will be populated separately
    streak,
    nextMilestone
  }
}

async function unlockAchievement(data: any): Promise<any> {
  const { achievementId } = data
  const diagnostics = getAllDiagnosticProgress()
  const activities = getActivities()
  
  const achievements = generateAchievements(diagnostics, activities)
  const achievement = achievements.find(a => a.id === achievementId)
  
  if (!achievement) {
    throw new Error('Achievement not found')
  }
  
  if (achievement.unlocked) {
    return { message: 'Achievement already unlocked', achievement }
  }
  
  // Unlock achievement
  achievement.unlocked = true
  achievement.unlockedAt = Date.now()
  
  // Add points
  const pointsEarned = achievement.points
  
  return {
    message: `Achievement unlocked: ${achievement.name}`,
    achievement,
    pointsEarned,
    newTotalPoints: calculateTotalPoints(diagnostics, activities) + pointsEarned
  }
}

async function completeChallenge(data: any): Promise<any> {
  const { challengeId } = data
  const diagnostics = getAllDiagnosticProgress()
  const activities = getActivities()
  
  const challenges = generateChallenges(diagnostics, activities)
  const challenge = challenges.find(c => c.id === challengeId)
  
  if (!challenge) {
    throw new Error('Challenge not found')
  }
  
  if (challenge.completed) {
    return { message: 'Challenge already completed', challenge }
  }
  
  // Complete challenge
  challenge.completed = true
  challenge.current = challenge.target
  
  // Add points
  const pointsEarned = challenge.reward
  
  return {
    message: `Challenge completed: ${challenge.name}`,
    challenge,
    pointsEarned,
    newTotalPoints: calculateTotalPoints(diagnostics, activities) + pointsEarned
  }
}

async function getLeaderboard(data: any): Promise<any> {
  // This would typically connect to a database
  // For now, we'll generate mock leaderboard data
  const mockLeaderboard = [
    { rank: 1, name: 'Business Pro', points: 2500, level: 8 },
    { rank: 2, name: 'Growth Master', points: 2100, level: 7 },
    { rank: 3, name: 'Strategy Expert', points: 1800, level: 6 },
    { rank: 4, name: 'You', points: 1200, level: 4, isCurrentUser: true },
    { rank: 5, name: 'Startup Hero', points: 900, level: 3 }
  ]
  
  return {
    leaderboard: mockLeaderboard,
    userRank: 4,
    totalParticipants: 150
  }
}

async function getStreakInfo(data: any): Promise<any> {
  const activities = getActivities()
  const streak = calculateStreak(activities)
  
  const streakRewards = {
    3: { points: 50, message: '3-day streak! Keep it up!' },
    7: { points: 150, message: 'Week warrior! Amazing consistency!' },
    14: { points: 300, message: 'Two weeks strong! You\'re unstoppable!' },
    30: { points: 750, message: 'Monthly master! Legendary dedication!' }
  }
  
  const nextStreakReward = Object.entries(streakRewards)
    .find(([days]) => parseInt(days) > streak)
  
  return {
    currentStreak: streak,
    nextReward: nextStreakReward ? {
      days: parseInt(nextStreakReward[0]),
      points: nextStreakReward[1].points,
      message: nextStreakReward[1].message
    } : null,
    streakHistory: getStreakHistory(activities)
  }
}

async function getNextMilestones(data: any): Promise<any> {
  const diagnostics = getAllDiagnosticProgress()
  const activities = getActivities()
  const totalPoints = calculateTotalPoints(diagnostics, activities)
  
  const milestones = [
    { type: 'points', target: 1000, reward: 100, description: 'Reach 1,000 points' },
    { type: 'tools', target: 3, reward: 200, description: 'Complete 3 tools' },
    { type: 'streak', target: 7, reward: 150, description: '7-day learning streak' },
    { type: 'score', target: 90, reward: 300, description: 'Achieve 90% on any tool' },
    { type: 'attempts', target: 10, reward: 250, description: 'Complete 10 diagnostic attempts' }
  ]
  
  const progress = milestones.map(milestone => {
    let current = 0
    let completed = false
    
    switch (milestone.type) {
      case 'points':
        current = totalPoints
        completed = totalPoints >= milestone.target
        break
      case 'tools':
        current = diagnostics.filter(d => d.completed).length
        completed = current >= milestone.target
        break
      case 'streak':
        current = calculateStreak(activities)
        completed = current >= milestone.target
        break
      case 'score':
        current = Math.max(...diagnostics.map(d => d.latestScore))
        completed = current >= milestone.target
        break
      case 'attempts':
        current = diagnostics.reduce((sum, d) => sum + (d.attemptCount || 0), 0)
        completed = current >= milestone.target
        break
    }
    
    return {
      ...milestone,
      current,
      completed,
      progress: Math.min(100, (current / milestone.target) * 100)
    }
  })
  
  return {
    milestones: progress,
    nextMilestone: progress.find(m => !m.completed),
    completedMilestones: progress.filter(m => m.completed).length
  }
}

function calculateTotalPoints(diagnostics: any[], activities: any[]): number {
  let points = 0
  
  // Points for completed diagnostics
  diagnostics.forEach(diagnostic => {
    if (diagnostic.completed) {
      points += diagnostic.latestScore * 2 // 2 points per percentage
      points += (diagnostic.attemptCount || 0) * 10 // 10 points per attempt
    }
  })
  
  // Points for activities
  activities.forEach(activity => {
    switch (activity.type) {
      case 'diagnostic_completed':
        points += 50
        break
      case 'report_viewed':
        points += 5
        break
      case 'report_sent':
        points += 25
        break
    }
  })
  
  // Points for achievements
  const achievements = generateAchievements(diagnostics, activities)
  points += achievements.filter(a => a.unlocked).reduce((sum, a) => sum + a.points, 0)
  
  // Points for challenges
  const challenges = generateChallenges(diagnostics, activities)
  points += challenges.filter(c => c.completed).reduce((sum, c) => sum + c.reward, 0)
  
  return points
}

function calculateCurrentLevel(totalPoints: number): Level {
  const levels = [
    { level: 1, name: 'Novice', pointsRequired: 0 },
    { level: 2, name: 'Apprentice', pointsRequired: 100 },
    { level: 3, name: 'Learner', pointsRequired: 300 },
    { level: 4, name: 'Practitioner', pointsRequired: 600 },
    { level: 5, name: 'Specialist', pointsRequired: 1000 },
    { level: 6, name: 'Expert', pointsRequired: 1500 },
    { level: 7, name: 'Master', pointsRequired: 2200 },
    { level: 8, name: 'Grandmaster', pointsRequired: 3000 }
  ]
  
  const currentLevel = levels.reduce((current, level) => {
    if (totalPoints >= level.pointsRequired) {
      return level
    }
    return current
  })
  
  const nextLevel = levels.find(l => l.level === currentLevel.level + 1)
  const progress = nextLevel ? 
    ((totalPoints - currentLevel.pointsRequired) / (nextLevel.pointsRequired - currentLevel.pointsRequired)) * 100 : 100
  
  return {
    ...currentLevel,
    unlocked: true,
    progress: Math.min(100, Math.max(0, progress)),
    rewards: getLevelRewards(currentLevel.level)
  }
}

function generateAchievements(diagnostics: any[], activities: any[]): Achievement[] {
  const achievements: Achievement[] = [
    {
      id: 'first-diagnostic',
      name: 'First Steps',
      description: 'Complete your first diagnostic',
      icon: '🎯',
      points: 50,
      unlocked: diagnostics.some(d => d.completed),
      category: 'beginner'
    },
    {
      id: 'perfect-score',
      name: 'Perfect Score',
      description: 'Achieve 100% on any diagnostic',
      icon: '🏆',
      points: 200,
      unlocked: diagnostics.some(d => d.latestScore === 100),
      category: 'advanced'
    },
    {
      id: 'three-tools',
      name: 'Triple Threat',
      description: 'Complete 3 different tools',
      icon: '⭐',
      points: 150,
      unlocked: diagnostics.filter(d => d.completed).length >= 3,
      category: 'intermediate'
    },
    {
      id: 'improvement-master',
      name: 'Improvement Master',
      description: 'Improve your score by 20+ points on any tool',
      icon: '📈',
      points: 100,
      unlocked: diagnostics.some(d => 
        d.attempts && d.attempts.length > 1 && 
        (d.attempts[d.attempts.length - 1].score - d.attempts[0].score) >= 20
      ),
      category: 'intermediate'
    },
    {
      id: 'streak-warrior',
      name: 'Streak Warrior',
      description: 'Maintain a 7-day learning streak',
      icon: '🔥',
      points: 150,
      unlocked: calculateStreak(activities) >= 7,
      category: 'advanced'
    },
    {
      id: 'report-sharer',
      name: 'Knowledge Sharer',
      description: 'Share 5 reports',
      icon: '📤',
      points: 75,
      unlocked: activities.filter(a => a.type === 'report_sent').length >= 5,
      category: 'beginner'
    },
    {
      id: 'speed-learner',
      name: 'Speed Learner',
      description: 'Complete a diagnostic in under 10 minutes',
      icon: '⚡',
      points: 100,
      unlocked: diagnostics.some(d => 
        d.attempts && d.attempts.some((a: any) => a.timeSpent && a.timeSpent < 600)
      ),
      category: 'intermediate'
    },
    {
      id: 'consistency-king',
      name: 'Consistency King',
      description: 'Complete diagnostics on 5 consecutive days',
      icon: '👑',
      points: 200,
      unlocked: hasConsecutiveDays(activities, 5),
      category: 'expert'
    }
  ]
  
  return achievements
}

function generateChallenges(diagnostics: any[], activities: any[]): Challenge[] {
  const now = Date.now()
  const challenges: Challenge[] = [
    {
      id: 'daily-diagnostic',
      name: 'Daily Diagnostic',
      description: 'Complete one diagnostic today',
      type: 'daily',
      target: 1,
      current: activities.filter(a => 
        a.type === 'diagnostic_completed' && 
        new Date(a.timestamp).toDateString() === new Date().toDateString()
      ).length,
      reward: 25,
      expiresAt: now + 24 * 60 * 60 * 1000,
      completed: false
    },
    {
      id: 'weekly-improvement',
      name: 'Weekly Improvement',
      description: 'Improve your score on any tool by 10+ points',
      type: 'weekly',
      target: 1,
      current: diagnostics.some(d => 
        d.attempts && d.attempts.length > 1 && 
        (d.attempts[d.attempts.length - 1].score - d.attempts[0].score) >= 10
      ) ? 1 : 0,
      reward: 100,
      expiresAt: now + 7 * 24 * 60 * 60 * 1000,
      completed: false
    },
    {
      id: 'monthly-master',
      name: 'Monthly Master',
      description: 'Complete all 5 diagnostic tools',
      type: 'monthly',
      target: 5,
      current: diagnostics.filter(d => d.completed).length,
      reward: 500,
      expiresAt: now + 30 * 24 * 60 * 60 * 1000,
      completed: false
    }
  ]
  
  // Mark completed challenges
  challenges.forEach(challenge => {
    challenge.completed = challenge.current >= challenge.target
  })
  
  return challenges
}

function calculateStreak(activities: any[]): number {
  const diagnosticActivities = activities
    .filter(a => a.type === 'diagnostic_completed')
    .sort((a, b) => b.timestamp - a.timestamp)
  
  if (diagnosticActivities.length === 0) return 0
  
  let streak = 0
  let currentDate = new Date().toDateString()
  
  for (let i = 0; i < diagnosticActivities.length; i++) {
    const activityDate = new Date(diagnosticActivities[i].timestamp).toDateString()
    
    if (activityDate === currentDate) {
      streak++
      currentDate = new Date(Date.now() - (streak * 24 * 60 * 60 * 1000)).toDateString()
    } else {
      break
    }
  }
  
  return streak
}

function getStreakHistory(activities: any[]): any[] {
  const last30Days = []
  const today = new Date()
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today.getTime() - (i * 24 * 60 * 60 * 1000))
    const dateString = date.toDateString()
    
    const hasActivity = activities.some(a => 
      a.type === 'diagnostic_completed' && 
      new Date(a.timestamp).toDateString() === dateString
    )
    
    last30Days.push({
      date: dateString,
      hasActivity,
      dayOfWeek: date.toLocaleDateString('en-US', { weekday: 'short' })
    })
  }
  
  return last30Days
}

function hasConsecutiveDays(activities: any[], days: number): boolean {
  const diagnosticActivities = activities
    .filter(a => a.type === 'diagnostic_completed')
    .map(a => new Date(a.timestamp).toDateString())
    .filter((date, index, arr) => arr.indexOf(date) === index) // Remove duplicates
    .sort()
  
  if (diagnosticActivities.length < days) return false
  
  for (let i = 0; i <= diagnosticActivities.length - days; i++) {
    let consecutive = true
    for (let j = 0; j < days - 1; j++) {
      const currentDate = new Date(diagnosticActivities[i + j])
      const nextDate = new Date(diagnosticActivities[i + j + 1])
      const dayDiff = (nextDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24)
      
      if (dayDiff !== 1) {
        consecutive = false
        break
      }
    }
    if (consecutive) return true
  }
  
  return false
}

function getLevelRewards(level: number): string[] {
  const rewards = {
    1: ['Access to basic reports'],
    2: ['Detailed analytics'],
    3: ['Advanced charts'],
    4: ['Peer comparisons'],
    5: ['Predictive insights'],
    6: ['Strategic planning tools'],
    7: ['AI-powered recommendations'],
    8: ['All features unlocked']
  }
  
  return rewards[level as keyof typeof rewards] || []
}

function getNextMilestone(totalPoints: number, currentLevel: Level): string {
  const milestones = [
    { points: 100, message: 'Reach 100 points' },
    { points: 500, message: 'Reach 500 points' },
    { points: 1000, message: 'Reach 1,000 points' },
    { points: 2000, message: 'Reach 2,000 points' }
  ]
  
  const nextMilestone = milestones.find(m => m.points > totalPoints)
  return nextMilestone ? nextMilestone.message : 'All milestones achieved!'
}

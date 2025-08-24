"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Award, 
  Trophy, 
  Star, 
  Target, 
  Calendar, 
  Users,
  TrendingUp,
  Zap,
  Crown,
  Medal,
  Gift,
  Flame,
  Clock,
  CheckCircle,
  BarChart3
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface GamificationPageProps {
  onBack: () => void
}

export default function GamificationPage({ onBack }: GamificationPageProps) {
  const [gamificationData, setGamificationData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generateGamificationData()
  }, [])

  const generateGamificationData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate total points
    let totalPoints = 0
    diagnostics.forEach(diagnostic => {
      if (diagnostic.completed) {
        totalPoints += (diagnostic.latestScore || 0) * 2 // 2 points per percentage
        totalPoints += (diagnostic.attemptCount || 0) * 10 // 10 points per attempt
      }
    })
    
    // Add points for activities
    activities.forEach(activity => {
      switch (activity.type) {
        case 'diagnostic_completed':
          totalPoints += 50
          break
        case 'report_viewed':
          totalPoints += 5
          break
        case 'report_sent':
          totalPoints += 25
          break
      }
    })
    
    // Calculate current level
    const levels = [
      { level: 1, name: 'Novice', pointsRequired: 0, color: 'bg-gray-100 text-gray-800' },
      { level: 2, name: 'Apprentice', pointsRequired: 100, color: 'bg-blue-100 text-blue-800' },
      { level: 3, name: 'Learner', pointsRequired: 300, color: 'bg-green-100 text-green-800' },
      { level: 4, name: 'Practitioner', pointsRequired: 600, color: 'bg-purple-100 text-purple-800' },
      { level: 5, name: 'Specialist', pointsRequired: 1000, color: 'bg-orange-100 text-orange-800' },
      { level: 6, name: 'Expert', pointsRequired: 1500, color: 'bg-red-100 text-red-800' },
      { level: 7, name: 'Master', pointsRequired: 2200, color: 'bg-indigo-100 text-indigo-800' },
      { level: 8, name: 'Grandmaster', pointsRequired: 3000, color: 'bg-yellow-100 text-yellow-800' }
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
    
    // Generate achievements
    const achievements = [
      {
        id: 'first-diagnostic',
        name: 'First Steps',
        description: 'Complete your first diagnostic',
        icon: '🎯',
        points: 50,
        unlocked: diagnostics.some(d => d.completed),
        category: 'beginner',
        color: 'bg-green-100 text-green-800'
      },
      {
        id: 'perfect-score',
        name: 'Perfect Score',
        description: 'Achieve 100% on any diagnostic',
        icon: '🏆',
        points: 200,
        unlocked: diagnostics.some(d => d.latestScore === 100),
        category: 'advanced',
        color: 'bg-yellow-100 text-yellow-800'
      },
      {
        id: 'three-tools',
        name: 'Triple Threat',
        description: 'Complete 3 different tools',
        icon: '⭐',
        points: 150,
        unlocked: diagnostics.filter(d => d.completed).length >= 3,
        category: 'intermediate',
        color: 'bg-blue-100 text-blue-800'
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
        category: 'intermediate',
        color: 'bg-purple-100 text-purple-800'
      },
      {
        id: 'streak-warrior',
        name: 'Streak Warrior',
        description: 'Maintain a 7-day learning streak',
        icon: <Flame className="w-4 h-4" />,
        points: 150,
        unlocked: false, // Will be calculated based on activities
        category: 'advanced',
        color: 'bg-red-100 text-red-800'
      },
      {
        id: 'report-sharer',
        name: 'Knowledge Sharer',
        description: 'Share 5 reports',
        icon: '📤',
        points: 75,
        unlocked: activities.filter(a => a.type === 'report_sent').length >= 5,
        category: 'beginner',
        color: 'bg-indigo-100 text-indigo-800'
      }
    ]
    
    // Generate challenges
    const challenges = [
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
        expiresAt: Date.now() + 24 * 60 * 60 * 1000,
        completed: false,
        icon: '📅'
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
        expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
        completed: false,
        icon: '📈'
      },
      {
        id: 'monthly-master',
        name: 'Monthly Master',
        description: 'Complete all 5 diagnostic tools',
        type: 'monthly',
        target: 5,
        current: diagnostics.filter(d => d.completed).length,
        reward: 500,
        expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
        completed: false,
        icon: '👑'
      }
    ]
    
    // Mark completed challenges
    challenges.forEach(challenge => {
      challenge.completed = challenge.current >= challenge.target
    })
    
    // Calculate streak
    const diagnosticActivities = activities
      .filter(a => a.type === 'diagnostic_completed')
      .sort((a, b) => b.timestamp - a.timestamp)
    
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
    
    // Mock leaderboard
    const leaderboard = [
      { rank: 1, name: 'Business Pro', points: 2500, level: 8, isCurrentUser: false },
      { rank: 2, name: 'Growth Master', points: 2100, level: 7, isCurrentUser: false },
      { rank: 3, name: 'Strategy Expert', points: 1800, level: 6, isCurrentUser: false },
      { rank: 4, name: 'You', points: totalPoints, level: currentLevel.level, isCurrentUser: true },
      { rank: 5, name: 'Startup Hero', points: 900, level: 3, isCurrentUser: false }
    ]
    
    const data = {
      totalPoints,
      currentLevel: {
        ...currentLevel,
        progress: Math.min(100, Math.max(0, progress)),
        nextLevel: nextLevel?.name || 'Max Level',
        pointsToNext: nextLevel ? nextLevel.pointsRequired - totalPoints : 0
      },
      achievements,
      challenges,
      leaderboard,
      streak,
      unlockedAchievements: achievements.filter(a => a.unlocked).length,
      totalAchievements: achievements.length,
      completedChallenges: challenges.filter(c => c.completed).length,
      totalChallenges: challenges.length
    }
    
    setGamificationData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your gamification data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button onClick={onBack} variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Features
              </Button>
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-yellow-600" />
                  Gamification Hub
                </h1>
                <p className="text-muted-foreground">Level up your business skills with fun challenges</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                Level {gamificationData?.currentLevel.level}
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{gamificationData?.totalPoints} Points</p>
                <p className="text-xs text-muted-foreground">Total Score</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Level Progress */}
            <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-yellow-600" />
                  Level Progress
                </CardTitle>
                <CardDescription>
                  {gamificationData?.currentLevel.name} • {gamificationData?.currentLevel.progress.toFixed(1)}% to next level
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Current Level</span>
                  <Badge className={gamificationData?.currentLevel.color}>
                    {gamificationData?.currentLevel.name}
                  </Badge>
                </div>
                <Progress value={gamificationData?.currentLevel.progress} className="h-3" />
                <div className="flex items-center justify-between text-sm">
                  <span>{gamificationData?.totalPoints} points</span>
                  <span>{gamificationData?.currentLevel.pointsToNext} to {gamificationData?.currentLevel.nextLevel}</span>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  Achievements
                </CardTitle>
                <CardDescription>
                  {gamificationData?.unlockedAchievements} of {gamificationData?.totalAchievements} unlocked
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {gamificationData?.achievements.map((achievement: any, index: number) => (
                    <div 
                      key={index} 
                      className={`p-4 rounded-lg border transition-all ${
                        achievement.unlocked 
                          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
                          : 'bg-gray-50 border-gray-200 opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{achievement.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-medium">{achievement.name}</h4>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge className={achievement.color}>
                            {achievement.points} pts
                          </Badge>
                          {achievement.unlocked && (
                            <div className="mt-1">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Challenges */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  Active Challenges
                </CardTitle>
                <CardDescription>
                  {gamificationData?.completedChallenges} of {gamificationData?.totalChallenges} completed
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {gamificationData?.challenges.map((challenge: any, index: number) => (
                    <div 
                      key={index} 
                      className={`p-4 rounded-lg border transition-all ${
                        challenge.completed 
                          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
                          : 'bg-blue-50 border-blue-200'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{challenge.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-medium">{challenge.name}</h4>
                          <p className="text-sm text-muted-foreground">{challenge.description}</p>
                        </div>
                        <Badge variant={challenge.completed ? "default" : "secondary"}>
                          {challenge.reward} pts
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Progress</span>
                          <span>{challenge.current}/{challenge.target}</span>
                        </div>
                        <Progress 
                          value={(challenge.current / challenge.target) * 100} 
                          className="h-2"
                        />
                        {challenge.completed && (
                          <div className="flex items-center gap-2 text-green-600 text-sm">
                            <CheckCircle className="w-4 h-4" />
                            <span>Challenge completed!</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Streak */}
            <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-red-600" />
                  Learning Streak
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">
                  {gamificationData?.streak}
                </div>
                <p className="text-sm text-muted-foreground">Days in a row</p>
                <div className="mt-4">
                  <Button variant="outline" size="sm" className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    Continue Streak
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Leaderboard */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  Leaderboard
                </CardTitle>
                <CardDescription>
                  Top performers this month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {gamificationData?.leaderboard.map((player: any, index: number) => (
                    <div 
                      key={index} 
                      className={`flex items-center gap-3 p-2 rounded-lg ${
                        player.isCurrentUser ? 'bg-blue-50 border border-blue-200' : ''
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold">
                        {player.rank}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{player.name}</p>
                        <p className="text-xs text-muted-foreground">Level {player.level}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold">{player.points}</p>
                        <p className="text-xs text-muted-foreground">points</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <Target className="w-4 h-4 mr-2" />
                    Start Daily Challenge
                  </Button>
                  <Button variant="outline" className="w-full">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Progress History
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Gift className="w-4 h-4 mr-2" />
                    Claim Rewards
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-600" />
                  Your Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Points</span>
                    <span className="font-bold">{gamificationData?.totalPoints}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Achievements</span>
                    <span className="font-bold">{gamificationData?.unlockedAchievements}/{gamificationData?.totalAchievements}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Challenges</span>
                    <span className="font-bold">{gamificationData?.completedChallenges}/{gamificationData?.totalChallenges}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Current Streak</span>
                    <span className="font-bold">{gamificationData?.streak} days</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

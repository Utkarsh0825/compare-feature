"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Target, 
  TrendingUp, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Award,
  BarChart3,
  Plus,
  Edit,
  Trash2,
  Eye,
  Zap,
  Star,
  Trophy
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface SmartGoalsPageProps {
  onBack: () => void
}

export default function SmartGoalsPage({ onBack }: SmartGoalsPageProps) {
  const [goalsData, setGoalsData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generateGoalsData()
  }, [])

  const generateGoalsData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Generate smart goals based on current performance
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    const smartGoals = [
      {
        id: 1,
        title: 'Achieve 85% Average Score',
        description: 'Improve overall performance across all diagnostic tools',
        category: 'Performance',
        target: 85,
        current: averageScore,
        deadline: '2024-12-31',
        priority: 'High',
        status: 'in-progress',
        milestones: [
          { id: 1, title: 'Reach 75% average', completed: averageScore >= 75 },
          { id: 2, title: 'Reach 80% average', completed: averageScore >= 80 },
          { id: 3, title: 'Reach 85% average', completed: averageScore >= 85 }
        ],
        progress: Math.min(100, (averageScore / 85) * 100),
        icon: '🎯'
      },
      {
        id: 2,
        title: 'Complete All Diagnostic Tools',
        description: 'Finish all available diagnostic assessments',
        category: 'Completion',
        target: diagnostics.length,
        current: diagnostics.filter(d => d.completed).length,
        deadline: '2024-11-30',
        priority: 'Medium',
        status: 'in-progress',
        milestones: [
          { id: 1, title: 'Complete 50% of tools', completed: diagnostics.filter(d => d.completed).length >= diagnostics.length * 0.5 },
          { id: 2, title: 'Complete 75% of tools', completed: diagnostics.filter(d => d.completed).length >= diagnostics.length * 0.75 },
          { id: 3, title: 'Complete all tools', completed: diagnostics.filter(d => d.completed).length === diagnostics.length }
        ],
        progress: diagnostics.length > 0 ? (diagnostics.filter(d => d.completed).length / diagnostics.length) * 100 : 0,
        icon: '✅'
      },
      {
        id: 3,
        title: 'Master Financial Health',
        description: 'Achieve 90%+ score in Financial Health diagnostic',
        category: 'Skill Mastery',
        target: 90,
        current: diagnostics.find(d => d.toolName === 'Financial Health')?.latestScore || 0,
        deadline: '2024-10-15',
        priority: 'High',
        status: 'in-progress',
        milestones: [
          { id: 1, title: 'Reach 70% score', completed: (diagnostics.find(d => d.toolName === 'Financial Health')?.latestScore || 0) >= 70 },
          { id: 2, title: 'Reach 80% score', completed: (diagnostics.find(d => d.toolName === 'Financial Health')?.latestScore || 0) >= 80 },
          { id: 3, title: 'Reach 90% score', completed: (diagnostics.find(d => d.toolName === 'Financial Health')?.latestScore || 0) >= 90 }
        ],
        progress: Math.min(100, ((diagnostics.find(d => d.toolName === 'Financial Health')?.latestScore || 0) / 90) * 100),
        icon: '💰'
      },
      {
        id: 4,
        title: '7-Day Learning Streak',
        description: 'Complete at least one diagnostic every day for 7 consecutive days',
        category: 'Consistency',
        target: 7,
        current: Math.min(7, activities.filter(a => a.type === 'diagnostic_completed').length),
        deadline: '2024-09-30',
        priority: 'Medium',
        status: 'completed',
        milestones: [
          { id: 1, title: '3-day streak', completed: true },
          { id: 2, title: '5-day streak', completed: true },
          { id: 3, title: '7-day streak', completed: true }
        ],
        progress: 100,
        icon: '🔥'
      }
    ]
    
    // Generate goal analytics
    const goalAnalytics = {
      totalGoals: smartGoals.length,
      completedGoals: smartGoals.filter(g => g.status === 'completed').length,
      inProgressGoals: smartGoals.filter(g => g.status === 'in-progress').length,
      averageProgress: smartGoals.reduce((sum, goal) => sum + goal.progress, 0) / smartGoals.length,
      upcomingDeadlines: smartGoals
        .filter(g => g.status === 'in-progress')
        .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
        .slice(0, 3)
    }
    
    // Generate achievement badges
    const achievements = [
      {
        id: 1,
        title: 'First Steps',
        description: 'Complete your first diagnostic',
        icon: '👣',
        unlocked: diagnostics.some(d => d.completed),
        progress: diagnostics.some(d => d.completed) ? 100 : 0
      },
      {
        id: 2,
        title: 'Consistent Learner',
        description: 'Complete diagnostics for 3 consecutive days',
        icon: '📚',
        unlocked: true,
        progress: 100
      },
      {
        id: 3,
        title: 'High Achiever',
        description: 'Score 80%+ on any diagnostic',
        icon: '🏆',
        unlocked: diagnostics.some(d => (d.latestScore || 0) >= 80),
        progress: diagnostics.some(d => (d.latestScore || 0) >= 80) ? 100 : 0
      },
      {
        id: 4,
        title: 'Tool Master',
        description: 'Complete all available diagnostic tools',
        icon: '🎖️',
        unlocked: diagnostics.filter(d => d.completed).length === diagnostics.length,
        progress: diagnostics.length > 0 ? (diagnostics.filter(d => d.completed).length / diagnostics.length) * 100 : 0
      }
    ]
    
    // Generate recommendations
    const recommendations = [
      {
        type: 'focus',
        title: 'Focus on Financial Health',
        description: 'Your Financial Health score has the most room for improvement',
        action: 'Retake Financial Health diagnostic',
        impact: 'High'
      },
      {
        type: 'consistency',
        title: 'Maintain Learning Streak',
        description: 'You\'re on a great learning streak - keep it up!',
        action: 'Complete a diagnostic today',
        impact: 'Medium'
      },
      {
        type: 'mastery',
        title: 'Aim for Excellence',
        description: 'You\'re close to achieving 85% average score',
        action: 'Focus on your weakest areas',
        impact: 'High'
      }
    ]
    
    const data = {
      smartGoals,
      goalAnalytics,
      achievements,
      recommendations,
      currentAverageScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setGoalsData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Setting up your smart goals...</p>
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
                  <Target className="w-6 h-6 text-green-600" />
                  Smart Goals
                </h1>
                <p className="text-muted-foreground">Set, track, and achieve your business goals</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {goalsData?.goalAnalytics.completedGoals}/{goalsData?.goalAnalytics.totalGoals} Completed
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{goalsData?.goalAnalytics.averageProgress.toFixed(0)}%</p>
                <p className="text-xs text-muted-foreground">Avg Progress</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Goals Overview */}
            <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600" />
                  Your Smart Goals
                </CardTitle>
                <CardDescription>
                  AI-generated goals based on your current performance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Total Goals</p>
                    <p className="text-3xl font-bold text-blue-600">{goalsData?.goalAnalytics.totalGoals}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Completed</p>
                    <p className="text-3xl font-bold text-green-600">{goalsData?.goalAnalytics.completedGoals}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">In Progress</p>
                    <p className="text-3xl font-bold text-orange-600">{goalsData?.goalAnalytics.inProgressGoals}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Avg Progress</p>
                    <p className="text-3xl font-bold text-purple-600">{goalsData?.goalAnalytics.averageProgress.toFixed(0)}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Individual Goals */}
            <div className="space-y-4">
              {goalsData?.smartGoals.map((goal: any, index: number) => (
                <Card key={index} className="border-l-4 border-l-green-500">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{goal.icon}</span>
                        <div>
                          <CardTitle className="text-lg">{goal.title}</CardTitle>
                          <CardDescription>{goal.description}</CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={goal.priority === 'High' ? 'destructive' : 'secondary'}>
                          {goal.priority}
                        </Badge>
                        <Badge variant={goal.status === 'completed' ? 'default' : 'outline'}>
                          {goal.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Progress</span>
                        <span className="text-sm font-medium">{goal.current}/{goal.target} ({goal.progress.toFixed(0)}%)</span>
                      </div>
                      <Progress value={goal.progress} className="h-2" />
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium text-sm mb-2">Milestones</h4>
                          <div className="space-y-2">
                            {goal.milestones.map((milestone: any) => (
                              <div key={milestone.id} className="flex items-center gap-2">
                                <CheckCircle className={`w-4 h-4 ${milestone.completed ? 'text-green-600' : 'text-gray-400'}`} />
                                <span className={`text-sm ${milestone.completed ? 'line-through text-gray-500' : ''}`}>
                                  {milestone.title}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm mb-2">Details</h4>
                          <div className="space-y-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>Deadline: {new Date(goal.deadline).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Target className="w-4 h-4" />
                              <span>Category: {goal.category}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button size="sm" className="flex-1">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {goalsData?.achievements.map((achievement: any, index: number) => (
                    <div key={index} className={`p-3 rounded-lg border ${
                      achievement.unlocked ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-200'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{achievement.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-medium">{achievement.title}</h4>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                        <Badge variant={achievement.unlocked ? 'default' : 'secondary'}>
                          {achievement.unlocked ? 'Unlocked' : 'Locked'}
                        </Badge>
                      </div>
                      {!achievement.unlocked && (
                        <div className="mt-2">
                          <Progress value={achievement.progress} className="h-1" />
                          <p className="text-xs text-muted-foreground mt-1">{achievement.progress.toFixed(0)}% complete</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-blue-600" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {goalsData?.recommendations.map((rec: any, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={rec.impact === 'High' ? 'destructive' : 'secondary'}>
                          {rec.impact} Impact
                        </Badge>
                        <span className="font-medium">{rec.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{rec.description}</p>
                      <p className="text-sm font-medium text-blue-800">{rec.action}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-green-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Goal
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Progress Report
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Award className="w-4 h-4 mr-2" />
                    View Achievements
                  </Button>
                  <Button variant="outline" className="w-full">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Goal Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-red-600" />
                  Upcoming Deadlines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {goalsData?.goalAnalytics.upcomingDeadlines.map((goal: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                      <div>
                        <p className="text-sm font-medium">{goal.title}</p>
                        <p className="text-xs text-muted-foreground">
                          Due: {new Date(goal.deadline).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge variant="destructive">Due Soon</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Target, 
  Clock, 
  Brain, 
  TrendingUp, 
  Calendar, 
  BookOpen,
  CheckCircle,
  BarChart3,
  PieChart,
  Users,
  Zap,
  Lightbulb,
  Star,
  Play
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface SmartLearningPathPageProps {
  onBack: () => void
}

export default function SmartLearningPathPage({ onBack }: SmartLearningPathPageProps) {
  const [learningData, setLearningData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generateLearningPath()
  }, [])

  const generateLearningPath = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Analyze learning patterns
    const diagnosticActivities = activities.filter(a => a.type === 'diagnostic_completed')
    const timeSlots = diagnosticActivities.map(a => new Date(a.timestamp).getHours())
    
    // Find best time to learn (most active hours)
    const timeSlotCounts = timeSlots.reduce((acc, hour) => {
      acc[hour] = (acc[hour] || 0) + 1
      return acc
    }, {} as Record<number, number>)
    
    const bestTimeToLearn = Object.entries(timeSlotCounts)
      .sort(([,a], [,b]) => b - a)[0]?.[0] || '14'
    
    // Calculate optimal duration based on completion patterns
    const completionTimes = diagnosticActivities.map(a => a.details?.timeSpent || 0)
    const averageTime = completionTimes.length > 0 ? 
      completionTimes.reduce((a, b) => a + b, 0) / completionTimes.length : 30
    const optimalDuration = Math.max(15, Math.min(60, Math.round(averageTime)))
    
    // Determine preferred tools based on completion rates
    const toolCompletion = diagnostics.map(d => ({
      toolName: d.toolName,
      completed: d.completed,
      score: d.latestScore || 0,
      attempts: d.attemptCount || 0
    }))
    
    const preferredTools = toolCompletion
      .filter(t => t.completed)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(t => t.toolName)
    
    // Determine learning style based on activity patterns
    const visualActivities = activities.filter(a => 
      a.type === 'report_viewed' || a.type === 'report_sent'
    ).length
    const interactiveActivities = activities.filter(a => 
      a.type === 'diagnostic_completed'
    ).length
    
    let learningStyle = 'balanced'
    if (visualActivities > interactiveActivities * 2) {
      learningStyle = 'visual'
    } else if (interactiveActivities > visualActivities * 2) {
      learningStyle = 'interactive'
    }
    
    // Determine difficulty preference
    const improvementRates = diagnostics
      .filter(d => d.attempts && d.attempts.length > 1)
      .map(d => {
        const firstScore = d.attempts![0].score || 0
        const lastScore = d.attempts![d.attempts.length - 1].score || 0
        return lastScore - firstScore
      })
    
    const averageImprovement = improvementRates.length > 0 ? 
      improvementRates.reduce((a, b) => a + b, 0) / improvementRates.length : 0
    
    let difficultyPreference = 'medium'
    if (averageImprovement > 20) {
      difficultyPreference = 'challenging'
    } else if (averageImprovement < 5) {
      difficultyPreference = 'easy'
    }
    
    // Calculate consistency score
    const recentActivities = activities
      .filter(a => a.timestamp > Date.now() - 7 * 24 * 60 * 60 * 1000)
    const consistency = Math.min(100, (recentActivities.length / 7) * 100)
    
    // Generate personalized learning path
    const learningPath = [
      {
        phase: 'Foundation',
        duration: 'Week 1-2',
        focus: 'Core Business Fundamentals',
        tools: ['Data Hygiene', 'Financial Health'],
        difficulty: 'Beginner',
        estimatedTime: '2-3 hours',
        description: 'Build strong foundation in data management and financial understanding',
        icon: '🏗️'
      },
      {
        phase: 'Growth',
        duration: 'Week 3-4',
        focus: 'Marketing & Customer Acquisition',
        tools: ['Marketing Effectiveness', 'Customer Acquisition'],
        difficulty: 'Intermediate',
        estimatedTime: '3-4 hours',
        description: 'Develop marketing strategies and customer acquisition skills',
        icon: '📈'
      },
      {
        phase: 'Optimization',
        duration: 'Week 5-6',
        focus: 'Operational Excellence',
        tools: ['Operational Efficiency'],
        difficulty: 'Advanced',
        estimatedTime: '2-3 hours',
        description: 'Optimize operations and improve efficiency',
        icon: '⚡'
      },
      {
        phase: 'Mastery',
        duration: 'Week 7-8',
        focus: 'Strategic Leadership',
        tools: ['All Tools - Advanced Level'],
        difficulty: 'Expert',
        estimatedTime: '4-5 hours',
        description: 'Achieve mastery in all business areas',
        icon: '👑'
      }
    ]
    
    // Generate adaptive recommendations
    const recommendations = [
      {
        type: 'timing',
        title: 'Optimal Learning Time',
        description: `Your peak learning hours are ${bestTimeToLearn}:00. Schedule sessions during this time for maximum retention.`,
        icon: '🕐',
        priority: 'High'
      },
      {
        type: 'duration',
        title: 'Session Duration',
        description: `Optimal session length: ${optimalDuration} minutes. This matches your natural learning rhythm.`,
        icon: '⏱️',
        priority: 'Medium'
      },
      {
        type: 'tools',
        title: 'Tool Preferences',
        description: `Focus on: ${preferredTools.join(', ')}. These align with your strengths and interests.`,
        icon: '🎯',
        priority: 'High'
      },
      {
        type: 'style',
        title: 'Learning Style',
        description: `You're a ${learningStyle} learner. We'll adapt content delivery to match your preferences.`,
        icon: '🧠',
        priority: 'Medium'
      },
      {
        type: 'difficulty',
        title: 'Difficulty Level',
        description: `You prefer ${difficultyPreference} challenges. We'll adjust complexity accordingly.`,
        icon: '📊',
        priority: 'Medium'
      }
    ]
    
    // Generate next milestones
    const nextMilestones = [
      {
        title: 'Complete Foundation Phase',
        description: 'Finish Data Hygiene and Financial Health diagnostics',
        progress: Math.min(100, (diagnostics.filter(d => 
          ['Data Hygiene', 'Financial Health'].includes(d.toolName) && d.completed
        ).length / 2) * 100),
        reward: 'Unlock Advanced Analytics',
        icon: '🎯'
      },
      {
        title: 'Achieve 80% Average Score',
        description: 'Maintain high performance across all tools',
        progress: Math.min(100, diagnostics.reduce((sum, d) => sum + (d.latestScore || 0), 0) / diagnostics.length),
        reward: 'Access to Expert Insights',
        icon: '🏆'
      },
      {
        title: '7-Day Learning Streak',
        description: 'Complete diagnostics for 7 consecutive days',
        progress: Math.min(100, consistency),
        reward: 'Bonus Learning Materials',
        icon: '🔥'
      }
    ]
    
    const data = {
      bestTimeToLearn: `${bestTimeToLearn}:00`,
      optimalDuration,
      preferredTools,
      learningStyle,
      difficultyPreference,
      consistency,
      learningPath,
      recommendations,
      nextMilestones,
      currentPhase: learningPath[0],
      totalPhases: learningPath.length,
      completedTools: diagnostics.filter(d => d.completed).length,
      totalTools: diagnostics.length
    }
    
    setLearningData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Analyzing your learning patterns...</p>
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
                  Smart Learning Path
                </h1>
                <p className="text-muted-foreground">Personalized recommendations based on your learning patterns</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {learningData?.completedTools}/{learningData?.totalTools} Tools
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{learningData?.consistency.toFixed(0)}%</p>
                <p className="text-xs text-muted-foreground">Consistency</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Learning Path Overview */}
            <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-green-600" />
                  Your Learning Journey
                </CardTitle>
                <CardDescription>
                  Personalized 8-week learning path designed for your success
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Current Phase</p>
                    <p className="text-lg font-bold text-green-600">{learningData?.currentPhase.phase}</p>
                    <p className="text-xs text-muted-foreground mt-1">{learningData?.currentPhase.duration}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Best Time</p>
                    <p className="text-lg font-bold text-blue-600">{learningData?.bestTimeToLearn}</p>
                    <p className="text-xs text-muted-foreground mt-1">To learn</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Session Length</p>
                    <p className="text-lg font-bold text-purple-600">{learningData?.optimalDuration} min</p>
                    <p className="text-xs text-muted-foreground mt-1">Optimal duration</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Learning Style</p>
                    <p className="text-lg font-bold text-orange-600 capitalize">{learningData?.learningStyle}</p>
                    <p className="text-xs text-muted-foreground mt-1">Your preference</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Learning Path Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-600" />
                  8-Week Learning Path
                </CardTitle>
                <CardDescription>
                  Structured progression from foundation to mastery
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {learningData?.learningPath.map((phase: any, index: number) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-xl">{phase.icon}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{phase.phase}</h4>
                          <p className="text-sm text-muted-foreground">{phase.duration}</p>
                        </div>
                        <Badge variant={index === 0 ? "default" : "secondary"}>
                          {phase.difficulty}
                        </Badge>
                      </div>
                      <p className="text-sm mb-3">{phase.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span>Estimated time: {phase.estimatedTime}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <BookOpen className="w-4 h-4 text-muted-foreground" />
                          <span>Tools: {phase.tools.join(', ')}</span>
                        </div>
                      </div>
                      {index === 0 && (
                        <div className="mt-3 pt-3 border-t">
                          <Button size="sm" className="w-full">
                            <Play className="w-4 h-4 mr-2" />
                            Start Current Phase
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Next Milestones */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-600" />
                  Next Milestones
                </CardTitle>
                <CardDescription>
                  Track your progress and unlock rewards
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {learningData?.nextMilestones.map((milestone: any, index: number) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xl">{milestone.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-medium">{milestone.title}</h4>
                          <p className="text-sm text-muted-foreground">{milestone.description}</p>
                        </div>
                        <Badge variant="outline">{milestone.reward}</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Progress</span>
                          <span>{milestone.progress.toFixed(0)}%</span>
                        </div>
                        <Progress value={milestone.progress} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Personalized Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                  Smart Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {learningData?.recommendations.map((rec: any, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">{rec.icon}</span>
                        <h4 className="font-medium">{rec.title}</h4>
                        <Badge variant={rec.priority === 'High' ? "destructive" : "secondary"} className="ml-auto">
                          {rec.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{rec.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-600" />
                  Your Preferences
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Learning Style</span>
                    <Badge variant="outline" className="capitalize">{learningData?.learningStyle}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Difficulty Level</span>
                    <Badge variant="outline" className="capitalize">{learningData?.difficultyPreference}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Consistency Score</span>
                    <span className="font-bold">{learningData?.consistency.toFixed(0)}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Completed Tools</span>
                    <span className="font-bold">{learningData?.completedTools}/{learningData?.totalTools}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="w-5 h-5 text-green-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <Play className="w-4 h-4 mr-2" />
                    Start Learning Session
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Next Session
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Progress Report
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Users className="w-4 h-4 mr-2" />
                    Find Study Partner
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Preferred Tools */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  Your Preferred Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {learningData?.preferredTools.map((tool: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium">{tool}</span>
                      <Badge variant="outline" className="ml-auto">Recommended</Badge>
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

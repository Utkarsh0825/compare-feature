"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Bot, 
  Clock, 
  Calendar, 
  Zap, 
  Settings, 
  BarChart3,
  Eye,
  Star,
  Target,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Play,
  Pause
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface SmartAutomationPageProps {
  onBack: () => void
}

export default function SmartAutomationPage({ onBack }: SmartAutomationPageProps) {
  const [automationData, setAutomationData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generateAutomationData()
  }, [])

  const generateAutomationData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate automation workflows
    const automationWorkflows = [
      {
        name: 'Daily Progress Report',
        description: 'Automatically generate and send daily progress summaries',
        status: 'active',
        schedule: 'Daily at 6:00 PM',
        efficiency: 95,
        timeSaved: '2 hours/week',
        lastRun: '2024-01-15 18:00',
        nextRun: '2024-01-16 18:00'
      },
      {
        name: 'Performance Alerts',
        description: 'Send notifications when performance drops below thresholds',
        status: 'active',
        schedule: 'Real-time',
        efficiency: 88,
        timeSaved: '1 hour/week',
        lastRun: '2024-01-15 14:30',
        nextRun: 'Continuous'
      },
      {
        name: 'Data Backup',
        description: 'Automatically backup user data and progress',
        status: 'active',
        schedule: 'Every 6 hours',
        efficiency: 100,
        timeSaved: '3 hours/week',
        lastRun: '2024-01-15 12:00',
        nextRun: '2024-01-15 18:00'
      },
      {
        name: 'Learning Reminders',
        description: 'Send personalized learning reminders based on user patterns',
        status: 'active',
        schedule: 'Smart scheduling',
        efficiency: 92,
        timeSaved: '1.5 hours/week',
        lastRun: '2024-01-15 09:00',
        nextRun: '2024-01-16 09:00'
      }
    ]
    
    // Generate automation statistics
    const automationStats = {
      totalWorkflows: automationWorkflows.length,
      activeWorkflows: automationWorkflows.filter(w => w.status === 'active').length,
      totalTimeSaved: '7.5 hours/week',
      automationEfficiency: 94,
      successRate: 98
    }
    
    // Generate smart scheduling
    const smartScheduling = [
      {
        task: 'Learning Sessions',
        optimalTime: '2:00 PM - 4:00 PM',
        frequency: 'Daily',
        duration: '45 minutes',
        successRate: 92
      },
      {
        task: 'Progress Reviews',
        optimalTime: 'Friday 3:00 PM',
        frequency: 'Weekly',
        duration: '30 minutes',
        successRate: 88
      },
      {
        task: 'Goal Setting',
        optimalTime: 'Monday 9:00 AM',
        frequency: 'Weekly',
        duration: '20 minutes',
        successRate: 95
      }
    ]
    
    // Generate automation insights
    const automationInsights = [
      {
        insight: 'Peak Automation Time',
        value: '6:00 PM - 8:00 PM',
        description: 'Most effective time for automated tasks',
        trend: 'up'
      },
      {
        insight: 'Most Efficient Workflow',
        value: 'Data Backup',
        description: '100% success rate, saves 3 hours/week',
        trend: 'stable'
      },
      {
        insight: 'Automation Coverage',
        value: '78%',
        description: 'Percentage of tasks that can be automated',
        trend: 'up'
      }
    ]
    
    const data = {
      automationWorkflows,
      automationStats,
      smartScheduling,
      automationInsights,
      currentScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setAutomationData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading smart automation...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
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
                  <Bot className="w-6 h-6 text-slate-600" />
                  Smart Automation
                </h1>
                <p className="text-muted-foreground">Intelligent automation that handles routine tasks</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {automationData?.automationStats.activeWorkflows} Active
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{automationData?.automationStats.automationEfficiency}%</p>
                <p className="text-xs text-muted-foreground">Efficiency</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            <Card className="bg-gradient-to-br from-slate-50 to-gray-50 border-slate-200 dark:from-slate-950 dark:to-gray-950 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  Automation Overview
                </CardTitle>
                <CardDescription>
                  Your automation workflows and efficiency metrics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Active Workflows</p>
                    <p className="text-3xl font-bold text-slate-600 dark:text-slate-400">{automationData?.automationStats.activeWorkflows}</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Time Saved</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{automationData?.automationStats.totalTimeSaved}</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Efficiency</p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">{automationData?.automationStats.automationEfficiency}%</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Success Rate</p>
                    <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{automationData?.automationStats.successRate}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  Automation Workflows
                </CardTitle>
                <CardDescription>
                  Active automation workflows and their performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {automationData?.automationWorkflows.map((workflow: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium">{workflow.name}</h4>
                          <p className="text-sm text-muted-foreground">{workflow.description}</p>
                        </div>
                        <Badge variant={workflow.status === 'active' ? 'default' : 'secondary'}>
                          {workflow.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Schedule:</span>
                            <span className="font-medium">{workflow.schedule}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Efficiency:</span>
                            <span className="font-medium">{workflow.efficiency}%</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Time Saved:</span>
                            <span className="font-medium">{workflow.timeSaved}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Next Run:</span>
                            <span className="font-medium">{workflow.nextRun}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Play className="w-4 h-4 mr-2" />
                          Run Now
                        </Button>
                        <Button size="sm" variant="outline">
                          <Settings className="w-4 h-4 mr-2" />
                          Configure
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Smart Scheduling
                </CardTitle>
                <CardDescription>
                  AI-powered scheduling recommendations for optimal performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {automationData?.smartScheduling.map((schedule: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{schedule.task}</h4>
                        <Badge variant="outline">{schedule.successRate}% Success</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Optimal Time:</span>
                          <span className="font-medium">{schedule.optimalTime}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Frequency:</span>
                          <span className="font-medium">{schedule.frequency}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Duration:</span>
                          <span className="font-medium">{schedule.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Automation Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {automationData?.automationInsights.map((insight: any, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium">{insight.insight}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-blue-800 dark:text-blue-200">{insight.value}</div>
                        <div className="text-xs text-muted-foreground">{insight.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <Bot className="w-4 h-4 mr-2" />
                    Create Workflow
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Clock className="w-4 h-4 mr-2" />
                    Smart Schedule
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Automation Settings
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Target, 
  Settings,
  BarChart3,
  Zap,
  Eye,
  Volume2,
  VolumeX,
  Calendar,
  TrendingDown,
  TrendingUp
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface SmartAlertsPageProps {
  onBack: () => void
}

export default function SmartAlertsPage({ onBack }: SmartAlertsPageProps) {
  const [alertsData, setAlertsData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<string>('active')

  useEffect(() => {
    generateAlertsData()
  }, [])

  const generateAlertsData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate performance metrics
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate active alerts
    const activeAlerts = [
      {
        id: 1,
        type: 'performance',
        title: 'Performance Drop Detected',
        description: 'Your average score has decreased by 5% in the last week',
        severity: 'warning',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        action: 'Review recent diagnostics',
        icon: '📉',
        category: 'Performance'
      },
      {
        id: 2,
        type: 'milestone',
        title: 'Milestone Achievement',
        description: 'Congratulations! You\'ve completed 5 diagnostic tools',
        severity: 'success',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        action: 'View achievements',
        icon: '🏆',
        category: 'Achievement'
      },
      {
        id: 3,
        type: 'reminder',
        title: 'Learning Streak Reminder',
        description: 'You\'re on a 3-day learning streak. Keep it up!',
        severity: 'info',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        action: 'Continue learning',
        icon: '🔥',
        category: 'Motivation'
      },
      {
        id: 4,
        type: 'opportunity',
        title: 'Improvement Opportunity',
        description: 'Financial Health diagnostic shows 25% improvement potential',
        severity: 'info',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        action: 'Retake diagnostic',
        icon: '💡',
        category: 'Opportunity'
      }
    ]
    
    // Generate alert history
    const alertHistory = [
      {
        id: 5,
        type: 'performance',
        title: 'Score Improvement Alert',
        description: 'Your Data Hygiene score improved by 15%',
        severity: 'success',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        action: 'View progress',
        icon: '📈',
        category: 'Performance',
        read: true
      },
      {
        id: 6,
        type: 'milestone',
        title: 'First Diagnostic Complete',
        description: 'You completed your first diagnostic assessment',
        severity: 'success',
        timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
        action: 'View report',
        icon: '🎯',
        category: 'Milestone',
        read: true
      },
      {
        id: 7,
        type: 'reminder',
        title: 'Weekly Progress Check',
        description: 'Time to review your weekly learning progress',
        severity: 'info',
        timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
        action: 'View weekly report',
        icon: '📊',
        category: 'Reminder',
        read: true
      }
    ]
    
    // Generate alert preferences
    const alertPreferences = {
      performance: {
        enabled: true,
        threshold: 5,
        frequency: 'immediate',
        channels: ['in-app', 'email']
      },
      milestones: {
        enabled: true,
        threshold: 0,
        frequency: 'immediate',
        channels: ['in-app', 'email', 'push']
      },
      reminders: {
        enabled: true,
        threshold: 0,
        frequency: 'daily',
        channels: ['in-app']
      },
      opportunities: {
        enabled: true,
        threshold: 10,
        frequency: 'weekly',
        channels: ['in-app', 'email']
      }
    }
    
    // Generate alert statistics
    const alertStats = {
      totalAlerts: activeAlerts.length + alertHistory.length,
      unreadAlerts: activeAlerts.length,
      readAlerts: alertHistory.length,
      alertTypes: {
        performance: activeAlerts.filter(a => a.category === 'Performance').length + alertHistory.filter(a => a.category === 'Performance').length,
        milestone: activeAlerts.filter(a => a.category === 'Achievement').length + alertHistory.filter(a => a.category === 'Milestone').length,
        reminder: activeAlerts.filter(a => a.category === 'Motivation').length + alertHistory.filter(a => a.category === 'Reminder').length,
        opportunity: activeAlerts.filter(a => a.category === 'Opportunity').length
      }
    }
    
    // Generate smart recommendations
    const recommendations = [
      {
        type: 'threshold',
        title: 'Adjust Performance Threshold',
        description: 'Lower your performance alert threshold to catch smaller drops',
        action: 'Update threshold to 3%',
        impact: 'Medium'
      },
      {
        type: 'frequency',
        title: 'Optimize Alert Frequency',
        description: 'Reduce reminder frequency to avoid alert fatigue',
        action: 'Change to weekly reminders',
        impact: 'Low'
      },
      {
        type: 'channel',
        title: 'Enable Push Notifications',
        description: 'Get instant notifications for important milestones',
        action: 'Enable push notifications',
        impact: 'High'
      }
    ]
    
    const data = {
      activeAlerts,
      alertHistory,
      alertPreferences,
      alertStats,
      recommendations,
      currentScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setAlertsData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Setting up your smart alerts...</p>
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
                  <Bell className="w-6 h-6 text-cyan-600" />
                  Smart Alerts
                </h1>
                <p className="text-muted-foreground">Proactive notifications that keep you informed</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {alertsData?.alertStats.unreadAlerts} Unread
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{alertsData?.alertStats.totalAlerts}</p>
                <p className="text-xs text-muted-foreground">Total Alerts</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Alert Statistics */}
            <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-cyan-600" />
                  Alert Overview
                </CardTitle>
                <CardDescription>
                  Summary of your alert activity and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Total Alerts</p>
                    <p className="text-3xl font-bold text-blue-600">{alertsData?.alertStats.totalAlerts}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Unread</p>
                    <p className="text-3xl font-bold text-orange-600">{alertsData?.alertStats.unreadAlerts}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Performance</p>
                    <p className="text-3xl font-bold text-green-600">{alertsData?.alertStats.alertTypes.performance}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Milestones</p>
                    <p className="text-3xl font-bold text-purple-600">{alertsData?.alertStats.alertTypes.milestone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Alert Tabs */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-cyan-600" />
                    Notifications
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button
                      variant={activeTab === 'active' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setActiveTab('active')}
                    >
                      Active ({alertsData?.activeAlerts.length})
                    </Button>
                    <Button
                      variant={activeTab === 'history' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setActiveTab('history')}
                    >
                      History ({alertsData?.alertHistory.length})
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeTab === 'active' ? (
                    alertsData?.activeAlerts.map((alert: any, index: number) => (
                      <div key={index} className={`p-4 border rounded-lg ${
                        alert.severity === 'warning' ? 'border-orange-200 bg-orange-50' :
                        alert.severity === 'success' ? 'border-green-200 bg-green-50' :
                        'border-blue-200 bg-blue-50'
                      }`}>
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">{alert.icon}</span>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium">{alert.title}</h4>
                              <Badge variant={
                                alert.severity === 'warning' ? 'destructive' :
                                alert.severity === 'success' ? 'default' :
                                'secondary'
                              }>
                                {alert.severity}
                              </Badge>
                              <Badge variant="outline">{alert.category}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">
                                {new Date(alert.timestamp).toLocaleString()}
                              </span>
                              <Button size="sm" variant="outline">
                                {alert.action}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    alertsData?.alertHistory.map((alert: any, index: number) => (
                      <div key={index} className={`p-4 border rounded-lg ${
                        alert.severity === 'warning' ? 'border-orange-200 bg-orange-50' :
                        alert.severity === 'success' ? 'border-green-200 bg-green-50' :
                        'border-blue-200 bg-blue-50'
                      }`}>
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">{alert.icon}</span>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium">{alert.title}</h4>
                              <Badge variant={
                                alert.severity === 'warning' ? 'destructive' :
                                alert.severity === 'success' ? 'default' :
                                'secondary'
                              }>
                                {alert.severity}
                              </Badge>
                              <Badge variant="outline">{alert.category}</Badge>
                              {alert.read && <CheckCircle className="w-4 h-4 text-green-600" />}
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">
                                {new Date(alert.timestamp).toLocaleString()}
                              </span>
                              <Button size="sm" variant="outline">
                                {alert.action}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Alert Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-purple-600" />
                  Alert Preferences
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(alertsData?.alertPreferences || {}).map(([key, pref]: [string, any]) => (
                    <div key={key} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium capitalize">{key}</h4>
                        <Badge variant={pref.enabled ? 'default' : 'secondary'}>
                          {pref.enabled ? 'Enabled' : 'Disabled'}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center justify-between">
                          <span>Threshold:</span>
                          <span>{pref.threshold}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Frequency:</span>
                          <span className="capitalize">{pref.frequency}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Channels:</span>
                          <span>{pref.channels.length}</span>
                        </div>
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
                    <Bell className="w-4 h-4 mr-2" />
                    Mark All as Read
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure Alerts
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Volume2 className="w-4 h-4 mr-2" />
                    Test Notifications
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Alert Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600" />
                  Smart Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {alertsData?.recommendations.map((rec: any, index: number) => (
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

            {/* Alert Channels */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-green-600" />
                  Notification Channels
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4" />
                      <span className="text-sm">In-App Notifications</span>
                    </div>
                    <Badge variant="default">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Email Alerts</span>
                    </div>
                    <Badge variant="default">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      <span className="text-sm">Push Notifications</span>
                    </div>
                    <Badge variant="secondary">Inactive</Badge>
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

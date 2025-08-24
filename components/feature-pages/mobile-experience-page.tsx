"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Smartphone, 
  Download, 
  Wifi, 
  WifiOff, 
  Hand, 
  Zap,
  Eye,
  BarChart3,
  Settings,
  Bell,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Monitor,
  Tablet,
  RefreshCw,
  Camera,
  MapPin,
  TrendingUp
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface MobileExperiencePageProps {
  onBack: () => void
}

export default function MobileExperiencePage({ onBack }: MobileExperiencePageProps) {
  const [mobileData, setMobileData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<string>('overview')

  useEffect(() => {
    generateMobileData()
  }, [])

  const generateMobileData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate user's mobile usage patterns
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate device usage statistics
    const deviceUsage = {
      mobile: 65,
      desktop: 25,
      tablet: 10,
      totalSessions: 156,
      averageSessionTime: '12 minutes',
      mostUsedFeature: 'Diagnostics',
      offlineUsage: 23
    }
    
    // Generate mobile performance metrics
    const performanceMetrics = [
      {
        metric: 'Load Time',
        mobile: '2.3s',
        desktop: '1.8s',
        target: '2.0s',
        status: 'good',
        improvement: '+15%'
      },
      {
        metric: 'Touch Response',
        mobile: '120ms',
        desktop: 'N/A',
        target: '100ms',
        status: 'needs-improvement',
        improvement: '-20%'
      },
      {
        metric: 'Offline Sync',
        mobile: '98%',
        desktop: 'N/A',
        target: '95%',
        status: 'excellent',
        improvement: '+3%'
      },
      {
        metric: 'Battery Usage',
        mobile: 'Low',
        desktop: 'N/A',
        target: 'Optimized',
        status: 'good',
        improvement: '+25%'
      }
    ]
    
    // Generate progressive web app features
    const pwaFeatures = [
      {
        feature: 'Install to Home Screen',
        status: 'enabled',
        description: 'Add app to your device home screen for quick access',
        icon: 'Mobile',
        usage: 78
      },
      {
        feature: 'Offline Mode',
        status: 'enabled',
        description: 'Continue using the app without internet connection',
        icon: 'Wifi',
        usage: 45
      },
      {
        feature: 'Push Notifications',
        status: 'enabled',
        description: 'Receive real-time updates and reminders',
        icon: 'Bell',
        usage: 92
      },
      {
        feature: 'Background Sync',
        status: 'enabled',
        description: 'Sync data automatically when connection is restored',
        icon: 'RefreshCw',
        usage: 67
      },
      {
        feature: 'Camera Integration',
        status: 'disabled',
        description: 'Scan documents and capture images directly',
        icon: 'Camera',
        usage: 0
      },
      {
        feature: 'Location Services',
        status: 'disabled',
        description: 'Get location-based insights and recommendations',
        icon: 'MapPin',
        usage: 0
      }
    ]
    
    // Generate touch optimization features
    const touchFeatures = [
      {
        feature: 'Swipe Navigation',
        status: 'enabled',
        description: 'Navigate between sections with swipe gestures',
        usage: 85,
        satisfaction: 4.2
      },
      {
        feature: 'Pinch to Zoom',
        status: 'enabled',
        description: 'Zoom in on charts and detailed views',
        usage: 62,
        satisfaction: 3.8
      },
      {
        feature: 'Long Press Actions',
        status: 'enabled',
        description: 'Access quick actions with long press',
        usage: 34,
        satisfaction: 4.0
      },
      {
        feature: 'Haptic Feedback',
        status: 'enabled',
        description: 'Tactile feedback for interactions',
        usage: 91,
        satisfaction: 4.5
      },
      {
        feature: 'Voice Commands',
        status: 'disabled',
        description: 'Control the app with voice commands',
        usage: 0,
        satisfaction: 0
      }
    ]
    
    // Generate mobile-specific insights
    const mobileInsights = [
      {
        insight: 'Peak Usage Time',
        value: '7:00 PM - 9:00 PM',
        description: 'Most active mobile usage period',
        trend: 'up',
        icon: 'TrendingUp'
      },
      {
        insight: 'Preferred Screen Size',
        value: '6.1 inches',
        description: 'Optimal screen size for your usage',
        trend: 'stable',
        icon: 'Smartphone'
      },
      {
        insight: 'Network Preference',
        value: 'WiFi (78%)',
        description: 'Mostly uses WiFi for app access',
        trend: 'up',
        icon: 'Wifi'
      },
      {
        insight: 'Session Duration',
        value: '12 minutes',
        description: 'Average time spent per session',
        trend: 'up',
        icon: 'Clock'
      }
    ]
    
    // Generate mobile optimization recommendations
    const optimizationRecommendations = [
      {
        type: 'performance',
        title: 'Optimize Touch Response',
        description: 'Improve touch response time to meet target of 100ms',
        impact: 'High',
        effort: 'Medium',
        estimatedImprovement: '+20%'
      },
      {
        type: 'feature',
        title: 'Enable Camera Integration',
        description: 'Add document scanning and image capture capabilities',
        impact: 'Medium',
        effort: 'High',
        estimatedImprovement: '+15%'
      },
      {
        type: 'accessibility',
        title: 'Add Voice Commands',
        description: 'Implement voice control for hands-free operation',
        impact: 'Medium',
        effort: 'High',
        estimatedImprovement: '+10%'
      },
      {
        type: 'performance',
        title: 'Optimize Battery Usage',
        description: 'Reduce background processes to improve battery life',
        impact: 'Low',
        effort: 'Low',
        estimatedImprovement: '+5%'
      }
    ]
    
    // Generate mobile statistics
    const mobileStats = {
      totalMobileSessions: deviceUsage.totalSessions,
      averageSessionTime: deviceUsage.averageSessionTime,
      offlineUsage: deviceUsage.offlineUsage,
      pwaInstallations: 45,
      pushNotificationOptIns: 78,
      touchOptimizationScore: 85,
      mobilePerformanceScore: 78
    }
    
    const data = {
      deviceUsage,
      performanceMetrics,
      pwaFeatures,
      touchFeatures,
      mobileInsights,
      optimizationRecommendations,
      mobileStats,
      currentScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setMobileData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Optimizing mobile experience...</p>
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
                  <Smartphone className="w-6 h-6 text-emerald-600" />
                  Mobile Experience
                </h1>
                <p className="text-muted-foreground">Optimized for mobile devices and touch interactions</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {mobileData?.mobileStats.totalMobileSessions} Sessions
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{mobileData?.mobileStats.mobilePerformanceScore}%</p>
                <p className="text-xs text-muted-foreground">Performance</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Mobile Overview */}
            <Card className="bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200 dark:from-emerald-950 dark:to-green-950 dark:border-emerald-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  Mobile Usage Overview
                </CardTitle>
                <CardDescription>
                  Your mobile app usage patterns and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Mobile Usage</p>
                    <p className="text-3xl font-bold text-emerald-600">{mobileData?.deviceUsage.mobile}%</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Sessions</p>
                    <p className="text-3xl font-bold text-blue-600">{mobileData?.mobileStats.totalMobileSessions}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Offline Usage</p>
                    <p className="text-3xl font-bold text-purple-600">{mobileData?.mobileStats.offlineUsage}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Performance</p>
                    <p className="text-3xl font-bold text-orange-600">{mobileData?.mobileStats.mobilePerformanceScore}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Performance Metrics
                </CardTitle>
                <CardDescription>
                  Mobile-specific performance indicators and targets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mobileData?.performanceMetrics.map((metric: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{metric.metric}</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold">{metric.mobile}</span>
                          <Badge variant={
                            metric.status === 'excellent' ? 'default' :
                            metric.status === 'good' ? 'secondary' :
                            'destructive'
                          }>
                            {metric.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Target:</span>
                          <span className="font-medium">{metric.target}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Improvement:</span>
                          <span className={`font-medium ${
                            metric.improvement.startsWith('+') ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {metric.improvement}
                          </span>
                        </div>
                        {metric.desktop && (
                          <div className="flex items-center justify-between text-sm">
                            <span>Desktop:</span>
                            <span className="text-muted-foreground">{metric.desktop}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Progressive Web App Features */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="w-5 h-5 text-purple-600" />
                  Progressive Web App Features
                </CardTitle>
                <CardDescription>
                  Advanced mobile features for enhanced user experience
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mobileData?.pwaFeatures.map((feature: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                                                 {feature.icon === 'Mobile' && <Smartphone className="w-6 h-6 text-purple-600" />}
                         {feature.icon === 'Wifi' && <Wifi className="w-6 h-6 text-purple-600" />}
                         {feature.icon === 'Bell' && <Bell className="w-6 h-6 text-purple-600" />}
                         {feature.icon === 'RefreshCw' && <RefreshCw className="w-6 h-6 text-purple-600" />}
                         {feature.icon === 'Camera' && <Camera className="w-6 h-6 text-purple-600" />}
                         {feature.icon === 'MapPin' && <MapPin className="w-6 h-6 text-purple-600" />}
                        <div className="flex-1">
                          <h4 className="font-medium">{feature.feature}</h4>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                        <Badge variant={feature.status === 'enabled' ? 'default' : 'secondary'}>
                          {feature.status}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Usage:</span>
                          <span className="font-medium">{feature.usage}%</span>
                        </div>
                        <Progress value={feature.usage} className="h-2" />
                        <Button 
                          size="sm" 
                          variant={feature.status === 'enabled' ? 'outline' : 'default'}
                          className="w-full"
                        >
                          {feature.status === 'enabled' ? 'Configure' : 'Enable'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Touch Optimization */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hand className="w-5 h-5 text-orange-600" />
                  Touch Optimization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mobileData?.touchFeatures.map((feature: any, index: number) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{feature.feature}</h4>
                        <Badge variant={feature.status === 'enabled' ? 'default' : 'secondary'}>
                          {feature.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{feature.description}</p>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span>Usage:</span>
                          <span>{feature.usage}%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Satisfaction:</span>
                          <div className="flex items-center gap-1">
                            <span className="font-medium">{feature.satisfaction}</span>
                            <span className="text-yellow-500">★</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Mobile Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600" />
                  Mobile Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mobileData?.mobileInsights.map((insight: any, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                                             <div className="flex items-center gap-2 mb-2">
                         {insight.icon === 'TrendingUp' && <TrendingUp className="w-4 h-4 text-blue-600" />}
                         {insight.icon === 'Smartphone' && <Smartphone className="w-4 h-4 text-blue-600" />}
                         {insight.icon === 'Wifi' && <Wifi className="w-4 h-4 text-blue-600" />}
                         {insight.icon === 'Clock' && <Clock className="w-4 h-4 text-blue-600" />}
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
                    <Download className="w-4 h-4 mr-2" />
                    Install App
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Mobile Settings
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Bell className="w-4 h-4 mr-2" />
                    Notification Settings
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Wifi className="w-4 h-4 mr-2" />
                    Offline Mode
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Optimization Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-600" />
                  Optimization Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mobileData?.optimizationRecommendations.map((rec: any, index: number) => (
                    <div key={index} className="p-3 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={rec.impact === 'High' ? 'destructive' : 'secondary'}>
                          {rec.impact} Impact
                        </Badge>
                        <span className="font-medium">{rec.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{rec.description}</p>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center justify-between">
                          <span>Effort:</span>
                          <span className="font-medium">{rec.effort}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Improvement:</span>
                          <span className="font-medium text-green-700 dark:text-green-300">{rec.estimatedImprovement}</span>
                        </div>
                      </div>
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

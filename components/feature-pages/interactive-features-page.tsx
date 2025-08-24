"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  MousePointer, 
  Move, 
  Eye, 
  ZoomIn, 
  ZoomOut, 
  Zap,
  Settings,
  BarChart3,
  CheckCircle,
  AlertTriangle,
  Clock,
  Star,
  Maximize2,
  Minimize2,
  Layers,
  Target
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface InteractiveFeaturesPageProps {
  onBack: () => void
}

export default function InteractiveFeaturesPage({ onBack }: InteractiveFeaturesPageProps) {
  const [interactiveData, setInteractiveData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<string>('overview')

  useEffect(() => {
    generateInteractiveData()
  }, [])

  const generateInteractiveData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate user's interaction patterns
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate interactive features
    const interactiveFeatures = [
      {
        feature: 'Hover Details',
        description: 'Rich tooltips and detailed information on hover',
        status: 'enabled',
        usage: 92,
        satisfaction: 4.6,
        category: 'Information',
        icon: 'Eye'
      },
      {
        feature: 'Click to Drill',
        description: 'Deep dive into data with click interactions',
        status: 'enabled',
        usage: 78,
        satisfaction: 4.3,
        category: 'Navigation',
        icon: 'ZoomIn'
      },
      {
        feature: 'Drag & Drop',
        description: 'Customize dashboard layout with drag and drop',
        status: 'enabled',
        usage: 45,
        satisfaction: 4.1,
        category: 'Customization',
        icon: 'Move'
      },
      {
        feature: 'Zoom Controls',
        description: 'Zoom in and out of charts and visualizations',
        status: 'enabled',
        usage: 67,
        satisfaction: 4.2,
        category: 'Visualization',
        icon: 'Maximize2'
      },
      {
        feature: 'Layer Controls',
        description: 'Toggle different data layers and views',
        status: 'enabled',
        usage: 34,
        satisfaction: 3.9,
        category: 'Data',
        icon: 'Layers'
      },
      {
        feature: 'Keyboard Shortcuts',
        description: 'Quick navigation with keyboard shortcuts',
        status: 'disabled',
        usage: 0,
        satisfaction: 0,
        category: 'Accessibility',
        icon: 'Settings'
      }
    ]
    
    // Generate interaction analytics
    const interactionAnalytics = [
      {
        metric: 'Hover Interactions',
        count: 1247,
        trend: '+15%',
        averageTime: '2.3s',
        category: 'Information'
      },
      {
        metric: 'Click Interactions',
        count: 892,
        trend: '+8%',
        averageTime: '1.8s',
        category: 'Navigation'
      },
      {
        metric: 'Drag Operations',
        count: 156,
        trend: '+25%',
        averageTime: '3.2s',
        category: 'Customization'
      },
      {
        metric: 'Zoom Actions',
        count: 234,
        trend: '+12%',
        averageTime: '1.5s',
        category: 'Visualization'
      }
    ]
    
    // Generate interactive elements
    const interactiveElements = [
      {
        element: 'Data Charts',
        interactions: ['Hover', 'Click', 'Zoom', 'Pan'],
        responsiveness: 'Excellent',
        performance: 'Fast',
        accessibility: 'Good'
      },
      {
        element: 'Dashboard Widgets',
        interactions: ['Drag', 'Resize', 'Configure'],
        responsiveness: 'Good',
        performance: 'Medium',
        accessibility: 'Fair'
      },
      {
        element: 'Navigation Menus',
        interactions: ['Hover', 'Click', 'Keyboard'],
        responsiveness: 'Excellent',
        performance: 'Fast',
        accessibility: 'Excellent'
      },
      {
        element: 'Form Elements',
        interactions: ['Focus', 'Validation', 'Auto-save'],
        responsiveness: 'Good',
        performance: 'Fast',
        accessibility: 'Good'
      }
    ]
    
    // Generate user interaction patterns
    const interactionPatterns = [
      {
        pattern: 'Most Active Time',
        value: '2:00 PM - 4:00 PM',
        description: 'Peak interaction period',
        trend: 'up',
        icon: 'Clock'
      },
      {
        pattern: 'Preferred Device',
        value: 'Desktop (65%)',
        description: 'Most interactions on desktop',
        trend: 'stable',
        icon: 'Monitor'
      },
      {
        pattern: 'Interaction Depth',
        value: '3.2 levels',
        description: 'Average drill-down depth',
        trend: 'up',
        icon: 'Layers'
      },
      {
        pattern: 'Session Duration',
        value: '18 minutes',
        description: 'Average interactive session',
        trend: 'up',
        icon: 'Clock'
      }
    ]
    
    // Generate optimization recommendations
    const optimizationRecommendations = [
      {
        type: 'performance',
        title: 'Optimize Drag & Drop',
        description: 'Improve drag and drop performance for smoother experience',
        impact: 'High',
        effort: 'Medium',
        estimatedImprovement: '+20%'
      },
      {
        type: 'accessibility',
        title: 'Enable Keyboard Shortcuts',
        description: 'Add keyboard navigation for better accessibility',
        impact: 'High',
        effort: 'Low',
        estimatedImprovement: '+15%'
      },
      {
        type: 'feature',
        title: 'Add Touch Gestures',
        description: 'Implement touch gestures for mobile users',
        impact: 'Medium',
        effort: 'High',
        estimatedImprovement: '+25%'
      },
      {
        type: 'performance',
        title: 'Optimize Hover Effects',
        description: 'Reduce hover delay for faster information access',
        impact: 'Low',
        effort: 'Low',
        estimatedImprovement: '+10%'
      }
    ]
    
    // Generate interactive statistics
    const interactiveStats = {
      totalInteractions: 2529,
      averageSessionInteractions: 45,
      mostUsedFeature: 'Hover Details',
      interactionSuccessRate: 94,
      accessibilityScore: 78,
      performanceScore: 85
    }
    
    const data = {
      interactiveFeatures,
      interactionAnalytics,
      interactiveElements,
      interactionPatterns,
      optimizationRecommendations,
      interactiveStats,
      currentScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setInteractiveData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading interactive features...</p>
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
                  <MousePointer className="w-6 h-6 text-rose-600" />
                  Interactive Features
                </h1>
                <p className="text-muted-foreground">Rich interactive elements for intuitive data exploration</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {interactiveData?.interactiveStats.totalInteractions} Interactions
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{interactiveData?.interactiveStats.performanceScore}%</p>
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
            
            {/* Interactive Overview */}
            <Card className="bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200 dark:from-rose-950 dark:to-pink-950 dark:border-rose-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MousePointer className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                  Interactive Experience
                </CardTitle>
                <CardDescription>
                  Overview of your interaction patterns and feature usage
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Total Interactions</p>
                    <p className="text-3xl font-bold text-rose-600 dark:text-rose-400">{interactiveData?.interactiveStats.totalInteractions}</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Success Rate</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{interactiveData?.interactiveStats.interactionSuccessRate}%</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Performance</p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">{interactiveData?.interactiveStats.performanceScore}%</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Accessibility</p>
                    <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{interactiveData?.interactiveStats.accessibilityScore}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Interactive Features */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  Interactive Features
                </CardTitle>
                <CardDescription>
                  Available interactive elements and their usage statistics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {interactiveData?.interactiveFeatures.map((feature: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-rose-100 dark:bg-rose-900 rounded-lg flex items-center justify-center">
                          {feature.icon === 'Eye' && <Eye className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
                          {feature.icon === 'ZoomIn' && <ZoomIn className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
                          {feature.icon === 'Move' && <Move className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
                          {feature.icon === 'Maximize2' && <Maximize2 className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
                          {feature.icon === 'Layers' && <Layers className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
                          {feature.icon === 'Settings' && <Settings className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
                        </div>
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
                        {feature.satisfaction > 0 && (
                          <div className="flex items-center justify-between text-sm">
                            <span>Satisfaction:</span>
                            <div className="flex items-center gap-1">
                              <span className="font-medium">{feature.satisfaction}</span>
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            </div>
                          </div>
                        )}
                        <Badge variant="outline" className="text-xs">{feature.category}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Interaction Analytics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Interaction Analytics
                </CardTitle>
                <CardDescription>
                  Detailed analytics of your interaction patterns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {interactiveData?.interactionAnalytics.map((analytic: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{analytic.metric}</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold">{analytic.count}</span>
                          <Badge variant="default" className="text-xs">
                            {analytic.trend}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Average Time:</span>
                          <span className="font-medium">{analytic.averageTime}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Category:</span>
                          <Badge variant="outline" className="text-xs">{analytic.category}</Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Interactive Elements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Interactive Elements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {interactiveData?.interactiveElements.map((element: any, index: number) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{element.element}</h4>
                        <Badge variant="outline">{element.interactions.length} interactions</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1">
                          {element.interactions.map((interaction: string, i: number) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {interaction}
                            </Badge>
                          ))}
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div>
                            <span className="text-muted-foreground">Responsiveness:</span>
                            <div className="font-medium">{element.responsiveness}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Performance:</span>
                            <div className="font-medium">{element.performance}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Accessibility:</span>
                            <div className="font-medium">{element.accessibility}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Interaction Patterns */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Interaction Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {interactiveData?.interactionPatterns.map((pattern: any, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center gap-2 mb-2">
                        {pattern.icon === 'Clock' && <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                        {pattern.icon === 'Monitor' && <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                        {pattern.icon === 'Layers' && <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                        <span className="font-medium">{pattern.pattern}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-blue-800 dark:text-blue-200">{pattern.value}</div>
                        <div className="text-xs text-muted-foreground">{pattern.description}</div>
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
                  <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <MousePointer className="w-4 h-4 mr-2" />
                    Test Interactions
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Customize Layout
                  </Button>
                  <Button variant="outline" className="w-full">
                    <ZoomIn className="w-4 h-4 mr-2" />
                    Explore Data
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Move className="w-4 h-4 mr-2" />
                    Drag & Drop
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Optimization Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Optimization Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {interactiveData?.optimizationRecommendations.map((rec: any, index: number) => (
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

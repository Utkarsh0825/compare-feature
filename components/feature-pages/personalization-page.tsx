"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Settings, 
  Palette, 
  Layout, 
  Bookmark, 
  Target, 
  Eye,
  BarChart3,
  Zap,
  Star,
  Clock,
  Users,
  TrendingUp,
  Save,
  Edit
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface PersonalizationPageProps {
  onBack: () => void
}

export default function PersonalizationPage({ onBack }: PersonalizationPageProps) {
  const [personalizationData, setPersonalizationData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<string>('dashboard')

  useEffect(() => {
    generatePersonalizationData()
  }, [])

  const generatePersonalizationData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate user preferences based on activity patterns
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
    
    // Generate dashboard layouts
    const dashboardLayouts = [
      {
        id: 'default',
        name: 'Default Layout',
        description: 'Standard dashboard with all sections',
        active: true,
        sections: ['overview', 'progress', 'insights', 'activities'],
        icon: '📊'
      },
      {
        id: 'minimal',
        name: 'Minimal Layout',
        description: 'Clean, focused view with essential metrics',
        active: false,
        sections: ['overview', 'progress'],
        icon: '🎯'
      },
      {
        id: 'detailed',
        name: 'Detailed Layout',
        description: 'Comprehensive view with all analytics',
        active: false,
        sections: ['overview', 'progress', 'insights', 'activities', 'comparison', 'goals'],
        icon: '📈'
      },
      {
        id: 'custom',
        name: 'Custom Layout',
        description: 'Your personalized arrangement',
        active: false,
        sections: ['overview', 'insights', 'goals'],
        icon: '⚙️'
      }
    ]
    
    // Generate saved views
    const savedViews = [
      {
        id: 1,
        name: 'Weekly Progress',
        description: 'Focus on weekly learning progress',
        category: 'Progress',
        lastUsed: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        icon: '📅',
        pinned: true
      },
      {
        id: 2,
        name: 'Performance Focus',
        description: 'View focused on performance metrics',
        category: 'Analytics',
        lastUsed: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        icon: '📊',
        pinned: false
      },
      {
        id: 3,
        name: 'Goal Tracking',
        description: 'Dashboard optimized for goal monitoring',
        category: 'Goals',
        lastUsed: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        icon: '🎯',
        pinned: true
      },
      {
        id: 4,
        name: 'Quick Overview',
        description: 'Essential metrics at a glance',
        category: 'Overview',
        lastUsed: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
        icon: '👁️',
        pinned: false
      }
    ]
    
    // Generate personalized learning paths
    const learningPaths = [
      {
        id: 1,
        name: 'Data Management Focus',
        description: 'Path optimized for data management skills',
        difficulty: 'Intermediate',
        duration: '4 weeks',
        progress: 75,
        tools: ['Data Hygiene', 'Financial Health'],
        active: true,
        icon: '🗄️'
      },
      {
        id: 2,
        name: 'Marketing Excellence',
        description: 'Comprehensive marketing skill development',
        difficulty: 'Advanced',
        duration: '6 weeks',
        progress: 45,
        tools: ['Marketing Effectiveness', 'Customer Acquisition'],
        active: false,
        icon: '📢'
      },
      {
        id: 3,
        name: 'Operational Mastery',
        description: 'Focus on operational efficiency',
        difficulty: 'Intermediate',
        duration: '3 weeks',
        progress: 20,
        tools: ['Operational Efficiency'],
        active: false,
        icon: '⚡'
      }
    ]
    
    // Generate theme preferences
    const themePreferences = {
      currentTheme: 'auto',
      availableThemes: [
        { id: 'light', name: 'Light Theme', description: 'Clean, bright interface', active: false },
        { id: 'dark', name: 'Dark Theme', description: 'Easy on the eyes', active: false },
        { id: 'auto', name: 'Auto Theme', description: 'Follows system preference', active: true }
      ],
      colorScheme: 'blue',
      fontSize: 'medium',
      compactMode: false
    }
    
    // Generate accessibility settings
    const accessibilitySettings = {
      highContrast: false,
      reducedMotion: false,
      screenReader: false,
      keyboardNavigation: true,
      focusIndicators: true
    }
    
    // Generate personalization statistics
    const personalizationStats = {
      totalViews: savedViews.length,
      pinnedViews: savedViews.filter(v => v.pinned).length,
      activePaths: learningPaths.filter(p => p.active).length,
      customizationLevel: 85,
      lastCustomization: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    }
    
    // Generate recommendations
    const recommendations = [
      {
        type: 'layout',
        title: 'Try Minimal Layout',
        description: 'Based on your usage patterns, you might prefer a cleaner view',
        action: 'Switch to minimal layout',
        impact: 'Medium'
      },
      {
        type: 'path',
        title: 'Complete Data Management Path',
        description: 'You\'re 75% through the Data Management path',
        action: 'Continue learning path',
        impact: 'High'
      },
      {
        type: 'view',
        title: 'Pin Weekly Progress View',
        description: 'You use this view frequently - consider pinning it',
        action: 'Pin to favorites',
        impact: 'Low'
      }
    ]
    
    const data = {
      dashboardLayouts,
      savedViews,
      learningPaths,
      themePreferences,
      accessibilitySettings,
      personalizationStats,
      recommendations,
      learningStyle,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setPersonalizationData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Personalizing your experience...</p>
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
                  <Settings className="w-6 h-6 text-lime-600" />
                  Personalization
                </h1>
                <p className="text-muted-foreground">Customize your experience to match your preferences</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {personalizationData?.personalizationStats.customizationLevel}% Customized
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium capitalize">{personalizationData?.learningStyle}</p>
                <p className="text-xs text-muted-foreground">Learning Style</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Personalization Overview */}
            <Card className="bg-gradient-to-br from-lime-50 to-green-50 border-lime-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-lime-600" />
                  Your Personalized Experience
                </CardTitle>
                <CardDescription>
                  Overview of your customization preferences and learning style
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Saved Views</p>
                    <p className="text-3xl font-bold text-blue-600">{personalizationData?.personalizationStats.totalViews}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Active Paths</p>
                    <p className="text-3xl font-bold text-green-600">{personalizationData?.personalizationStats.activePaths}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Customization</p>
                    <p className="text-3xl font-bold text-purple-600">{personalizationData?.personalizationStats.customizationLevel}%</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Learning Style</p>
                    <p className="text-3xl font-bold text-orange-600 capitalize">{personalizationData?.learningStyle}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dashboard Layouts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layout className="w-5 h-5 text-blue-600" />
                  Dashboard Layouts
                </CardTitle>
                <CardDescription>
                  Choose how your dashboard is organized and displayed
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {personalizationData?.dashboardLayouts.map((layout: any, index: number) => (
                    <div key={index} className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      layout.active ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{layout.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-medium">{layout.name}</h4>
                          <p className="text-sm text-muted-foreground">{layout.description}</p>
                        </div>
                        {layout.active && <Badge variant="default">Active</Badge>}
                      </div>
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1">
                          {layout.sections.map((section: string, sIndex: number) => (
                            <Badge key={sIndex} variant="outline" className="text-xs">
                              {section}
                            </Badge>
                          ))}
                        </div>
                        <Button 
                          variant={layout.active ? "default" : "outline"} 
                          size="sm" 
                          className="w-full"
                        >
                          {layout.active ? 'Current Layout' : 'Apply Layout'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Saved Views */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bookmark className="w-5 h-5 text-purple-600" />
                  Saved Views
                </CardTitle>
                <CardDescription>
                  Your bookmarked and frequently used dashboard views
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {personalizationData?.savedViews.map((view: any, index: number) => (
                    <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                      <span className="text-2xl">{view.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{view.name}</h4>
                          {view.pinned && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                          <Badge variant="outline">{view.category}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{view.description}</p>
                        <p className="text-xs text-muted-foreground">
                          Last used: {new Date(view.lastUsed).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Paths */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600" />
                  Personalized Learning Paths
                </CardTitle>
                <CardDescription>
                  Custom learning paths tailored to your preferences and goals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {personalizationData?.learningPaths.map((path: any, index: number) => (
                    <div key={index} className={`p-4 border rounded-lg ${
                      path.active ? 'border-green-500 bg-green-50' : 'border-gray-200'
                    }`}>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{path.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{path.name}</h4>
                            {path.active && <Badge variant="default">Active</Badge>}
                            <Badge variant="outline">{path.difficulty}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{path.description}</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Progress</span>
                          <span className="text-sm font-medium">{path.progress}%</span>
                        </div>
                        <Progress value={path.progress} className="h-2" />
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Duration: {path.duration}</span>
                          <span>{path.tools.length} tools</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {path.tools.map((tool: string, tIndex: number) => (
                            <Badge key={tIndex} variant="outline" className="text-xs">
                              {tool}
                            </Badge>
                          ))}
                        </div>
                        <Button 
                          variant={path.active ? "default" : "outline"} 
                          size="sm" 
                          className="w-full"
                        >
                          {path.active ? 'Continue Path' : 'Start Path'}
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
            
            {/* Theme Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-purple-600" />
                  Theme Preferences
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {personalizationData?.themePreferences.availableThemes.map((theme: any, index: number) => (
                    <div key={index} className={`p-3 border rounded-lg cursor-pointer ${
                      theme.active ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{theme.name}</h4>
                          <p className="text-sm text-muted-foreground">{theme.description}</p>
                        </div>
                        {theme.active && <Badge variant="default">Active</Badge>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Accessibility Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600" />
                  Accessibility
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(personalizationData?.accessibilitySettings || {}).map(([key, value]: [string, any]) => (
                    <div key={key} className="flex items-center justify-between p-2 border rounded-lg">
                      <span className="text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <Badge variant={value ? 'default' : 'secondary'}>
                        {value ? 'Enabled' : 'Disabled'}
                      </Badge>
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
                    <Save className="w-4 h-4 mr-2" />
                    Save Current View
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Layout className="w-4 h-4 mr-2" />
                    Customize Layout
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Target className="w-4 h-4 mr-2" />
                    Create Learning Path
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Advanced Settings
                  </Button>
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
                  {personalizationData?.recommendations.map((rec: any, index: number) => (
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
          </div>
        </div>
      </div>
    </div>
  )
}

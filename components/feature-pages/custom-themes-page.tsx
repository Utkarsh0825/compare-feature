"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Palette, 
  Moon, 
  Sun, 
  Eye, 
  Accessibility, 
  Zap,
  Settings,
  BarChart3,
  CheckCircle,
  AlertTriangle,
  Clock,
  Star,
  Monitor,
  Smartphone
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface CustomThemesPageProps {
  onBack: () => void
}

export default function CustomThemesPage({ onBack }: CustomThemesPageProps) {
  const [themeData, setThemeData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<string>('themes')

  useEffect(() => {
    generateThemeData()
  }, [])

  const generateThemeData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate user's theme preferences
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate available themes
    const availableThemes = [
      {
        id: 'light',
        name: 'Light Theme',
        description: 'Clean, bright interface for daytime use',
        status: 'available',
        primaryColor: '#3b82f6',
        secondaryColor: '#64748b',
        backgroundColor: '#ffffff',
        textColor: '#1f2937',
        accentColor: '#10b981',
        preview: 'bg-white border border-gray-200',
        usage: 45,
        satisfaction: 4.2
      },
      {
        id: 'dark',
        name: 'Dark Theme',
        description: 'Easy on the eyes for low-light environments',
        status: 'available',
        primaryColor: '#60a5fa',
        secondaryColor: '#94a3b8',
        backgroundColor: '#0f172a',
        textColor: '#f8fafc',
        accentColor: '#34d399',
        preview: 'bg-slate-900 border border-slate-700',
        usage: 35,
        satisfaction: 4.5
      },
      {
        id: 'auto',
        name: 'Auto Theme',
        description: 'Follows your system preference automatically',
        status: 'active',
        primaryColor: '#3b82f6',
        secondaryColor: '#64748b',
        backgroundColor: 'auto',
        textColor: 'auto',
        accentColor: '#10b981',
        preview: 'bg-gradient-to-r from-blue-50 to-slate-50 border border-blue-200',
        usage: 20,
        satisfaction: 4.8
      },
      {
        id: 'high-contrast',
        name: 'High Contrast',
        description: 'Maximum contrast for accessibility',
        status: 'available',
        primaryColor: '#000000',
        secondaryColor: '#ffffff',
        backgroundColor: '#ffffff',
        textColor: '#000000',
        accentColor: '#dc2626',
        preview: 'bg-white border-2 border-black',
        usage: 5,
        satisfaction: 4.0
      },
      {
        id: 'sepia',
        name: 'Sepia Mode',
        description: 'Warm, paper-like appearance',
        status: 'coming-soon',
        primaryColor: '#8b4513',
        secondaryColor: '#a0522d',
        backgroundColor: '#f5f5dc',
        textColor: '#2f1b14',
        accentColor: '#d2691e',
        preview: 'bg-amber-50 border border-amber-200',
        usage: 0,
        satisfaction: 0
      },
      {
        id: 'blue-light',
        name: 'Blue Light Filter',
        description: 'Reduces eye strain in evening hours',
        status: 'coming-soon',
        primaryColor: '#1e40af',
        secondaryColor: '#475569',
        backgroundColor: '#fef3c7',
        textColor: '#1e293b',
        accentColor: '#f59e0b',
        preview: 'bg-yellow-50 border border-yellow-200',
        usage: 0,
        satisfaction: 0
      }
    ]
    
    // Generate accessibility settings
    const accessibilitySettings = [
      {
        setting: 'High Contrast Mode',
        description: 'Increase contrast for better visibility',
        status: false,
        impact: 'High',
        category: 'Visual'
      },
      {
        setting: 'Reduced Motion',
        description: 'Minimize animations and transitions',
        status: true,
        impact: 'Medium',
        category: 'Motion'
      },
      {
        setting: 'Screen Reader Support',
        description: 'Enhanced compatibility with assistive technologies',
        status: false,
        impact: 'High',
        category: 'Accessibility'
      },
      {
        setting: 'Keyboard Navigation',
        description: 'Full keyboard accessibility',
        status: true,
        impact: 'High',
        category: 'Navigation'
      },
      {
        setting: 'Focus Indicators',
        description: 'Clear focus indicators for keyboard users',
        status: true,
        impact: 'Medium',
        category: 'Visual'
      },
      {
        setting: 'Large Text',
        description: 'Increase font size for better readability',
        status: false,
        impact: 'Medium',
        category: 'Visual'
      }
    ]
    
    // Generate color customization options
    const colorCustomization = [
      {
        category: 'Primary Colors',
        colors: [
          { name: 'Blue', hex: '#3b82f6', usage: 45 },
          { name: 'Green', hex: '#10b981', usage: 25 },
          { name: 'Purple', hex: '#8b5cf6', usage: 15 },
          { name: 'Orange', hex: '#f59e0b', usage: 10 },
          { name: 'Red', hex: '#ef4444', usage: 5 }
        ]
      },
      {
        category: 'Accent Colors',
        colors: [
          { name: 'Teal', hex: '#14b8a6', usage: 30 },
          { name: 'Indigo', hex: '#6366f1', usage: 20 },
          { name: 'Pink', hex: '#ec4899', usage: 15 },
          { name: 'Yellow', hex: '#eab308', usage: 20 },
          { name: 'Gray', hex: '#6b7280', usage: 15 }
        ]
      }
    ]
    
    // Generate theme usage statistics
    const themeStats = {
      totalThemes: availableThemes.length,
      activeTheme: 'auto',
      themeChanges: 12,
      accessibilityScore: 85,
      customizationLevel: 70,
      lastCustomization: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    }
    
    // Generate theme recommendations
    const themeRecommendations = [
      {
        type: 'accessibility',
        title: 'Enable High Contrast Mode',
        description: 'Improve visibility and reduce eye strain',
        action: 'Enable high contrast',
        impact: 'High'
      },
      {
        type: 'customization',
        title: 'Try Dark Theme',
        description: 'Better for evening use and battery life',
        action: 'Switch to dark theme',
        impact: 'Medium'
      },
      {
        type: 'accessibility',
        title: 'Enable Screen Reader Support',
        description: 'Enhanced compatibility with assistive technologies',
        action: 'Enable screen reader support',
        impact: 'High'
      }
    ]
    
    const data = {
      availableThemes,
      accessibilitySettings,
      colorCustomization,
      themeStats,
      themeRecommendations,
      currentScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setThemeData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading theme customization...</p>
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
                  <Palette className="w-6 h-6 text-violet-600" />
                  Custom Themes
                </h1>
                <p className="text-muted-foreground">Personalize your interface with custom themes and accessibility options</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {themeData?.themeStats.customizationLevel}% Customized
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{themeData?.themeStats.accessibilityScore}%</p>
                <p className="text-xs text-muted-foreground">Accessibility</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Theme Overview */}
            <Card className="bg-gradient-to-br from-violet-50 to-purple-50 border-violet-200 dark:from-violet-950 dark:to-purple-950 dark:border-violet-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                  Theme Customization
                </CardTitle>
                <CardDescription>
                  Overview of your theme preferences and customization level
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Available Themes</p>
                    <p className="text-3xl font-bold text-violet-600 dark:text-violet-400">{themeData?.themeStats.totalThemes}</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Customization</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{themeData?.themeStats.customizationLevel}%</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Accessibility</p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">{themeData?.themeStats.accessibilityScore}%</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Theme Changes</p>
                    <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{themeData?.themeStats.themeChanges}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Available Themes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sun className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  Available Themes
                </CardTitle>
                <CardDescription>
                  Choose from a variety of themes to match your preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {themeData?.availableThemes.map((theme: any, index: number) => (
                    <div key={index} className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      theme.status === 'active' ? 'border-violet-500 bg-violet-50 dark:bg-violet-950' : 
                      theme.status === 'available' ? 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600' :
                      'border-gray-200 dark:border-gray-700 opacity-60'
                    }`}>
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-12 h-12 rounded-lg ${theme.preview} flex items-center justify-center`}>
                          <Palette className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{theme.name}</h4>
                          <p className="text-sm text-muted-foreground">{theme.description}</p>
                        </div>
                        <div className="text-right">
                          {theme.status === 'active' && <Badge variant="default">Active</Badge>}
                          {theme.status === 'available' && <Badge variant="secondary">Available</Badge>}
                          {theme.status === 'coming-soon' && <Badge variant="outline">Coming Soon</Badge>}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Usage:</span>
                          <span className="font-medium">{theme.usage}%</span>
                        </div>
                        {theme.satisfaction > 0 && (
                          <div className="flex items-center justify-between text-sm">
                            <span>Satisfaction:</span>
                            <div className="flex items-center gap-1">
                              <span className="font-medium">{theme.satisfaction}</span>
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            </div>
                          </div>
                        )}
                        <Button 
                          variant={theme.status === 'active' ? "default" : "outline"} 
                          size="sm" 
                          className="w-full"
                          disabled={theme.status === 'coming-soon'}
                        >
                          {theme.status === 'active' ? 'Current Theme' : 
                           theme.status === 'available' ? 'Apply Theme' : 'Coming Soon'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Color Customization */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  Color Customization
                </CardTitle>
                <CardDescription>
                  Customize your color scheme to match your brand or preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {themeData?.colorCustomization.map((category: any, index: number) => (
                    <div key={index} className="space-y-3">
                      <h4 className="font-medium">{category.category}</h4>
                      <div className="grid grid-cols-5 gap-3">
                        {category.colors.map((color: any, cIndex: number) => (
                          <div key={cIndex} className="text-center">
                            <div 
                              className="w-12 h-12 rounded-lg mx-auto mb-2 cursor-pointer border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600"
                              style={{ backgroundColor: color.hex }}
                              title={color.name}
                            />
                            <p className="text-xs font-medium">{color.name}</p>
                            <p className="text-xs text-muted-foreground">{color.usage}%</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Accessibility Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Accessibility className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Accessibility
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {themeData?.accessibilitySettings.map((setting: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{setting.setting}</h4>
                          <Badge variant={setting.impact === 'High' ? 'destructive' : 'secondary'}>
                            {setting.impact}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{setting.description}</p>
                      </div>
                      <Badge variant={setting.status ? 'default' : 'secondary'}>
                        {setting.status ? 'Enabled' : 'Disabled'}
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
                  <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <Sun className="w-4 h-4 mr-2" />
                    Light Mode
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Moon className="w-4 h-4 mr-2" />
                    Dark Mode
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Auto Theme
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Accessibility className="w-4 h-4 mr-2" />
                    Accessibility
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {themeData?.themeRecommendations.map((rec: any, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={rec.impact === 'High' ? 'destructive' : 'secondary'}>
                          {rec.impact} Impact
                        </Badge>
                        <span className="font-medium">{rec.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{rec.description}</p>
                      <p className="text-sm font-medium text-blue-800 dark:text-blue-200">{rec.action}</p>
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

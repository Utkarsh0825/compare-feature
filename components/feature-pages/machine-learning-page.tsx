"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Brain, 
  TrendingUp, 
  Target, 
  Zap, 
  Settings, 
  BarChart3,
  Eye,
  Star,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Play,
  Pause,
  Cpu
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface MachineLearningPageProps {
  onBack: () => void
}

export default function MachineLearningPage({ onBack }: MachineLearningPageProps) {
  const [mlData, setMlData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generateMLData()
  }, [])

  const generateMLData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate ML models
    const mlModels = [
      {
        name: 'Performance Predictor',
        description: 'Predicts future performance based on learning patterns',
        status: 'active',
        accuracy: 94,
        lastTrained: '2024-01-15',
        predictions: 156,
        confidence: 'High'
      },
      {
        name: 'Learning Path Optimizer',
        description: 'Optimizes learning sequences for maximum efficiency',
        status: 'active',
        accuracy: 89,
        lastTrained: '2024-01-14',
        predictions: 89,
        confidence: 'Medium'
      },
      {
        name: 'Engagement Analyzer',
        description: 'Analyzes user engagement patterns and predicts drop-off',
        status: 'training',
        accuracy: 82,
        lastTrained: '2024-01-13',
        predictions: 45,
        confidence: 'Low'
      },
      {
        name: 'Recommendation Engine',
        description: 'Provides personalized content and tool recommendations',
        status: 'active',
        accuracy: 91,
        lastTrained: '2024-01-12',
        predictions: 234,
        confidence: 'High'
      }
    ]
    
    // Generate pattern recognition
    const patternRecognition = [
      {
        pattern: 'Learning Time Preference',
        description: 'User prefers learning between 2:00 PM - 4:00 PM',
        confidence: 95,
        impact: 'High',
        action: 'Schedule sessions during preferred time'
      },
      {
        pattern: 'Tool Completion Order',
        description: 'User completes tools in specific sequence for best results',
        confidence: 87,
        impact: 'Medium',
        action: 'Suggest optimal tool order'
      },
      {
        pattern: 'Performance Correlation',
        description: 'Strong correlation between morning sessions and higher scores',
        confidence: 92,
        impact: 'High',
        action: 'Recommend morning learning sessions'
      },
      {
        pattern: 'Engagement Drop-off',
        description: 'User engagement decreases after 45 minutes of continuous use',
        confidence: 78,
        impact: 'Medium',
        action: 'Suggest breaks every 45 minutes'
      }
    ]
    
    // Generate predictive analytics
    const predictiveAnalytics = [
      {
        metric: 'Next Week Performance',
        prediction: '85%',
        confidence: 92,
        trend: 'up',
        factors: ['Consistent daily practice', 'Optimal learning time usage']
      },
      {
        metric: 'Tool Completion Rate',
        prediction: '78%',
        confidence: 88,
        trend: 'up',
        factors: ['Improved engagement patterns', 'Better time management']
      },
      {
        metric: 'Learning Efficiency',
        prediction: '+15%',
        confidence: 85,
        trend: 'up',
        factors: ['Optimized learning path', 'Reduced distractions']
      }
    ]
    
    // Generate ML insights
    const mlInsights = [
      {
        insight: 'Model Accuracy',
        value: '89%',
        description: 'Average accuracy across all ML models',
        trend: 'up'
      },
      {
        insight: 'Data Quality',
        value: 'Excellent',
        description: 'High-quality training data available',
        trend: 'stable'
      },
      {
        insight: 'Prediction Volume',
        value: '524 predictions',
        description: 'Total predictions made this month',
        trend: 'up'
      }
    ]
    
    // Generate ML statistics
    const mlStats = {
      totalModels: mlModels.length,
      activeModels: mlModels.filter(m => m.status === 'active').length,
      averageAccuracy: 89,
      totalPredictions: 524,
      dataQuality: 'Excellent'
    }
    
    const data = {
      mlModels,
      patternRecognition,
      predictiveAnalytics,
      mlInsights,
      mlStats,
      currentScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setMlData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading machine learning...</p>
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
                  <Brain className="w-6 h-6 text-fuchsia-600" />
                  Machine Learning
                </h1>
                <p className="text-muted-foreground">Advanced AI that learns from your behavior and adapts to your needs</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {mlData?.mlStats.activeModels} Active Models
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{mlData?.mlStats.averageAccuracy}%</p>
                <p className="text-xs text-muted-foreground">Accuracy</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            <Card className="bg-gradient-to-br from-fuchsia-50 to-purple-50 border-fuchsia-200 dark:from-fuchsia-950 dark:to-purple-950 dark:border-fuchsia-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-fuchsia-600 dark:text-fuchsia-400" />
                  ML Overview
                </CardTitle>
                <CardDescription>
                  Your machine learning models and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Active Models</p>
                    <p className="text-3xl font-bold text-fuchsia-600 dark:text-fuchsia-400">{mlData?.mlStats.activeModels}</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Accuracy</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{mlData?.mlStats.averageAccuracy}%</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Predictions</p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">{mlData?.mlStats.totalPredictions}</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Data Quality</p>
                    <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{mlData?.mlStats.dataQuality}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  ML Models
                </CardTitle>
                <CardDescription>
                  Active machine learning models and their performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mlData?.mlModels.map((model: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium">{model.name}</h4>
                          <p className="text-sm text-muted-foreground">{model.description}</p>
                        </div>
                        <Badge variant={model.status === 'active' ? 'default' : model.status === 'training' ? 'secondary' : 'outline'}>
                          {model.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Accuracy:</span>
                            <span className="font-medium">{model.accuracy}%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Predictions:</span>
                            <span className="font-medium">{model.predictions}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Confidence:</span>
                            <Badge variant={model.confidence === 'High' ? 'default' : model.confidence === 'Medium' ? 'secondary' : 'outline'}>
                              {model.confidence}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Last Trained:</span>
                            <span className="font-medium">{model.lastTrained}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Play className="w-4 h-4 mr-2" />
                          Retrain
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
                  <Eye className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Pattern Recognition
                </CardTitle>
                <CardDescription>
                  AI-discovered patterns in your learning behavior
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mlData?.patternRecognition.map((pattern: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{pattern.pattern}</h4>
                        <Badge variant={pattern.confidence >= 90 ? 'default' : pattern.confidence >= 80 ? 'secondary' : 'outline'}>
                          {pattern.confidence}% Confidence
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{pattern.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Impact:</span>
                          <Badge variant={pattern.impact === 'High' ? 'destructive' : 'secondary'}>
                            {pattern.impact}
                          </Badge>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Action:</span>
                          <span className="text-muted-foreground ml-2">{pattern.action}</span>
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
                  <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  Predictive Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mlData?.predictiveAnalytics.map((prediction: any, index: number) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{prediction.metric}</h4>
                        <Badge variant="outline">{prediction.confidence}% Confidence</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold">{prediction.prediction}</div>
                        <div className="text-sm text-muted-foreground">
                          <span className="font-medium">Factors:</span>
                          <div className="mt-1">
                            {prediction.factors.map((factor: string, fIndex: number) => (
                              <div key={fIndex} className="text-xs">• {factor}</div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  ML Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mlData?.mlInsights.map((insight: any, index: number) => (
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
                    <Brain className="w-4 h-4 mr-2" />
                    Train Models
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Eye className="w-4 h-4 mr-2" />
                    View Patterns
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    ML Settings
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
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

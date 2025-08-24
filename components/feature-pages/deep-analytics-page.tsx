"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Eye, 
  Search, 
  TrendingUp, 
  Clock, 
  Target, 
  BarChart3,
  PieChart,
  Filter,
  Layers,
  Zap,
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  Download
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface DeepAnalyticsPageProps {
  onBack: () => void
}

export default function DeepAnalyticsPage({ onBack }: DeepAnalyticsPageProps) {
  const [analyticsData, setAnalyticsData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedTool, setSelectedTool] = useState<string>('all')

  useEffect(() => {
    generateDeepAnalytics()
  }, [])

  const generateDeepAnalytics = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Generate question-level analysis (simulated data)
    const questionAnalysis = [
      {
        toolName: 'Data Hygiene',
        questions: [
          { id: 1, text: 'Data backup procedures', difficulty: 'Medium', successRate: 85, avgTime: 45, category: 'Security' },
          { id: 2, text: 'Data validation processes', difficulty: 'Hard', successRate: 62, avgTime: 78, category: 'Quality' },
          { id: 3, text: 'Data cleaning protocols', difficulty: 'Easy', successRate: 91, avgTime: 32, category: 'Quality' },
          { id: 4, text: 'Data access controls', difficulty: 'Medium', successRate: 73, avgTime: 56, category: 'Security' }
        ]
      },
      {
        toolName: 'Financial Health',
        questions: [
          { id: 5, text: 'Cash flow management', difficulty: 'Hard', successRate: 58, avgTime: 89, category: 'Cash Flow' },
          { id: 6, text: 'Budget planning', difficulty: 'Medium', successRate: 82, avgTime: 67, category: 'Planning' },
          { id: 7, text: 'Financial reporting', difficulty: 'Medium', successRate: 76, avgTime: 54, category: 'Reporting' },
          { id: 8, text: 'Expense tracking', difficulty: 'Easy', successRate: 88, avgTime: 28, category: 'Tracking' }
        ]
      },
      {
        toolName: 'Marketing Effectiveness',
        questions: [
          { id: 9, text: 'Customer segmentation', difficulty: 'Hard', successRate: 65, avgTime: 92, category: 'Strategy' },
          { id: 10, text: 'Campaign measurement', difficulty: 'Medium', successRate: 79, avgTime: 61, category: 'Analytics' },
          { id: 11, text: 'Brand awareness', difficulty: 'Medium', successRate: 71, avgTime: 58, category: 'Branding' },
          { id: 12, text: 'Lead generation', difficulty: 'Hard', successRate: 54, avgTime: 85, category: 'Acquisition' }
        ]
      }
    ]
    
    // Generate pattern recognition
    const patterns = [
      {
        type: 'learning',
        title: 'Accelerated Learning Pattern',
        description: 'You show 40% faster improvement in tools you attempt multiple times',
        confidence: 87,
        impact: 'High',
        recommendation: 'Focus on retaking tools with lower scores'
      },
      {
        type: 'timing',
        title: 'Peak Performance Time',
        description: 'Your best scores occur between 2-4 PM on weekdays',
        confidence: 92,
        impact: 'Medium',
        recommendation: 'Schedule important diagnostics during peak hours'
      },
      {
        type: 'difficulty',
        title: 'Challenge-Seeking Behavior',
        description: 'You perform better on complex questions than simple ones',
        confidence: 78,
        impact: 'Medium',
        recommendation: 'Prioritize advanced-level diagnostics'
      }
    ]
    
    // Generate efficiency metrics
    const efficiencyMetrics = {
      timeAnalysis: {
        averageTimePerQuestion: 58,
        fastestCategory: 'Data Hygiene',
        slowestCategory: 'Financial Health',
        timeImprovement: 23
      },
      accuracyAnalysis: {
        overallAccuracy: 76,
        mostAccurateCategory: 'Data Management',
        leastAccurateCategory: 'Marketing',
        accuracyTrend: 'improving'
      },
      consistencyAnalysis: {
        consistencyScore: 82,
        mostConsistentTool: 'Data Hygiene',
        leastConsistentTool: 'Marketing Effectiveness',
        consistencyTrend: 'stable'
      }
    }
    
    // Generate correlations
    const correlations = [
      {
        factor1: 'Time Spent',
        factor2: 'Score Improvement',
        correlation: 0.73,
        strength: 'Strong',
        insight: 'More time spent correlates with better scores'
      },
      {
        factor1: 'Attempt Frequency',
        factor2: 'Learning Retention',
        correlation: 0.68,
        strength: 'Moderate',
        insight: 'Regular attempts improve long-term retention'
      },
      {
        factor1: 'Question Difficulty',
        factor2: 'Engagement Level',
        correlation: 0.81,
        strength: 'Strong',
        insight: 'Challenging questions increase engagement'
      }
    ]
    
    // Generate recommendations
    const recommendations = [
      {
        category: 'Performance Optimization',
        items: [
          'Focus on Financial Health questions - 23% improvement potential',
          'Increase time allocation for complex questions',
          'Practice Data Hygiene for consistency building'
        ]
      },
      {
        category: 'Learning Strategy',
        items: [
          'Schedule sessions during 2-4 PM peak hours',
          'Retake Marketing Effectiveness for better understanding',
          'Use spaced repetition for difficult concepts'
        ]
      },
      {
        category: 'Time Management',
        items: [
          'Allocate more time for Financial Health diagnostics',
          'Quick review sessions for Data Hygiene maintenance',
          'Deep dive sessions for Marketing concepts'
        ]
      }
    ]
    
    const data = {
      questionAnalysis,
      patterns,
      efficiencyMetrics,
      correlations,
      recommendations,
      totalQuestions: questionAnalysis.reduce((sum, tool) => sum + tool.questions.length, 0),
      averageSuccessRate: questionAnalysis.reduce((sum, tool) => 
        sum + tool.questions.reduce((toolSum, q) => toolSum + q.successRate, 0) / tool.questions.length, 0
      ) / questionAnalysis.length
    }
    
    setAnalyticsData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Analyzing deep patterns...</p>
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
                  <Eye className="w-6 h-6 text-indigo-600" />
                  Deep Analytics
                </h1>
                <p className="text-muted-foreground">Granular analysis at question and pattern level</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {analyticsData?.totalQuestions} Questions
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{analyticsData?.averageSuccessRate.toFixed(0)}%</p>
                <p className="text-xs text-muted-foreground">Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Question-Level Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5 text-blue-600" />
                  Question-Level Performance
                </CardTitle>
                <CardDescription>
                  Detailed breakdown of your performance on individual questions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {analyticsData?.questionAnalysis.map((tool: any, toolIndex: number) => (
                    <div key={toolIndex} className="border rounded-lg p-4">
                      <h3 className="font-semibold mb-4">{tool.toolName}</h3>
                      <div className="space-y-3">
                        {tool.questions.map((question: any, qIndex: number) => (
                          <div key={qIndex} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-medium">Q{question.id}</span>
                                <Badge variant={
                                  question.difficulty === 'Easy' ? 'default' :
                                  question.difficulty === 'Medium' ? 'secondary' :
                                  'destructive'
                                }>
                                  {question.difficulty}
                                </Badge>
                                <Badge variant="outline">{question.category}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">{question.text}</p>
                              <div className="flex items-center gap-4 text-xs">
                                <span>Success: {question.successRate}%</span>
                                <span>Avg Time: {question.avgTime}s</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="w-16 h-16 rounded-full border-4 border-gray-200 flex items-center justify-center"
                                   style={{
                                     background: `conic-gradient(${
                                       question.successRate >= 80 ? '#10b981' :
                                       question.successRate >= 60 ? '#f59e0b' :
                                       '#ef4444'
                                     } ${question.successRate * 3.6}deg, #e5e7eb 0deg)`
                                   }}>
                                <span className="text-xs font-bold">{question.successRate}%</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pattern Recognition */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                  Pattern Recognition
                </CardTitle>
                <CardDescription>
                  AI-identified patterns in your learning behavior
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData?.patterns.map((pattern: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          pattern.type === 'learning' ? 'bg-blue-100' :
                          pattern.type === 'timing' ? 'bg-green-100' :
                          'bg-purple-100'
                        }`}>
                          <span className="text-lg">
                            {pattern.type === 'learning' ? '🧠' :
                             pattern.type === 'timing' ? '⏰' : '🎯'}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{pattern.title}</h4>
                          <p className="text-sm text-muted-foreground">{pattern.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge variant={pattern.impact === 'High' ? 'destructive' : 'secondary'}>
                            {pattern.impact} Impact
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">{pattern.confidence}% confidence</p>
                        </div>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm font-medium text-blue-800">{pattern.recommendation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Efficiency Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-green-600" />
                  Efficiency Analysis
                </CardTitle>
                <CardDescription>
                  Time, accuracy, and consistency metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Time Analysis</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Avg Time/Question</span>
                        <span className="font-bold">{analyticsData?.efficiencyMetrics.timeAnalysis.averageTimePerQuestion}s</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Fastest Category</span>
                        <span className="font-bold text-green-600">{analyticsData?.efficiencyMetrics.timeAnalysis.fastestCategory}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Time Improvement</span>
                        <span className="font-bold text-blue-600">+{analyticsData?.efficiencyMetrics.timeAnalysis.timeImprovement}%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Accuracy Analysis</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Overall Accuracy</span>
                        <span className="font-bold">{analyticsData?.efficiencyMetrics.accuracyAnalysis.overallAccuracy}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Most Accurate</span>
                        <span className="font-bold text-green-600">{analyticsData?.efficiencyMetrics.accuracyAnalysis.mostAccurateCategory}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Trend</span>
                        <span className="font-bold text-blue-600 capitalize">{analyticsData?.efficiencyMetrics.accuracyAnalysis.accuracyTrend}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Consistency Analysis</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Consistency Score</span>
                        <span className="font-bold">{analyticsData?.efficiencyMetrics.consistencyAnalysis.consistencyScore}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Most Consistent</span>
                        <span className="font-bold text-green-600">{analyticsData?.efficiencyMetrics.consistencyAnalysis.mostConsistentTool}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Trend</span>
                        <span className="font-bold text-blue-600 capitalize">{analyticsData?.efficiencyMetrics.consistencyAnalysis.consistencyTrend}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Correlations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-600" />
                  Key Correlations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData?.correlations.map((correlation: any, index: number) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{correlation.factor1} ↔ {correlation.factor2}</span>
                        <Badge variant={
                          correlation.strength === 'Strong' ? 'destructive' :
                          correlation.strength === 'Moderate' ? 'secondary' :
                          'outline'
                        }>
                          {correlation.correlation.toFixed(2)}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{correlation.insight}</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${correlation.correlation * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600" />
                  Smart Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData?.recommendations.map((rec: any, index: number) => (
                    <div key={index} className="space-y-3">
                      <h4 className="font-medium text-sm">{rec.category}</h4>
                      <div className="space-y-2">
                        {rec.items.map((item: string, itemIndex: number) => (
                          <div key={itemIndex} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-sm">{item}</p>
                          </div>
                        ))}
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
                    <Search className="w-4 h-4 mr-2" />
                    Analyze Weak Areas
                  </Button>
                  <Button variant="outline" className="w-full">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Progress Report
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Export Analytics
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Target className="w-4 h-4 mr-2" />
                    Set Improvement Goals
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

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Gauge, 
  TrendingUp, 
  TestTube, 
  BarChart3, 
  Zap, 
  Settings,
  Eye,
  Clock,
  Star,
  Target,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface PerformanceOptimizationPageProps {
  onBack: () => void
}

export default function PerformanceOptimizationPage({ onBack }: PerformanceOptimizationPageProps) {
  const [optimizationData, setOptimizationData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generateOptimizationData()
  }, [])

  const generateOptimizationData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate A/B test results
    const abTests = [
      {
        test: 'Dashboard Layout A vs B',
        status: 'active',
        variantA: { conversion: 12.5, engagement: 78, satisfaction: 4.2 },
        variantB: { conversion: 15.2, engagement: 82, satisfaction: 4.5 },
        winner: 'B',
        confidence: 95,
        duration: '14 days'
      },
      {
        test: 'Navigation Menu Design',
        status: 'completed',
        variantA: { conversion: 8.3, engagement: 65, satisfaction: 3.8 },
        variantB: { conversion: 11.7, engagement: 72, satisfaction: 4.1 },
        winner: 'B',
        confidence: 98,
        duration: '21 days'
      },
      {
        test: 'Call-to-Action Buttons',
        status: 'active',
        variantA: { conversion: 18.2, engagement: 85, satisfaction: 4.3 },
        variantB: { conversion: 16.8, engagement: 81, satisfaction: 4.0 },
        winner: 'A',
        confidence: 87,
        duration: '10 days'
      }
    ]
    
    // Generate efficiency metrics
    const efficiencyMetrics = [
      {
        metric: 'Page Load Time',
        current: '2.3s',
        target: '2.0s',
        improvement: '+15%',
        status: 'improving',
        trend: 'down'
      },
      {
        metric: 'User Engagement',
        current: '78%',
        target: '85%',
        improvement: '+9%',
        status: 'improving',
        trend: 'up'
      },
      {
        metric: 'Conversion Rate',
        current: '12.5%',
        target: '15%',
        improvement: '+20%',
        status: 'needs-work',
        trend: 'up'
      },
      {
        metric: 'Session Duration',
        current: '8.5 min',
        target: '10 min',
        improvement: '+18%',
        status: 'improving',
        trend: 'up'
      }
    ]
    
    // Generate optimization strategies
    const optimizationStrategies = [
      {
        strategy: 'Performance Monitoring',
        description: 'Real-time monitoring of key performance indicators',
        impact: 'High',
        effort: 'Low',
        status: 'implemented',
        improvement: '+25%'
      },
      {
        strategy: 'Code Optimization',
        description: 'Optimize JavaScript and CSS for faster loading',
        impact: 'High',
        effort: 'Medium',
        status: 'in-progress',
        improvement: '+30%'
      },
      {
        strategy: 'Image Optimization',
        description: 'Compress and optimize images for web',
        impact: 'Medium',
        effort: 'Low',
        status: 'implemented',
        improvement: '+15%'
      },
      {
        strategy: 'Caching Strategy',
        description: 'Implement effective caching mechanisms',
        impact: 'High',
        effort: 'Medium',
        status: 'planned',
        improvement: '+40%'
      }
    ]
    
    // Generate performance insights
    const performanceInsights = [
      {
        insight: 'Peak Performance Time',
        value: '2:00 PM - 4:00 PM',
        description: 'Optimal time for high-performance activities',
        trend: 'stable'
      },
      {
        insight: 'Slowest Loading Page',
        value: 'Analytics Dashboard',
        description: 'Takes 3.2s to load, needs optimization',
        trend: 'down'
      },
      {
        insight: 'Most Efficient Feature',
        value: 'Quick Actions',
        description: 'Loads in 0.8s, excellent performance',
        trend: 'up'
      },
      {
        insight: 'Performance Score',
        value: '85/100',
        description: 'Good overall performance rating',
        trend: 'up'
      }
    ]
    
    // Generate optimization recommendations
    const optimizationRecommendations = [
      {
        type: 'immediate',
        title: 'Optimize Analytics Dashboard',
        description: 'Reduce load time from 3.2s to under 2s',
        impact: 'High',
        effort: 'Medium',
        estimatedImprovement: '+35%'
      },
      {
        type: 'short-term',
        title: 'Implement Lazy Loading',
        description: 'Load content as needed to improve initial load time',
        impact: 'Medium',
        effort: 'Low',
        estimatedImprovement: '+20%'
      },
      {
        type: 'long-term',
        title: 'Upgrade Infrastructure',
        description: 'Move to faster hosting and CDN',
        impact: 'High',
        effort: 'High',
        estimatedImprovement: '+50%'
      }
    ]
    
    const optimizationStats = {
      totalTests: abTests.length,
      activeTests: abTests.filter(t => t.status === 'active').length,
      averageImprovement: 18,
      performanceScore: 85,
      optimizationLevel: 72
    }
    
    const data = {
      abTests,
      efficiencyMetrics,
      optimizationStrategies,
      performanceInsights,
      optimizationRecommendations,
      optimizationStats,
      currentScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setOptimizationData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading performance optimization...</p>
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
                  <Gauge className="w-6 h-6 text-sky-600" />
                  Performance Optimization
                </h1>
                <p className="text-muted-foreground">Continuous optimization of your learning and business performance</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {optimizationData?.optimizationStats.totalTests} Tests
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{optimizationData?.optimizationStats.performanceScore}/100</p>
                <p className="text-xs text-muted-foreground">Performance</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            <Card className="bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200 dark:from-sky-950 dark:to-blue-950 dark:border-sky-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                  Performance Overview
                </CardTitle>
                <CardDescription>
                  Your performance optimization progress and key metrics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Performance Score</p>
                    <p className="text-3xl font-bold text-sky-600 dark:text-sky-400">{optimizationData?.optimizationStats.performanceScore}/100</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Active Tests</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{optimizationData?.optimizationStats.activeTests}</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Improvement</p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">+{optimizationData?.optimizationStats.averageImprovement}%</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Optimization</p>
                    <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{optimizationData?.optimizationStats.optimizationLevel}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TestTube className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  A/B Test Results
                </CardTitle>
                <CardDescription>
                  Active and completed A/B tests with performance comparisons
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {optimizationData?.abTests.map((test: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{test.test}</h4>
                        <div className="flex items-center gap-2">
                          <Badge variant={test.status === 'active' ? 'default' : 'secondary'}>
                            {test.status}
                          </Badge>
                          {test.winner && (
                            <Badge variant="outline">Winner: {test.winner}</Badge>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                          <h5 className="font-medium mb-2">Variant A</h5>
                          <div className="space-y-1 text-sm">
                            <div>Conversion: {test.variantA.conversion}%</div>
                            <div>Engagement: {test.variantA.engagement}%</div>
                            <div>Satisfaction: {test.variantA.satisfaction}/5</div>
                          </div>
                        </div>
                        <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                          <h5 className="font-medium mb-2">Variant B</h5>
                          <div className="space-y-1 text-sm">
                            <div>Conversion: {test.variantB.conversion}%</div>
                            <div>Engagement: {test.variantB.engagement}%</div>
                            <div>Satisfaction: {test.variantB.satisfaction}/5</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3 text-sm">
                        <span>Confidence: {test.confidence}%</span>
                        <span>Duration: {test.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Efficiency Metrics
                </CardTitle>
                <CardDescription>
                  Key performance indicators and improvement targets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {optimizationData?.efficiencyMetrics.map((metric: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{metric.metric}</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold">{metric.current}</span>
                          <Badge variant={metric.status === 'improving' ? 'default' : 'destructive'}>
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
                            metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {metric.improvement}
                          </span>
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
                  <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  Optimization Strategies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {optimizationData?.optimizationStrategies.map((strategy: any, index: number) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{strategy.strategy}</h4>
                        <Badge variant={strategy.status === 'implemented' ? 'default' : strategy.status === 'in-progress' ? 'secondary' : 'outline'}>
                          {strategy.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{strategy.description}</p>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center justify-between">
                          <span>Impact:</span>
                          <Badge variant={strategy.impact === 'High' ? 'destructive' : 'secondary'}>
                            {strategy.impact}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Improvement:</span>
                          <span className="font-medium text-green-600">{strategy.improvement}</span>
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
                  <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Performance Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {optimizationData?.performanceInsights.map((insight: any, index: number) => (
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
                    <TestTube className="w-4 h-4 mr-2" />
                    Start A/B Test
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Gauge className="w-4 h-4 mr-2" />
                    Performance Monitor
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Optimize Settings
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {optimizationData?.optimizationRecommendations.map((rec: any, index: number) => (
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

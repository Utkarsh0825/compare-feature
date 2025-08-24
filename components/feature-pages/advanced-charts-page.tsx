"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Eye, 
  Download, 
  Filter,
  RefreshCw,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  Layers,
  Target
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface AdvancedChartsPageProps {
  onBack: () => void
}

export default function AdvancedChartsPage({ onBack }: AdvancedChartsPageProps) {
  const [chartsData, setChartsData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedChart, setSelectedChart] = useState<string>('overview')

  useEffect(() => {
    generateChartsData()
  }, [])

  const generateChartsData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate performance metrics
    const toolPerformance = diagnostics.map(d => ({
      toolName: d.toolName,
      currentScore: d.latestScore || 0,
      averageScore: d.attempts && d.attempts.length > 0 ? 
        d.attempts.reduce((sum, attempt) => sum + (attempt.score || 0), 0) / d.attempts.length : 0,
      improvement: d.attempts && d.attempts.length > 1 ? 
        (d.attempts[d.attempts.length - 1].score || 0) - (d.attempts[0].score || 0) : 0,
      attempts: d.attemptCount || 0,
      timeSpent: d.attempts ? d.attempts.reduce((sum, attempt) => sum + (attempt.timeSpent || 0), 0) : 0,
      completed: d.completed
    }))
    
    // Generate heat map data from actual diagnostic scores
    const heatMapData = diagnostics.map(diagnostic => {
      const category = diagnostic.toolName.includes('Data') ? 'Data Management' :
                      diagnostic.toolName.includes('Marketing') ? 'Marketing' :
                      diagnostic.toolName.includes('Cash') || diagnostic.toolName.includes('Financial') ? 'Financial' :
                      diagnostic.toolName.includes('Phase') ? 'Strategy' : 'Operations'
      
      const subcategory = diagnostic.toolName.includes('Data') ? 'Data Hygiene' :
                         diagnostic.toolName.includes('Marketing') ? 'Customer Acquisition' :
                         diagnostic.toolName.includes('Cash') ? 'Cash Flow' :
                         diagnostic.toolName.includes('Phase') ? 'Planning' : 'Efficiency'
      
      const trend = diagnostic.attempts && diagnostic.attempts.length > 1 ? 
        (diagnostic.attempts[diagnostic.attempts.length - 1].score > diagnostic.attempts[0].score ? 'up' : 'down') : 'stable'
      
      return {
        category,
        subcategory,
        score: diagnostic.latestScore || 0,
        trend
      }
    })
    
    // Generate radar chart data from actual diagnostic scores
    const radarCategories = ['Data Management', 'Financial Health', 'Marketing', 'Operations', 'Strategy']
    const userRadarData = radarCategories.map(category => {
      const relevantDiagnostics = diagnostics.filter(d => {
        if (category === 'Data Management') return d.toolName.includes('Data')
        if (category === 'Financial Health') return d.toolName.includes('Cash') || d.toolName.includes('Financial')
        if (category === 'Marketing') return d.toolName.includes('Marketing')
        if (category === 'Operations') return d.toolName.includes('Phase') || d.toolName.includes('Operational')
        if (category === 'Strategy') return d.toolName.includes('Phase') || d.toolName.includes('Strategic')
        return false
      })
      
      return relevantDiagnostics.length > 0 ? 
        relevantDiagnostics.reduce((sum, d) => sum + (d.latestScore || 0), 0) / relevantDiagnostics.length : 0
    })
    
    const radarChartData = {
      labels: radarCategories,
      datasets: [
        {
          label: 'Your Performance',
          data: userRadarData,
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)'
        },
        {
          label: 'Industry Average',
          data: [65, 62, 58, 63, 61], // Industry benchmarks
          borderColor: 'rgb(156, 163, 175)',
          backgroundColor: 'rgba(156, 163, 175, 0.1)'
        }
      ]
    }
    
    // Generate time series data from actual diagnostic attempts
    const timeSeriesData = diagnostics
      .flatMap(diagnostic => 
        (diagnostic.attempts || []).map(attempt => ({
          date: new Date(attempt.timestamp || Date.now()).toLocaleDateString(),
          score: attempt.score || 0,
          tool: diagnostic.toolName,
          timeSpent: attempt.timeSpent || 0,
          attemptNumber: attempt.attemptNumber || 1
        }))
      )
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-10) // Show last 10 attempts
    
    // Generate drill-down data
    const drillDownData = {
      overview: {
        totalScore: toolPerformance.reduce((sum, tool) => sum + tool.currentScore, 0) / toolPerformance.length,
        totalAttempts: toolPerformance.reduce((sum, tool) => sum + tool.attempts, 0),
        totalTimeSpent: toolPerformance.reduce((sum, tool) => sum + tool.timeSpent, 0),
        completedTools: toolPerformance.filter(tool => tool.completed).length
      },
      toolBreakdown: toolPerformance.map(tool => ({
        ...tool,
        efficiency: tool.timeSpent > 0 ? (tool.currentScore / tool.timeSpent) * 100 : 0,
        consistency: tool.attempts > 1 ? Math.abs(tool.improvement) / tool.attempts : 0
      })),
      categoryAnalysis: radarCategories.map(category => {
        const relevantDiagnostics = diagnostics.filter(d => {
          if (category === 'Data Management') return d.toolName.includes('Data')
          if (category === 'Financial Health') return d.toolName.includes('Cash') || d.toolName.includes('Financial')
          if (category === 'Marketing') return d.toolName.includes('Marketing')
          if (category === 'Operations') return d.toolName.includes('Phase') || d.toolName.includes('Operational')
          if (category === 'Strategy') return d.toolName.includes('Phase') || d.toolName.includes('Strategic')
          return false
        })
        
        const score = relevantDiagnostics.length > 0 ? 
          relevantDiagnostics.reduce((sum, d) => sum + (d.latestScore || 0), 0) / relevantDiagnostics.length : 0
        
        return {
          category,
          score: Math.round(score),
          weight: relevantDiagnostics.length * 10,
          priority: score >= 80 ? 'High' : score >= 60 ? 'Medium' : 'Low'
        }
      })
    }
    
    // Generate insights based on actual performance
    const insights = []
    
    // Find strongest area
    const strongestCategory = radarCategories.reduce((best, category) => {
      const relevantDiagnostics = diagnostics.filter(d => {
        if (category === 'Data Management') return d.toolName.includes('Data')
        if (category === 'Financial Health') return d.toolName.includes('Cash') || d.toolName.includes('Financial')
        if (category === 'Marketing') return d.toolName.includes('Marketing')
        if (category === 'Operations') return d.toolName.includes('Phase') || d.toolName.includes('Operational')
        if (category === 'Strategy') return d.toolName.includes('Phase') || d.toolName.includes('Strategic')
        return false
      })
      
      const score = relevantDiagnostics.length > 0 ? 
        relevantDiagnostics.reduce((sum, d) => sum + (d.latestScore || 0), 0) / relevantDiagnostics.length : 0
      
      return score > best.score ? { category, score } : best
    }, { category: '', score: 0 })
    
    if (strongestCategory.score >= 80) {
      insights.push({
        type: 'strength',
        title: `Strong ${strongestCategory.category}`,
        description: `Your ${strongestCategory.category.toLowerCase()} practices are above industry standards`,
        impact: 'High',
        recommendation: 'Leverage this strength to improve other areas'
      })
    }
    
    // Find weakest area
    const weakestCategory = radarCategories.reduce((worst, category) => {
      const relevantDiagnostics = diagnostics.filter(d => {
        if (category === 'Data Management') return d.toolName.includes('Data')
        if (category === 'Financial Health') return d.toolName.includes('Cash') || d.toolName.includes('Financial')
        if (category === 'Marketing') return d.toolName.includes('Marketing')
        if (category === 'Operations') return d.toolName.includes('Phase') || d.toolName.includes('Operational')
        if (category === 'Strategy') return d.toolName.includes('Phase') || d.toolName.includes('Strategic')
        return false
      })
      
      const score = relevantDiagnostics.length > 0 ? 
        relevantDiagnostics.reduce((sum, d) => sum + (d.latestScore || 0), 0) / relevantDiagnostics.length : 0
      
      return score < worst.score || worst.score === 0 ? { category, score } : worst
    }, { category: '', score: 0 })
    
    if (weakestCategory.score < 60) {
      insights.push({
        type: 'risk',
        title: `${weakestCategory.category} Needs Attention`,
        description: `${weakestCategory.category} scores indicate areas for improvement`,
        impact: 'High',
        recommendation: `Focus on improving ${weakestCategory.category.toLowerCase()} practices`
      })
    }
    
    // Add improvement insight if there are multiple attempts
    const toolsWithImprovement = diagnostics.filter(d => 
      d.attempts && d.attempts.length > 1 && 
      d.attempts[d.attempts.length - 1].score > d.attempts[0].score
    )
    
    if (toolsWithImprovement.length > 0) {
      insights.push({
        type: 'opportunity',
        title: 'Consistent Improvement',
        description: `You're showing improvement in ${toolsWithImprovement.length} diagnostic areas`,
        impact: 'Medium',
        recommendation: 'Continue this positive trend across all areas'
      })
    }
    
    // If no insights generated, add a general one
    if (insights.length === 0) {
      insights.push({
        type: 'opportunity',
        title: 'Getting Started',
        description: 'Complete more diagnostics to get personalized insights',
        impact: 'Medium',
        recommendation: 'Take diagnostic assessments to unlock detailed analytics'
      })
    }
    
    const data = {
      toolPerformance,
      heatMapData,
      radarChartData,
      timeSeriesData,
      drillDownData,
      insights,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length,
      averageScore: toolPerformance.reduce((sum, tool) => sum + tool.currentScore, 0) / toolPerformance.length
    }
    
    setChartsData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Generating advanced visualizations...</p>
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
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                  Advanced Charts
                </h1>
                <p className="text-muted-foreground">Interactive visualizations that reveal hidden patterns</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {chartsData?.completedTools}/{chartsData?.totalTools} Tools
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{chartsData?.averageScore.toFixed(0)}%</p>
                <p className="text-xs text-muted-foreground">Average Score</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Chart Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-600" />
                  Chart Types
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    { id: 'overview', name: 'Overview Dashboard', icon: '📊' },
                    { id: 'heatmap', name: 'Performance Heat Map', icon: '🔥' },
                    { id: 'radar', name: 'Radar Analysis', icon: '🎯' },
                    { id: 'timeline', name: 'Progress Timeline', icon: '📈' },
                    { id: 'drilldown', name: 'Drill-Down Analysis', icon: '🔍' }
                  ].map((chart) => (
                    <Button
                      key={chart.id}
                      variant={selectedChart === chart.id ? "default" : "outline"}
                      className="w-full justify-start"
                      onClick={() => setSelectedChart(chart.id)}
                    >
                      <span className="mr-2">{chart.icon}</span>
                      {chart.name}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Chart Area */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Overview Dashboard */}
            {selectedChart === 'overview' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                      Performance Overview
                    </CardTitle>
                    <CardDescription>
                      High-level view of your business performance across all tools
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-2">Average Score</p>
                        <p className="text-3xl font-bold text-blue-600">{chartsData?.averageScore.toFixed(0)}%</p>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-2">Completed Tools</p>
                        <p className="text-3xl font-bold text-green-600">{chartsData?.completedTools}</p>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-2">Total Attempts</p>
                        <p className="text-3xl font-bold text-purple-600">{chartsData?.drillDownData.overview.totalAttempts}</p>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-2">Time Spent</p>
                        <p className="text-3xl font-bold text-orange-600">{Math.round(chartsData?.drillDownData.overview.totalTimeSpent / 60)}m</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {chartsData?.toolPerformance.map((tool: any, index: number) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium">{tool.toolName}</h4>
                            <div className="flex items-center gap-2">
                              <Badge variant={tool.completed ? "default" : "secondary"}>
                                {tool.completed ? "Completed" : "In Progress"}
                              </Badge>
                              <span className="text-lg font-bold">{tool.currentScore}%</span>
                            </div>
                          </div>
                          <Progress value={tool.currentScore} className="h-2" />
                          <div className="flex items-center justify-between text-sm text-muted-foreground mt-2">
                            <span>{tool.attempts} attempts</span>
                            <span>{Math.round(tool.timeSpent / 60)} minutes</span>
                            {tool.improvement > 0 && (
                              <span className="text-green-600">+{tool.improvement}% improvement</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Heat Map */}
            {selectedChart === 'heatmap' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-red-600" />
                    Performance Heat Map
                  </CardTitle>
                  <CardDescription>
                    Visual representation of strengths and areas for improvement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {chartsData?.heatMapData.map((item: any, index: number) => (
                      <div 
                        key={index} 
                        className={`p-4 rounded-lg border ${
                          item.score >= 80 ? 'bg-green-50 border-green-200' :
                          item.score >= 60 ? 'bg-yellow-50 border-yellow-200' :
                          'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm">{item.subcategory}</h4>
                          <div className="flex items-center gap-1">
                            <span className={`text-lg ${
                              item.trend === 'up' ? 'text-green-600' :
                              item.trend === 'down' ? 'text-red-600' :
                              'text-gray-600'
                            }`}>
                              {item.trend === 'up' ? '↗' : item.trend === 'down' ? '↘' : '→'}
                            </span>
                            <span className="font-bold">{item.score}%</span>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">{item.category}</p>
                        <div className="mt-2">
                          <div 
                            className="h-2 rounded-full bg-gray-200"
                            style={{
                              background: `linear-gradient(to right, ${
                                item.score >= 80 ? '#10b981' :
                                item.score >= 60 ? '#f59e0b' :
                                '#ef4444'
                              } ${item.score}%, #e5e7eb ${item.score}%)`
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Radar Chart */}
            {selectedChart === 'radar' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-purple-600" />
                    Radar Analysis
                  </CardTitle>
                  <CardDescription>
                    Multi-dimensional comparison of your performance vs industry standards
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold">Your Performance vs Industry</h4>
                      {chartsData?.radarChartData.labels.map((label: string, index: number) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm font-medium">{label}</span>
                          <div className="flex items-center gap-4">
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">You</p>
                              <p className="font-bold text-blue-600">{chartsData.radarChartData.datasets[0].data[index]}%</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">Industry</p>
                              <p className="font-bold text-gray-600">{chartsData.radarChartData.datasets[1].data[index]}%</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">Gap</p>
                              <p className={`font-bold ${
                                chartsData.radarChartData.datasets[0].data[index] > chartsData.radarChartData.datasets[1].data[index] 
                                  ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {chartsData.radarChartData.datasets[0].data[index] - chartsData.radarChartData.datasets[1].data[index]}%
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold">Performance Insights</h4>
                      {chartsData?.insights.map((insight: any, index: number) => (
                        <div key={index} className={`p-3 rounded-lg border ${
                          insight.type === 'strength' ? 'bg-green-50 border-green-200' :
                          insight.type === 'opportunity' ? 'bg-blue-50 border-blue-200' :
                          'bg-red-50 border-red-200'
                        }`}>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant={
                              insight.type === 'strength' ? 'default' :
                              insight.type === 'opportunity' ? 'secondary' :
                              'destructive'
                            }>
                              {insight.type}
                            </Badge>
                            <span className="font-medium">{insight.title}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
                          <p className="text-xs font-medium">{insight.recommendation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Timeline */}
            {selectedChart === 'timeline' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Progress Timeline
                  </CardTitle>
                  <CardDescription>
                    Track your learning journey over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {chartsData?.timeSeriesData.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <TrendingUp className="w-16 h-16 mx-auto mb-6 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">No Timeline Data Available</h3>
                      <p className="mb-4">Complete diagnostic assessments to see your progress timeline.</p>
                      <Button onClick={() => window.location.href = '/tools'} variant="default">
                        Take Diagnostics
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {chartsData?.timeSeriesData.map((entry: any, index: number) => (
                        <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-600">{entry.score}%</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium">{entry.tool}</span>
                              <span className="text-sm text-muted-foreground">{entry.date}</span>
                            </div>
                            <Progress value={entry.score} className="h-2" />
                            <div className="flex items-center justify-between text-sm text-muted-foreground mt-1">
                              <span>Time spent: {Math.round(entry.timeSpent / 60)} minutes</span>
                              {entry.attemptNumber > 1 && (
                                <span>Attempt #{entry.attemptNumber}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Drill Down */}
            {selectedChart === 'drilldown' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5 text-indigo-600" />
                    Drill-Down Analysis
                  </CardTitle>
                  <CardDescription>
                    Detailed breakdown of performance metrics and efficiency
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-4">Tool Efficiency Analysis</h4>
                        <div className="space-y-3">
                          {chartsData?.drillDownData.toolBreakdown.map((tool: any, index: number) => (
                            <div key={index} className="p-3 border rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium">{tool.toolName}</span>
                                <span className="text-sm font-bold">{tool.efficiency.toFixed(1)}%</span>
                              </div>
                              <div className="space-y-1 text-xs text-muted-foreground">
                                <div className="flex justify-between">
                                  <span>Score per minute:</span>
                                  <span>{(tool.currentScore / (tool.timeSpent / 60)).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Consistency:</span>
                                  <span>{tool.consistency.toFixed(1)}%</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-4">Category Performance</h4>
                        <div className="space-y-3">
                          {chartsData?.drillDownData.categoryAnalysis.map((category: any, index: number) => (
                            <div key={index} className="p-3 border rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium">{category.category}</span>
                                <Badge variant={category.priority === 'High' ? 'destructive' : 'secondary'}>
                                  {category.priority}
                                </Badge>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span>Score:</span>
                                  <span className="font-bold">{category.score}%</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span>Weight:</span>
                                  <span>{category.weight}%</span>
                                </div>
                                <Progress value={category.score} className="h-2" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Zap, 
  DollarSign, 
  Target, 
  TrendingUp, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PieChart,
  Calendar,
  Users,
  Building,
  Lightbulb
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface BusinessInsightsPageProps {
  onBack: () => void
}

export default function BusinessInsightsPage({ onBack }: BusinessInsightsPageProps) {
  const [insights, setInsights] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generateBusinessInsights()
  }, [])

  const generateBusinessInsights = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate current performance
    const currentScores = diagnostics.map(d => d.latestScore).filter(score => score > 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate business insights with dummy data enhancement
    const businessInsights = [
      {
        id: 'revenue-optimization',
        title: 'Revenue Optimization',
        category: 'Revenue',
        priority: 'High',
        roi: 350,
        estimatedSavings: 25000,
        timeframe: '3 months',
        description: 'Optimize your marketing and sales processes to increase revenue',
        actionItems: [
          'Implement customer segmentation strategy',
          'Optimize conversion funnel',
          'Launch targeted email campaigns',
          'Improve customer retention programs'
        ],
        impact: 'High',
        effort: 'Medium',
        icon: '💰'
      },
      {
        id: 'operational-efficiency',
        title: 'Operational Efficiency',
        category: 'Operations',
        priority: 'Medium',
        roi: 280,
        estimatedSavings: 18000,
        timeframe: '2 months',
        description: 'Streamline operations to reduce costs and improve productivity',
        actionItems: [
          'Automate repetitive tasks',
          'Optimize inventory management',
          'Improve team communication',
          'Implement process documentation'
        ],
        impact: 'Medium',
        effort: 'Low',
        icon: '⚡'
      },
      {
        id: 'risk-management',
        title: 'Risk Management',
        category: 'Risk',
        priority: 'High',
        roi: 420,
        estimatedSavings: 35000,
        timeframe: '1 month',
        description: 'Identify and mitigate potential business risks',
        actionItems: [
          'Conduct risk assessment audit',
          'Implement backup systems',
          'Review insurance coverage',
          'Create crisis management plan'
        ],
        impact: 'High',
        effort: 'High',
        icon: '🛡️'
      },
      {
        id: 'market-expansion',
        title: 'Market Expansion',
        category: 'Growth',
        priority: 'Medium',
        roi: 320,
        estimatedSavings: 22000,
        timeframe: '6 months',
        description: 'Explore new markets and customer segments',
        actionItems: [
          'Research new market opportunities',
          'Develop new product offerings',
          'Build strategic partnerships',
          'Create market entry strategy'
        ],
        impact: 'High',
        effort: 'High',
        icon: '🌍'
      },
      {
        id: 'technology-upgrade',
        title: 'Technology Upgrade',
        category: 'Technology',
        priority: 'Low',
        roi: 180,
        estimatedSavings: 12000,
        timeframe: '4 months',
        description: 'Upgrade technology infrastructure for better performance',
        actionItems: [
          'Assess current technology stack',
          'Plan system upgrades',
          'Train team on new tools',
          'Implement security improvements'
        ],
        impact: 'Medium',
        effort: 'Medium',
        icon: '💻'
      }
    ]
    
    // Generate priority matrix
    const priorityMatrix = {
      quickWins: businessInsights.filter(insight => insight.impact === 'High' && insight.effort === 'Low'),
      strategicMoves: businessInsights.filter(insight => insight.impact === 'High' && insight.effort === 'High'),
      lowHangingFruit: businessInsights.filter(insight => insight.impact === 'Low' && insight.effort === 'Low'),
      timeSinks: businessInsights.filter(insight => insight.impact === 'Low' && insight.effort === 'High')
    }
    
    // Calculate total potential impact
    const totalPotentialSavings = businessInsights.reduce((sum, insight) => sum + insight.estimatedSavings, 0)
    const totalROI = businessInsights.reduce((sum, insight) => sum + insight.roi, 0)
    
    // Generate implementation timeline
    const implementationTimeline = [
      {
        phase: 'Phase 1',
        duration: 'Month 1-2',
        focus: 'Quick Wins & Risk Management',
        insights: businessInsights.filter(insight => insight.priority === 'High' && insight.timeframe === '1 month'),
        budget: 15000,
        expectedROI: 770
      },
      {
        phase: 'Phase 2',
        duration: 'Month 3-4',
        focus: 'Operational Efficiency & Technology',
        insights: businessInsights.filter(insight => insight.priority === 'Medium' && insight.timeframe === '2 months'),
        budget: 20000,
        expectedROI: 460
      },
      {
        phase: 'Phase 3',
        duration: 'Month 5-6',
        focus: 'Market Expansion & Long-term Growth',
        insights: businessInsights.filter(insight => insight.timeframe === '6 months'),
        budget: 25000,
        expectedROI: 320
      }
    ]
    
    const data = {
      businessInsights,
      priorityMatrix,
      totalPotentialSavings,
      totalROI,
      implementationTimeline,
      currentScore: averageScore,
      improvementPotential: 100 - averageScore,
      recommendedActions: businessInsights.filter(insight => insight.priority === 'High').length
    }
    
    setInsights(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Analyzing your business data...</p>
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
                  <Zap className="w-6 h-6 text-yellow-600" />
                  Business Insights
                </h1>
                <p className="text-muted-foreground">Actionable insights that directly impact your bottom line</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                ${insights?.totalPotentialSavings.toLocaleString()} Potential
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{insights?.totalROI}% ROI</p>
                <p className="text-xs text-muted-foreground">Total Return</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Business Impact Overview */}
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  Business Impact Overview
                </CardTitle>
                <CardDescription>
                  Your potential business improvements and ROI
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Potential Savings</p>
                    <p className="text-3xl font-bold text-green-600">${insights?.totalPotentialSavings.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground mt-1">Over 6 months</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Total ROI</p>
                    <p className="text-3xl font-bold text-blue-600">{insights?.totalROI}%</p>
                    <p className="text-xs text-muted-foreground mt-1">Average return</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Recommended Actions</p>
                    <p className="text-3xl font-bold text-purple-600">{insights?.recommendedActions}</p>
                    <p className="text-xs text-muted-foreground mt-1">High priority items</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Priority Matrix */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  Priority Matrix
                </CardTitle>
                <CardDescription>
                  Prioritize your actions based on impact and effort
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-2">Quick Wins</h4>
                      <p className="text-sm text-green-700 mb-3">High Impact, Low Effort</p>
                      {insights?.priorityMatrix.quickWins.map((insight: any, index: number) => (
                        <div key={index} className="flex items-center gap-2 mb-2">
                          <span className="text-lg">{insight.icon}</span>
                          <span className="text-sm font-medium">{insight.title}</span>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2">Strategic Moves</h4>
                      <p className="text-sm text-blue-700 mb-3">High Impact, High Effort</p>
                      {insights?.priorityMatrix.strategicMoves.map((insight: any, index: number) => (
                        <div key={index} className="flex items-center gap-2 mb-2">
                          <span className="text-lg">{insight.icon}</span>
                          <span className="text-sm font-medium">{insight.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <h4 className="font-semibold text-yellow-800 mb-2">Low Hanging Fruit</h4>
                      <p className="text-sm text-yellow-700 mb-3">Low Impact, Low Effort</p>
                      {insights?.priorityMatrix.lowHangingFruit.map((insight: any, index: number) => (
                        <div key={index} className="flex items-center gap-2 mb-2">
                          <span className="text-lg">{insight.icon}</span>
                          <span className="text-sm font-medium">{insight.title}</span>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <h4 className="font-semibold text-red-800 mb-2">Time Sinks</h4>
                      <p className="text-sm text-red-700 mb-3">Low Impact, High Effort</p>
                      {insights?.priorityMatrix.timeSinks.map((insight: any, index: number) => (
                        <div key={index} className="flex items-center gap-2 mb-2">
                          <span className="text-lg">{insight.icon}</span>
                          <span className="text-sm font-medium">{insight.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Implementation Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-600" />
                  6-Month Implementation Timeline
                </CardTitle>
                <CardDescription>
                  Phased approach for maximum impact
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {insights?.implementationTimeline.map((phase: any, index: number) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">{phase.phase}</h4>
                          <p className="text-sm text-muted-foreground">{phase.duration}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">${phase.budget.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Budget</p>
                        </div>
                      </div>
                      <p className="text-sm mb-3">{phase.focus}</p>
                      <div className="space-y-2">
                        {phase.insights.map((insight: any, insightIndex: number) => (
                          <div key={insightIndex} className="flex items-center gap-2 text-sm">
                            <span className="text-lg">{insight.icon}</span>
                            <span>{insight.title}</span>
                            <Badge variant="outline" className="ml-auto">
                              {insight.roi}% ROI
                            </Badge>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 pt-3 border-t">
                        <div className="flex items-center justify-between text-sm">
                          <span>Expected ROI:</span>
                          <span className="font-bold text-green-600">{phase.expectedROI}%</span>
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
            
            {/* Top Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                  Top Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {insights?.businessInsights
                    .filter((insight: any) => insight.priority === 'High')
                    .slice(0, 3)
                    .map((insight: any, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">{insight.icon}</span>
                        <h4 className="font-medium">{insight.title}</h4>
                        <Badge variant="destructive" className="ml-auto">High</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span>ROI: {insight.roi}%</span>
                        <span className="font-medium">${insight.estimatedSavings.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Next Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {insights?.businessInsights
                    .filter((insight: any) => insight.priority === 'High')
                    .slice(0, 1)
                    .flatMap((insight: any) => insight.actionItems.slice(0, 4))
                    .map((action: string, index: number) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm">{action}</p>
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
                    <Target className="w-4 h-4 mr-2" />
                    Start Implementation
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Review
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Users className="w-4 h-4 mr-2" />
                    Share with Team
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Performance Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Performance Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Current Score</span>
                    <span className="font-bold">{insights?.currentScore}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Improvement Potential</span>
                    <span className="font-bold text-green-600">+{insights?.improvementPotential}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">High Priority Items</span>
                    <span className="font-bold">{insights?.recommendedActions}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Potential Savings</span>
                    <span className="font-bold text-green-600">${insights?.totalPotentialSavings.toLocaleString()}</span>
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

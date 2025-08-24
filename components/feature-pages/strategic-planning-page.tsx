"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Map, 
  Target, 
  TrendingUp, 
  Calendar, 
  Users, 
  Zap,
  Settings,
  BarChart3,
  CheckCircle,
  AlertTriangle,
  Clock,
  Star,
  DollarSign,
  Building,
  Globe
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface StrategicPlanningPageProps {
  onBack: () => void
}

export default function StrategicPlanningPage({ onBack }: StrategicPlanningPageProps) {
  const [planningData, setPlanningData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generatePlanningData()
  }, [])

  const generatePlanningData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate strategic roadmaps
    const strategicRoadmaps = [
      {
        period: '90 Days',
        title: 'Foundation Building',
        description: 'Establish core business processes and systems',
        progress: 75,
        milestones: [
          { name: 'Data Management Setup', completed: true, dueDate: '2024-01-15' },
          { name: 'Financial Systems', completed: true, dueDate: '2024-01-30' },
          { name: 'Marketing Framework', completed: false, dueDate: '2024-02-15' },
          { name: 'Operational Efficiency', completed: false, dueDate: '2024-03-01' }
        ],
        priority: 'High',
        estimatedROI: '$25,000'
      },
      {
        period: '6 Months',
        title: 'Growth Acceleration',
        description: 'Scale operations and expand market reach',
        progress: 45,
        milestones: [
          { name: 'Market Expansion', completed: false, dueDate: '2024-04-01' },
          { name: 'Team Building', completed: false, dueDate: '2024-05-01' },
          { name: 'Product Development', completed: false, dueDate: '2024-06-01' },
          { name: 'Customer Acquisition', completed: false, dueDate: '2024-07-01' }
        ],
        priority: 'Medium',
        estimatedROI: '$75,000'
      },
      {
        period: '12 Months',
        title: 'Market Leadership',
        description: 'Establish market position and competitive advantage',
        progress: 20,
        milestones: [
          { name: 'Market Dominance', completed: false, dueDate: '2024-10-01' },
          { name: 'Innovation Pipeline', completed: false, dueDate: '2024-11-01' },
          { name: 'Strategic Partnerships', completed: false, dueDate: '2024-12-01' },
          { name: 'International Expansion', completed: false, dueDate: '2025-01-01' }
        ],
        priority: 'Low',
        estimatedROI: '$150,000'
      }
    ]
    
    // Generate market insights
    const marketInsights = [
      {
        insight: 'Market Growth Rate',
        value: '12.5%',
        trend: 'up',
        description: 'Industry growing at healthy rate',
        impact: 'Positive'
      },
      {
        insight: 'Competition Level',
        value: 'Medium',
        trend: 'stable',
        description: 'Moderate competitive pressure',
        impact: 'Neutral'
      },
      {
        insight: 'Customer Demand',
        value: 'High',
        trend: 'up',
        description: 'Strong market demand for services',
        impact: 'Positive'
      },
      {
        insight: 'Technology Adoption',
        value: '65%',
        trend: 'up',
        description: 'Industry embracing digital transformation',
        impact: 'Positive'
      }
    ]
    
    // Generate resource planning
    const resourcePlanning = [
      {
        category: 'Human Resources',
        current: 5,
        planned: 12,
        budget: '$180,000',
        timeline: '6 months',
        priority: 'High'
      },
      {
        category: 'Technology',
        current: 3,
        planned: 8,
        budget: '$75,000',
        timeline: '3 months',
        priority: 'High'
      },
      {
        category: 'Marketing',
        current: 2,
        planned: 6,
        budget: '$45,000',
        timeline: '4 months',
        priority: 'Medium'
      },
      {
        category: 'Operations',
        current: 4,
        planned: 10,
        budget: '$120,000',
        timeline: '5 months',
        priority: 'Medium'
      }
    ]
    
    // Generate competitive analysis
    const competitiveAnalysis = [
      {
        competitor: 'Market Leader A',
        marketShare: '25%',
        strengths: ['Brand Recognition', 'Scale', 'Resources'],
        weaknesses: ['Innovation', 'Customer Service'],
        opportunities: 'Digital Transformation Gap',
        threats: 'Market Saturation'
      },
      {
        competitor: 'Emerging Competitor B',
        marketShare: '8%',
        strengths: ['Innovation', 'Agility', 'Customer Focus'],
        weaknesses: ['Scale', 'Resources', 'Brand'],
        opportunities: 'Market Disruption',
        threats: 'Limited Funding'
      },
      {
        competitor: 'Established Player C',
        marketShare: '15%',
        strengths: ['Experience', 'Relationships', 'Stability'],
        weaknesses: ['Technology', 'Adaptability'],
        opportunities: 'Legacy Modernization',
        threats: 'Digital Disruption'
      }
    ]
    
    // Generate strategic recommendations
    const strategicRecommendations = [
      {
        type: 'immediate',
        title: 'Accelerate Digital Transformation',
        description: 'Invest in technology to improve efficiency and customer experience',
        impact: 'High',
        effort: 'Medium',
        timeline: '3-6 months',
        estimatedCost: '$50,000'
      },
      {
        type: 'short-term',
        title: 'Expand Market Reach',
        description: 'Enter new geographic markets and customer segments',
        impact: 'High',
        effort: 'High',
        timeline: '6-12 months',
        estimatedCost: '$100,000'
      },
      {
        type: 'long-term',
        title: 'Build Innovation Pipeline',
        description: 'Develop new products and services for future growth',
        impact: 'Medium',
        effort: 'High',
        timeline: '12-24 months',
        estimatedCost: '$200,000'
      }
    ]
    
    const planningStats = {
      totalRoadmaps: strategicRoadmaps.length,
      averageProgress: 47,
      totalMilestones: 12,
      completedMilestones: 4,
      totalBudget: '$420,000',
      estimatedROI: '$250,000'
    }
    
    const data = {
      strategicRoadmaps,
      marketInsights,
      resourcePlanning,
      competitiveAnalysis,
      strategicRecommendations,
      planningStats,
      currentScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setPlanningData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading strategic planning...</p>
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
                  <Map className="w-6 h-6 text-amber-600" />
                  Strategic Planning
                </h1>
                <p className="text-muted-foreground">Long-term business planning with actionable roadmaps</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {planningData?.planningStats.totalRoadmaps} Roadmaps
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{planningData?.planningStats.averageProgress}%</p>
                <p className="text-xs text-muted-foreground">Progress</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 dark:from-amber-950 dark:to-orange-950 dark:border-amber-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  Strategic Overview
                </CardTitle>
                <CardDescription>
                  Your strategic planning progress and key metrics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Roadmaps</p>
                    <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">{planningData?.planningStats.totalRoadmaps}</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Progress</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{planningData?.planningStats.averageProgress}%</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Budget</p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">{planningData?.planningStats.totalBudget}</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">ROI</p>
                    <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{planningData?.planningStats.estimatedROI}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Strategic Roadmaps
                </CardTitle>
                <CardDescription>
                  Your business roadmaps with milestones and progress tracking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {planningData?.strategicRoadmaps.map((roadmap: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-medium">{roadmap.period} - {roadmap.title}</h4>
                          <p className="text-sm text-muted-foreground">{roadmap.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge variant={roadmap.priority === 'High' ? 'destructive' : roadmap.priority === 'Medium' ? 'default' : 'secondary'}>
                            {roadmap.priority}
                          </Badge>
                          <p className="text-sm font-medium mt-1">{roadmap.estimatedROI}</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Progress</span>
                          <span className="text-sm font-medium">{roadmap.progress}%</span>
                        </div>
                        <Progress value={roadmap.progress} className="h-2" />
                        <div className="space-y-2">
                          {roadmap.milestones.map((milestone: any, mIndex: number) => (
                            <div key={mIndex} className="flex items-center gap-2 text-sm">
                              <CheckCircle className={`w-4 h-4 ${milestone.completed ? 'text-green-500' : 'text-gray-400'}`} />
                              <span className={milestone.completed ? 'line-through text-muted-foreground' : ''}>
                                {milestone.name}
                              </span>
                              <span className="text-muted-foreground">- {milestone.dueDate}</span>
                            </div>
                          ))}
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
                  <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Market Insights
                </CardTitle>
                <CardDescription>
                  Key market trends and competitive landscape analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {planningData?.marketInsights.map((insight: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{insight.insight}</h4>
                        <Badge variant={insight.impact === 'Positive' ? 'default' : insight.impact === 'Neutral' ? 'secondary' : 'destructive'}>
                          {insight.impact}
                        </Badge>
                      </div>
                      <p className="text-2xl font-bold mb-2">{insight.value}</p>
                      <p className="text-sm text-muted-foreground">{insight.description}</p>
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
                  <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  Resource Planning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {planningData?.resourcePlanning.map((resource: any, index: number) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{resource.category}</h4>
                        <Badge variant={resource.priority === 'High' ? 'destructive' : 'secondary'}>
                          {resource.priority}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center justify-between">
                          <span>Current:</span>
                          <span>{resource.current}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Planned:</span>
                          <span>{resource.planned}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Budget:</span>
                          <span className="font-medium">{resource.budget}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Timeline:</span>
                          <span>{resource.timeline}</span>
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
                  <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Competitive Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {planningData?.competitiveAnalysis.map((competitor: any, index: number) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{competitor.competitor}</h4>
                        <Badge variant="outline">{competitor.marketShare}</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="font-medium text-green-600">Strengths:</span>
                          <div className="text-muted-foreground">{competitor.strengths.join(', ')}</div>
                        </div>
                        <div>
                          <span className="font-medium text-red-600">Weaknesses:</span>
                          <div className="text-muted-foreground">{competitor.weaknesses.join(', ')}</div>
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
                  <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <Map className="w-4 h-4 mr-2" />
                    Create Roadmap
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Target className="w-4 h-4 mr-2" />
                    Set Milestones
                  </Button>
                  <Button variant="outline" className="w-full">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Budget Planning
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Users className="w-4 h-4 mr-2" />
                    Resource Allocation
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {planningData?.strategicRecommendations.map((rec: any, index: number) => (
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
                          <span>Timeline:</span>
                          <span className="font-medium">{rec.timeline}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Cost:</span>
                          <span className="font-medium text-green-700 dark:text-green-300">{rec.estimatedCost}</span>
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

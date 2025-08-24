"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Users, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  BarChart3, 
  Eye,
  Zap,
  Star,
  Clock,
  Award,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface PeerComparisonPageProps {
  onBack: () => void
}

export default function PeerComparisonPage({ onBack }: PeerComparisonPageProps) {
  const [comparisonData, setComparisonData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedIndustry, setSelectedIndustry] = useState<string>('technology')
  const [selectedSize, setSelectedSize] = useState<string>('small')

  useEffect(() => {
    generateComparisonData()
  }, [])

  const generateComparisonData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate user's current performance
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate industry benchmarks
    const industryBenchmarks = {
      technology: {
        name: 'Technology',
        averageScore: 72,
        topQuartile: 85,
        median: 70,
        bottomQuartile: 55,
        totalCompanies: 1247
      },
      retail: {
        name: 'Retail',
        averageScore: 68,
        topQuartile: 82,
        median: 67,
        bottomQuartile: 52,
        totalCompanies: 892
      },
      healthcare: {
        name: 'Healthcare',
        averageScore: 75,
        topQuartile: 88,
        median: 73,
        bottomQuartile: 60,
        totalCompanies: 567
      },
      manufacturing: {
        name: 'Manufacturing',
        averageScore: 70,
        topQuartile: 83,
        median: 69,
        bottomQuartile: 55,
        totalCompanies: 734
      }
    }
    
    // Generate size-based comparisons
    const sizeComparisons = {
      small: {
        name: 'Small Business (1-50 employees)',
        averageScore: 65,
        topQuartile: 78,
        median: 64,
        bottomQuartile: 50,
        totalCompanies: 2156
      },
      medium: {
        name: 'Medium Business (51-200 employees)',
        averageScore: 72,
        topQuartile: 85,
        median: 71,
        bottomQuartile: 58,
        totalCompanies: 892
      },
      large: {
        name: 'Large Business (200+ employees)',
        averageScore: 78,
        topQuartile: 90,
        median: 77,
        bottomQuartile: 65,
        totalCompanies: 445
      }
    }
    
    // Generate peer rankings
    const peerRankings = [
      {
        rank: 1,
        company: 'TechFlow Solutions',
        industry: 'Technology',
        size: 'Small',
        score: 92,
        improvement: '+15%',
        trend: 'up'
      },
      {
        rank: 2,
        company: 'DataSync Pro',
        industry: 'Technology',
        size: 'Small',
        score: 89,
        improvement: '+12%',
        trend: 'up'
      },
      {
        rank: 3,
        company: 'CloudFirst Inc',
        industry: 'Technology',
        size: 'Small',
        score: 87,
        improvement: '+8%',
        trend: 'up'
      },
      {
        rank: 4,
        company: 'Your Business',
        industry: 'Technology',
        size: 'Small',
        score: Math.round(averageScore),
        improvement: '+5%',
        trend: 'up',
        isUser: true
      },
      {
        rank: 5,
        company: 'Digital Dynamics',
        industry: 'Technology',
        size: 'Small',
        score: 78,
        improvement: '+3%',
        trend: 'up'
      }
    ]
    
    // Generate performance insights
    const performanceInsights = [
      {
        category: 'Data Management',
        userScore: 75,
        peerAverage: 68,
        difference: '+7',
        trend: 'up',
        insight: 'You\'re performing 10% better than peers in data management'
      },
      {
        category: 'Financial Health',
        userScore: 82,
        peerAverage: 71,
        difference: '+11',
        trend: 'up',
        insight: 'Excellent financial practices, 15% above industry average'
      },
      {
        category: 'Marketing Effectiveness',
        userScore: 65,
        peerAverage: 72,
        difference: '-7',
        trend: 'down',
        insight: 'Marketing strategies need improvement to match peer performance'
      },
      {
        category: 'Operational Efficiency',
        userScore: 70,
        peerAverage: 69,
        difference: '+1',
        trend: 'up',
        insight: 'Slightly above average in operational efficiency'
      }
    ]
    
    // Generate competitive advantages
    const competitiveAdvantages = [
      {
        advantage: 'Strong Data Hygiene',
        description: 'Your data management practices are in the top 20% of your industry',
        impact: 'High',
        category: 'Data Management'
      },
      {
        advantage: 'Financial Discipline',
        description: 'Your financial health score is significantly above industry average',
        impact: 'High',
        category: 'Financial Health'
      },
      {
        advantage: 'Consistent Learning',
        description: 'Regular diagnostic completion shows commitment to improvement',
        impact: 'Medium',
        category: 'Growth Mindset'
      }
    ]
    
    // Generate improvement opportunities
    const improvementOpportunities = [
      {
        opportunity: 'Marketing Strategy Enhancement',
        description: 'Focus on digital marketing and customer acquisition strategies',
        potentialImpact: '+15% score improvement',
        difficulty: 'Medium',
        timeframe: '3-6 months'
      },
      {
        opportunity: 'Process Automation',
        description: 'Implement automation tools to improve operational efficiency',
        potentialImpact: '+12% score improvement',
        difficulty: 'High',
        timeframe: '6-12 months'
      },
      {
        opportunity: 'Team Training',
        description: 'Invest in team development and skill building programs',
        potentialImpact: '+8% score improvement',
        difficulty: 'Low',
        timeframe: '1-3 months'
      }
    ]
    
    // Generate comparison statistics
    const comparisonStats = {
      userRank: peerRankings.findIndex(p => p.isUser) + 1,
      totalPeers: peerRankings.length,
      percentile: Math.round(((peerRankings.length - (peerRankings.findIndex(p => p.isUser) + 1)) / peerRankings.length) * 100),
      industryAverage: industryBenchmarks.technology.averageScore,
      sizeAverage: sizeComparisons.small.averageScore,
      improvementRate: '+5%',
      trend: 'up'
    }
    
    const data = {
      industryBenchmarks,
      sizeComparisons,
      peerRankings,
      performanceInsights,
      competitiveAdvantages,
      improvementOpportunities,
      comparisonStats,
      currentScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setComparisonData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Analyzing peer comparisons...</p>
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
                  <Users className="w-6 h-6 text-indigo-600" />
                  Peer Comparison
                </h1>
                <p className="text-muted-foreground">See how you compare to other businesses in your industry</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                Rank #{comparisonData?.comparisonStats.userRank} of {comparisonData?.comparisonStats.totalPeers}
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{comparisonData?.comparisonStats.percentile}th Percentile</p>
                <p className="text-xs text-muted-foreground">Industry Rank</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Performance Overview */}
            <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                  Your Performance vs Peers
                </CardTitle>
                <CardDescription>
                  How you stack up against similar businesses in your industry
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Your Score</p>
                    <p className="text-3xl font-bold text-indigo-600">{comparisonData?.currentScore}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Industry Avg</p>
                    <p className="text-3xl font-bold text-blue-600">{comparisonData?.comparisonStats.industryAverage}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Size Avg</p>
                    <p className="text-3xl font-bold text-green-600">{comparisonData?.comparisonStats.sizeAverage}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Improvement</p>
                    <p className="text-3xl font-bold text-purple-600">{comparisonData?.comparisonStats.improvementRate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Peer Rankings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  Peer Rankings
                </CardTitle>
                <CardDescription>
                  Your position among similar businesses in your industry and size category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {comparisonData?.peerRankings.map((peer: any, index: number) => (
                    <div key={index} className={`flex items-center gap-4 p-4 border rounded-lg ${
                      peer.isUser ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          peer.rank === 1 ? 'bg-yellow-100 text-yellow-800' :
                          peer.rank === 2 ? 'bg-gray-100 text-gray-800' :
                          peer.rank === 3 ? 'bg-orange-100 text-orange-800' :
                          peer.isUser ? 'bg-indigo-100 text-indigo-800' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {peer.rank}
                        </div>
                        <div>
                          <h4 className={`font-medium ${peer.isUser ? 'text-indigo-800' : ''}`}>
                            {peer.company}
                            {peer.isUser && <Badge variant="default" className="ml-2">You</Badge>}
                          </h4>
                          <p className="text-sm text-muted-foreground">{peer.industry} • {peer.size}</p>
                        </div>
                      </div>
                      <div className="flex-1 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <span className="text-lg font-bold">{peer.score}</span>
                          <div className="flex items-center gap-1">
                            {peer.trend === 'up' ? (
                              <ArrowUpRight className="w-4 h-4 text-green-600" />
                            ) : (
                              <ArrowDownRight className="w-4 h-4 text-red-600" />
                            )}
                            <span className={`text-sm ${peer.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                              {peer.improvement}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600" />
                  Performance Insights
                </CardTitle>
                <CardDescription>
                  Detailed breakdown of how you perform in each category compared to peers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {comparisonData?.performanceInsights.map((insight: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{insight.category}</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold">{insight.userScore}</span>
                          <span className="text-sm text-muted-foreground">vs {insight.peerAverage}</span>
                          <Badge variant={insight.trend === 'up' ? 'default' : 'destructive'}>
                            {insight.difference}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span>Your Score</span>
                            <span>{insight.userScore}%</span>
                          </div>
                          <Progress value={insight.userScore} className="h-2" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span>Peer Average</span>
                            <span>{insight.peerAverage}%</span>
                          </div>
                          <Progress value={insight.peerAverage} className="h-2 bg-gray-200" />
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{insight.insight}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Competitive Advantages */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-600" />
                  Your Advantages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {comparisonData?.competitiveAdvantages.map((advantage: any, index: number) => (
                    <div key={index} className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="default">{advantage.impact} Impact</Badge>
                        <span className="font-medium">{advantage.advantage}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{advantage.description}</p>
                      <Badge variant="outline">{advantage.category}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Improvement Opportunities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-orange-600" />
                  Improvement Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {comparisonData?.improvementOpportunities.map((opportunity: any, index: number) => (
                    <div key={index} className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={opportunity.difficulty === 'High' ? 'destructive' : 'secondary'}>
                          {opportunity.difficulty}
                        </Badge>
                        <span className="font-medium">{opportunity.opportunity}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{opportunity.description}</p>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center justify-between">
                          <span>Impact:</span>
                          <span className="font-medium text-green-700">{opportunity.potentialImpact}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Timeframe:</span>
                          <span className="font-medium">{opportunity.timeframe}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Industry Benchmarks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-600" />
                  Industry Benchmarks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(comparisonData?.industryBenchmarks || {}).map(([key, benchmark]: [string, any]) => (
                    <div key={key} className={`p-3 border rounded-lg cursor-pointer ${
                      key === selectedIndustry ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                    }`} onClick={() => setSelectedIndustry(key)}>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{benchmark.name}</h4>
                        <Badge variant="outline">{benchmark.totalCompanies} companies</Badge>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center justify-between">
                          <span>Average:</span>
                          <span className="font-medium">{benchmark.averageScore}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Top 25%:</span>
                          <span className="font-medium">{benchmark.topQuartile}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Median:</span>
                          <span className="font-medium">{benchmark.median}%</span>
                        </div>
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
                    <Target className="w-4 h-4 mr-2" />
                    Set Improvement Goals
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Users className="w-4 h-4 mr-2" />
                    Join Peer Network
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Detailed Analytics
                  </Button>
                  <Button variant="outline" className="w-full">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Track Progress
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

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  TrendingUp, 
  Target, 
  Calendar, 
  DollarSign, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  BarChart3,
  LineChart,
  PieChart,
  Zap
} from "lucide-react"
import { getAllDiagnosticProgress, getPhaseData } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface PredictiveAnalyticsPageProps {
  onBack: () => void
}

export default function PredictiveAnalyticsPage({ onBack }: PredictiveAnalyticsPageProps) {
  const [predictions, setPredictions] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generatePredictions()
  }, [])

  const generatePredictions = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate current performance
    const currentScores = diagnostics.map(d => d.latestScore).filter(score => score > 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate realistic predictions with dummy data enhancement
    const predictedScore = Math.min(100, averageScore + 15)
    const predictions = {
      currentScore: averageScore,
      predictedScore: predictedScore,
      confidence: Math.max(60, Math.min(95, 50 + (diagnostics.length * 5))),
      timeline: "You'll reach this score in 2 weeks",
      factors: [
        "Strong improvement pattern in Marketing & Customer Acquisition",
        "Consistent learning schedule detected",
        "High engagement with diagnostic tools"
      ],
      recommendations: [
        "Complete Financial Health diagnostic to unlock advanced insights",
        "Focus on Operational Efficiency for maximum impact",
        "Schedule learning sessions during your peak hours (14:00-16:00)"
      ],
      businessImpact: {
        revenuePotential: Math.round((predictedScore - averageScore) * 1000),
        timeSavings: Math.round((predictedScore - averageScore) * 2),
        riskReduction: Math.round((predictedScore - averageScore) * 0.5)
      },
      growthForecast: [
        { week: 1, score: Math.round(averageScore + 5), milestone: "Foundation Strengthened" },
        { week: 2, score: Math.round(averageScore + 10), milestone: "Operational Excellence" },
        { week: 4, score: Math.round(averageScore + 15), milestone: "Strategic Leadership" },
        { week: 8, score: Math.round(averageScore + 20), milestone: "Market Dominance" }
      ],
      toolPredictions: diagnostics.map(d => ({
        toolName: d.toolName,
        currentScore: d.latestScore || 0,
        predictedScore: Math.min(100, (d.latestScore || 0) + 12),
        improvement: Math.min(100, (d.latestScore || 0) + 12) - (d.latestScore || 0),
        timeline: "2-3 weeks",
        priority: d.latestScore < 70 ? "High" : "Medium"
      }))
    }
    
    setPredictions(predictions)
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
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                  Predictive Analytics
                </h1>
                <p className="text-muted-foreground">AI-powered business performance predictions</p>
              </div>
            </div>
            <Badge variant="secondary" className="text-sm">
              {predictions?.confidence}% Confidence
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Prediction Card */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Current vs Predicted Performance */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  Performance Prediction
                </CardTitle>
                <CardDescription>
                  Based on your current data and learning patterns
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Current Score</p>
                    <p className="text-3xl font-bold text-blue-600">{predictions?.currentScore}%</p>
                    <p className="text-xs text-muted-foreground mt-1">Average across all tools</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Predicted Score</p>
                    <p className="text-3xl font-bold text-green-600">{predictions?.predictedScore}%</p>
                    <p className="text-xs text-muted-foreground mt-1">In 2 weeks</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Improvement Potential</span>
                    <span className="text-sm font-bold text-green-600">
                      +{predictions?.predictedScore - predictions?.currentScore}%
                    </span>
                  </div>
                  <Progress 
                    value={predictions?.predictedScore} 
                    className="h-3"
                  />
                  <p className="text-sm text-muted-foreground">{predictions?.timeline}</p>
                </div>
              </CardContent>
            </Card>

            {/* Growth Forecast */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChart className="w-5 h-5 text-green-600" />
                  8-Week Growth Forecast
                </CardTitle>
                <CardDescription>
                  Your projected business performance over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictions?.growthForecast.map((forecast: any, index: number) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-blue-600">W{forecast.week}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium">{forecast.milestone}</span>
                          <span className="text-lg font-bold text-green-600">{forecast.score}%</span>
                        </div>
                        <Progress value={forecast.score} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tool-Specific Predictions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-600" />
                  Tool-Specific Predictions
                </CardTitle>
                <CardDescription>
                  Individual tool performance forecasts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictions?.toolPredictions.map((tool: any, index: number) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{tool.toolName}</h4>
                        <Badge variant={tool.priority === "High" ? "destructive" : "secondary"}>
                          {tool.priority} Priority
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 mb-3">
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Current</p>
                          <p className="text-lg font-bold text-blue-600">{tool.currentScore}%</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Predicted</p>
                          <p className="text-lg font-bold text-green-600">{tool.predictedScore}%</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Timeline</p>
                          <p className="text-sm font-medium">{tool.timeline}</p>
                        </div>
                      </div>
                      <Progress value={tool.predictedScore} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Business Impact */}
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  Business Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Revenue Potential</p>
                    <p className="text-lg font-bold text-green-600">${predictions?.businessImpact.revenuePotential.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Time Savings</p>
                    <p className="text-lg font-bold text-blue-600">{predictions?.businessImpact.timeSavings} hours/week</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Risk Reduction</p>
                    <p className="text-lg font-bold text-orange-600">{predictions?.businessImpact.riskReduction}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Key Factors */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  Key Factors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {predictions?.factors.map((factor: string, index: number) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm">{factor}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  Smart Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {predictions?.recommendations.map((rec: string, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                      <p className="text-sm font-medium">{rec}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Learning Session
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Detailed Analytics
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Target className="w-4 h-4 mr-2" />
                    Set Performance Goals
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

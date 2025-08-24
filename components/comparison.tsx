"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  ArrowLeft, 
  BarChart3, 
  TrendingUp, 
  Target, 
  Clock, 
  Activity, 
  CheckCircle, 
  Eye, 
  Download,
  Filter,
  RefreshCw,
  LineChart,
  PieChart,
  Target as TargetIcon,
  Calendar,
  Award,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Users,
  Bell,
  Settings,
  Database,
  Smartphone,
  Palette,
  MousePointer,
  Map,
  Gauge,
  Bot,
  Brain,
  Search,
  User
} from "lucide-react"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import SharedNavigation from "@/components/shared-navigation"
import { 
  getDashboardData, 
  getDashboardMetrics, 
  getPhaseData, 
  getAllDiagnosticProgress,
  getReports,
  getUserData,
  getDiagnosticInsights,
  getDiagnosticTimeline,
  getDiagnosticComparison,
  type DiagnosticProgress
} from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"
import { useAdvancedFeatures } from "@/hooks/use-advanced-features"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import PredictiveAnalyticsPage from "@/components/feature-pages/predictive-analytics-page"
import GamificationPage from "@/components/feature-pages/gamification-page"
import BusinessInsightsPage from "@/components/feature-pages/business-insights-page"
import SmartLearningPathPage from "@/components/feature-pages/smart-learning-path-page"
import AdvancedChartsPage from "@/components/feature-pages/advanced-charts-page"
import DeepAnalyticsPage from "@/components/feature-pages/deep-analytics-page"
import SmartGoalsPage from "@/components/feature-pages/smart-goals-page"
import SmartAlertsPage from "@/components/feature-pages/smart-alerts-page"
import PersonalizationPage from "@/components/feature-pages/personalization-page"
import DataIntegrationPage from "@/components/feature-pages/data-integration-page"
import PeerComparisonPage from "@/components/feature-pages/peer-comparison-page"
import BusinessNetworkPage from "@/components/feature-pages/business-network-page"
import MobileExperiencePage from "@/components/feature-pages/mobile-experience-page"
import CustomThemesPage from "@/components/feature-pages/custom-themes-page"
import InteractiveFeaturesPage from "@/components/feature-pages/interactive-features-page"
import StrategicPlanningPage from "@/components/feature-pages/strategic-planning-page"
import PerformanceOptimizationPage from "@/components/feature-pages/performance-optimization-page"
import SmartAutomationPage from "@/components/feature-pages/smart-automation-page"
import MachineLearningPage from "@/components/feature-pages/machine-learning-page"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface ComparisonProps {
  onBack: () => void
  onLogoClick: () => void
  navigateToView: (view: any) => void
  onDashboard: () => void
  onExploreTools: () => void
  onSignUp: () => void
}

interface ComparisonData {
  toolToTool: any[]
  attemptToAttempt: any[]
  phaseToPhase: any[]
  userJourney: any[]
  benchmarks: any[]
  businessHealth: any[]
  growthJourney: any[]
  businessImpact: any[]
  smartRecommendations: any[]
  industryBenchmarks: any[]
}

export default function Comparison({ onBack, onLogoClick, navigateToView, onDashboard, onExploreTools, onSignUp }: ComparisonProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [comparisonData, setComparisonData] = useState<ComparisonData>({
    toolToTool: [],
    attemptToAttempt: [],
    phaseToPhase: [],
    userJourney: [],
    benchmarks: [],
    businessHealth: [],
    growthJourney: [],
    businessImpact: [],
    smartRecommendations: [],
    industryBenchmarks: []
  })
  
  // Advanced features hook
  const { 
    loading: featuresLoading, 
    error: featuresError,
    predictiveAnalytics,
    smartLearningPath,
    gamification,
    businessInsights,
    advancedCharts,
    deepAnalytics,
    peerComparison,
    smartGoals,
    businessNetwork,
    smartAlerts,
    personalization,
    dataIntegration,
    mobileOptimization,
    customThemes,
    interactiveFeatures,
    strategicPlanning,
    performanceOptimization,
    smartAutomation,
    machineLearning
  } = useAdvancedFeatures()
  
  // State for feature pages
  const [activeFeaturePage, setActiveFeaturePage] = useState<string | null>(null)
  const [activeFeature, setActiveFeature] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<string>("business-health")
  const [selectedTimeRange, setSelectedTimeRange] = useState("all")
  const [selectedTools, setSelectedTools] = useState<string[]>([])
  const [selectedPhases, setSelectedPhases] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<"charts" | "table" | "summary">("charts")
  const [isLoading, setIsLoading] = useState(true)
  const [coachModalOpen, setCoachModalOpen] = useState(false)

  useEffect(() => {
    const loadComparisonData = () => {
      setIsLoading(true)
      
      const diagnosticProgress = getAllDiagnosticProgress() || []
      const phaseData = getPhaseData()
      const activities = getActivities() || []
      
      const hasEnoughData = diagnosticProgress.length > 0 || (phaseData && typeof phaseData === 'object' && 'completed' in phaseData && phaseData.completed)
      
      if (!hasEnoughData) {
        setComparisonData({
          toolToTool: [],
          attemptToAttempt: [],
          phaseToPhase: [],
          userJourney: [],
          benchmarks: [],
          businessHealth: [],
          growthJourney: [],
          businessImpact: [],
          smartRecommendations: [],
          industryBenchmarks: []
        })
        setIsLoading(false)
        return
      }
      
      // Tool-to-Tool Comparison
      const toolComparison = diagnosticProgress
        .map(d => ({
          toolName: d.toolName,
          latestScore: d.latestScore || 0,
          attemptCount: d.attemptCount || 0,
          averageScore: d.attempts?.length > 0 
            ? Math.round(d.attempts.reduce((sum, attempt) => sum + (attempt.score || 0), 0) / d.attempts.length)
            : (d.latestScore || 0),
          totalTimeSpent: d.attempts?.reduce((sum, attempt) => sum + (attempt.timeSpent || 0), 0) || 0,
          lastAttempt: d.latestCompletedAt,
          improvement: d.attempts?.length > 1 
            ? (d.attempts[d.attempts.length - 1].score || 0) - (d.attempts[0].score || 0)
            : 0,
          trend: d.attempts?.length > 1 ? 'improving' : 'stable',
          completed: d.completed,
          currentQuestion: d.currentQuestion,
          totalQuestions: d.totalQuestions
        }))
        .sort((a, b) => {
          if (a.completed && !b.completed) return -1
          if (!a.completed && b.completed) return 1
          return b.latestScore - a.latestScore
        })

      // Attempt-to-Attempt Comparison
      const attemptComparison = diagnosticProgress
        .filter(d => d.attempts && d.attempts.length > 0)
        .flatMap(d => d.attempts?.map((attempt, index) => ({
          toolName: d.toolName,
          attemptNumber: index + 1,
          score: attempt.score || 0,
          timeSpent: attempt.timeSpent || 0,
          questionsAnswered: attempt.questionsAnswered || 0,
          totalQuestions: attempt.totalQuestions || 0,
          completedAt: attempt.completedAt,
          improvement: index > 0 ? (attempt.score || 0) - (d.attempts![index - 1].score || 0) : 0,
          sessionId: attempt.sessionId
        })) || [])

      // Phase-to-Phase Comparison
      const phaseComparison = phaseData && typeof phaseData === 'object' && 'completed' in phaseData && phaseData.completed ? [{
        phaseName: phaseData.phase || 'Business Phase Assessment',
        score: phaseData.score || 0,
        completedAt: phaseData.completedAt || Date.now(),
        timeSpent: 0,
        recommendations: 0
      }] : []

      // User Journey Analysis
      const journeyAnalysis = activities
        .filter(activity => activity.type === 'diagnostic_completed' || activity.type === 'diagnostic_started')
        .map(activity => ({
          type: activity.type,
          toolName: activity.details?.toolName || 'Unknown Tool',
          timestamp: activity.timestamp,
          score: activity.details?.score || 0,
          timeSpent: activity.details?.timeSpent || 0
        }))
        .sort((a, b) => b.timestamp - a.timestamp)

      // Business Health Analysis
      const businessHealth = diagnosticProgress.map(d => {
        const score = d.latestScore || 0
        let healthStatus = 'Needs Attention'
        let healthColor = 'text-red-600'
        let healthIcon = '🔴'
        
        if (score >= 80) {
          healthStatus = 'Excellent'
          healthColor = 'text-green-600'
          healthIcon = '🟢'
        } else if (score >= 60) {
          healthStatus = 'Good'
          healthColor = 'text-yellow-600'
          healthIcon = '🟡'
        } else if (score >= 40) {
          healthStatus = 'Fair'
          healthColor = 'text-orange-600'
          healthIcon = '🟠'
        }
        
        return {
          toolName: d.toolName,
          score,
          healthStatus,
          healthColor,
          healthIcon,
          completed: d.completed,
          category: d.toolName.includes('Data') ? 'Operations' : 
                   d.toolName.includes('Marketing') ? 'Growth' : 'Financial'
        }
      })

      // Growth Journey Timeline
      const growthJourney = diagnosticProgress
        .filter(d => d.attempts && d.attempts.length > 0)
        .flatMap(d => d.attempts?.map(attempt => ({
          toolName: d.toolName,
          score: attempt.score || 0,
          completedAt: attempt.completedAt,
          attemptNumber: attempt.attemptNumber,
          improvement: attempt.improvementFromPrevious || 0,
          date: new Date(attempt.completedAt).toLocaleDateString(),
          week: Math.ceil((Date.now() - attempt.completedAt) / (7 * 24 * 60 * 60 * 1000))
        })) || [])
        .sort((a, b) => b.completedAt - a.completedAt)

      // Business Impact Analysis
      const businessImpact = diagnosticProgress.map(d => {
        const score = d.latestScore || 0
        let timeSaved = 0
        let revenueImpact = 0
        let riskReduction = 0
        
        if (d.toolName.includes('Data')) {
          timeSaved = score >= 80 ? 5 : score >= 60 ? 3 : score >= 40 ? 1 : 0
          revenueImpact = score >= 80 ? 15 : score >= 60 ? 10 : score >= 40 ? 5 : 0
        } else if (d.toolName.includes('Marketing')) {
          timeSaved = score >= 80 ? 3 : score >= 60 ? 2 : score >= 40 ? 1 : 0
          revenueImpact = score >= 80 ? 40 : score >= 60 ? 25 : score >= 40 ? 10 : 0
        } else if (d.toolName.includes('Cash')) {
          timeSaved = score >= 80 ? 4 : score >= 60 ? 2 : score >= 40 ? 1 : 0
          revenueImpact = score >= 80 ? 20 : score >= 60 ? 15 : score >= 40 ? 8 : 0
          riskReduction = score >= 80 ? 25 : score >= 60 ? 15 : score >= 40 ? 8 : 0
        }
        
        return {
          toolName: d.toolName,
          score,
          timeSaved,
          revenueImpact,
          riskReduction,
          totalImpact: timeSaved + revenueImpact + riskReduction
        }
      })

      // Smart Recommendations
      const smartRecommendations = []
      
      const lowestScore = diagnosticProgress.reduce((min, d) => 
        (d.latestScore || 0) < min ? (d.latestScore || 0) : min, 100)
      
      const lowestTool = diagnosticProgress.find(d => (d.latestScore || 0) === lowestScore)
      
      if (lowestTool) {
        smartRecommendations.push({
          type: 'priority',
          title: 'Priority Action',
          description: `Focus on ${lowestTool.toolName} to improve your overall business health`,
          action: `Complete ${lowestTool.toolName} diagnostic`,
          impact: 'High'
        })
      }
      
      const avgImprovement = attemptComparison.length > 0 ? 
        attemptComparison.reduce((sum, a) => sum + (a.improvement || 0), 0) / attemptComparison.length : 0
      
      if (avgImprovement > 10) {
        smartRecommendations.push({
          type: 'pattern',
          title: 'Learning Pattern',
          description: 'You show excellent improvement between attempts',
          action: 'Continue retaking diagnostics to maximize scores',
          impact: 'Medium'
        })
      }
      
      if (phaseData && typeof phaseData === 'object' && 'phase' in phaseData) {
        const phase = phaseData.phase
        if (phase === 'Launch') {
          smartRecommendations.push({
            type: 'phase',
            title: 'Phase-Specific Focus',
            description: 'As a Launch phase business, prioritize customer acquisition',
            action: 'Focus on Marketing Effectiveness diagnostic',
            impact: 'High'
          })
        }
      }

      // Industry Benchmarks - Map actual tool names to benchmark categories
      const getToolBenchmark = (toolName: string) => {
        if (toolName.includes('Data')) {
          return {
            toolName: "Data Hygiene",
            industryAvg: 65,
            topPerformers: 85,
            category: "Operations"
          }
        } else if (toolName.includes('Marketing')) {
          return {
            toolName: "Marketing Effectiveness", 
            industryAvg: 58,
            topPerformers: 82,
            category: "Growth"
          }
        } else if (toolName.includes('Cash') || toolName.includes('Financial')) {
          return {
            toolName: "Cash Flow Management",
            industryAvg: 62,
            topPerformers: 88,
            category: "Financial"
          }
        }
        return null
      }

      // Create benchmarks from actual diagnostic data
      const industryBenchmarks = toolComparison
        .map(tool => {
          const benchmark = getToolBenchmark(tool.toolName)
          if (!benchmark) return null
          
          return {
            ...benchmark,
            userScore: tool.latestScore || 0,
            attempts: tool.attempts || [],
            percentile: 0
          }
        })
        .filter(Boolean)
        .map(benchmark => ({
          ...benchmark,
          percentile: benchmark.userScore > benchmark.topPerformers ? 95 :
                     benchmark.userScore > benchmark.industryAvg ? 75 :
                     benchmark.userScore > benchmark.industryAvg * 0.8 ? 50 : 25
        }))

      // Remove duplicates by toolName
      const uniqueBenchmarks = industryBenchmarks.filter((benchmark, index, self) => 
        index === self.findIndex(b => b.toolName === benchmark.toolName)
      )

      setComparisonData({
        toolToTool: toolComparison,
        attemptToAttempt: attemptComparison,
        phaseToPhase: phaseComparison,
        userJourney: journeyAnalysis,
        benchmarks: uniqueBenchmarks,
        businessHealth,
        growthJourney,
        businessImpact,
        smartRecommendations,
        industryBenchmarks
      })
      
      setIsLoading(false)
    }

    loadComparisonData()
  }, [])

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <ArrowUpRight className="w-4 h-4 text-green-500" />
      case 'declining':
        return <ArrowDownRight className="w-4 h-4 text-red-500" />
      default:
        return <Minus className="w-4 h-4 text-gray-500" />
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBadgeColor = (score: number) => {
    if (score >= 80) return "bg-green-100 text-green-800"
    if (score >= 60) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  const getBenchmarkFeedback = (benchmark: any) => {
    const { userScore, industryAvg, topPerformers, attempts } = benchmark
    
    // Check if user is improving across attempts
    const isImproving = attempts && attempts.length > 1 && 
      attempts[attempts.length - 1].score > attempts[0].score
    
    if (userScore >= topPerformers) {
      return "Outstanding! You're exceeding top industry standards. Consider mentoring others in this area."
    } else if (userScore >= industryAvg + 10) {
      return "Excellent performance! You're well above industry average. Focus on reaching top performer levels."
    } else if (userScore >= industryAvg) {
      return "Good work! You're performing above industry average. Continue improving to reach top performer status."
    } else if (userScore >= industryAvg * 0.8) {
      return "You're close to industry average. Focus on key improvement areas to reach standard performance levels."
    } else if (userScore >= industryAvg * 0.6) {
      return "You have significant room for improvement. Prioritize this area for immediate attention and action."
    } else {
      return "This area needs urgent attention. Consider seeking expert guidance or training to improve performance."
    }
  }
  
  // Handle feature button clicks
  const handleFeatureClick = (featureName: string) => {
    setActiveFeaturePage(featureName)
  }
  
  // Handle back from feature page
  const handleBackFromFeature = () => {
    setActiveFeaturePage(null)
    setActiveTab("advanced-features")
  }

  // Render feature pages
  if (activeFeaturePage) {
    switch (activeFeaturePage) {
      case 'predictive-analytics':
        return <PredictiveAnalyticsPage onBack={handleBackFromFeature} />
      case 'smart-learning-path':
        return <SmartLearningPathPage onBack={handleBackFromFeature} />
      case 'advanced-charts':
        return <AdvancedChartsPage onBack={handleBackFromFeature} />
      case 'deep-analytics':
        return <DeepAnalyticsPage onBack={handleBackFromFeature} />
      case 'smart-goals':
        return <SmartGoalsPage onBack={handleBackFromFeature} />
      case 'smart-alerts':
        return <SmartAlertsPage onBack={handleBackFromFeature} />
      case 'personalization':
        return <PersonalizationPage onBack={handleBackFromFeature} />
      case 'data-integration':
        return <DataIntegrationPage onBack={handleBackFromFeature} />
      case 'peer-comparison':
        return <PeerComparisonPage onBack={handleBackFromFeature} />
      case 'business-network':
        return <BusinessNetworkPage onBack={handleBackFromFeature} />
      case 'mobile-optimization':
        return <MobileExperiencePage onBack={handleBackFromFeature} />
      case 'custom-themes':
        return <CustomThemesPage onBack={handleBackFromFeature} />
      case 'interactive-features':
        return <InteractiveFeaturesPage onBack={handleBackFromFeature} />
      case 'strategic-planning':
        return <StrategicPlanningPage onBack={handleBackFromFeature} />
      case 'performance-optimization':
        return <PerformanceOptimizationPage onBack={handleBackFromFeature} />
      case 'smart-automation':
        return <SmartAutomationPage onBack={handleBackFromFeature} />
      case 'machine-learning':
        return <MachineLearningPage onBack={handleBackFromFeature} />
      case 'gamification':
        return <GamificationPage onBack={handleBackFromFeature} />
      case 'business-insights':
        return <BusinessInsightsPage onBack={handleBackFromFeature} />
      default:
        return (
          <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Feature Coming Soon</h2>
              <p className="text-muted-foreground mb-4">This feature is under development</p>
              <Button onClick={handleBackFromFeature} variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Features
              </Button>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SharedNavigation
        onLogoClick={onLogoClick}
        navigateToView={navigateToView}
        onDashboard={onDashboard}
        onExploreTools={onExploreTools}
        onSignUp={onSignUp}
        showBackButton={true}
        onBack={onBack}
      />

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Performance Comparison</h1>
              <p className="text-muted-foreground">
                Analyze your diagnostic performance across tools, attempts, and phases
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                onClick={() => {
                  setIsLoading(true)
                  setTimeout(() => {
                    const diagnosticProgress = getAllDiagnosticProgress() || []
                    const phaseData = getPhaseData()
                    const activities = getActivities() || []
                    
                    console.log('🔄 Manual refresh - Data loaded:', {
                      diagnosticProgress: diagnosticProgress.length,
                      phaseData: phaseData,
                      activities: activities.length
                    })
                    
                    // Re-run the data processing
                    const toolComparison = diagnosticProgress
                      .map(d => ({
                        toolName: d.toolName,
                        latestScore: d.latestScore || 0,
                        attemptCount: d.attemptCount || 0,
                        averageScore: d.attempts?.length > 0 
                          ? Math.round(d.attempts.reduce((sum, attempt) => sum + (attempt.score || 0), 0) / d.attempts.length)
                          : (d.latestScore || 0),
                        totalTimeSpent: d.attempts?.reduce((sum, attempt) => sum + (attempt.timeSpent || 0), 0) || 0,
                        lastAttempt: d.latestCompletedAt,
                        improvement: d.attempts?.length > 1 
                          ? (d.attempts[d.attempts.length - 1].score || 0) - (d.attempts[0].score || 0)
                          : 0,
                        trend: d.attempts?.length > 1 ? 'improving' : 'stable',
                        completed: d.completed,
                        currentQuestion: d.currentQuestion,
                        totalQuestions: d.totalQuestions
                      }))
                      .sort((a, b) => {
                        if (a.completed && !b.completed) return -1
                        if (!a.completed && b.completed) return 1
                        return b.latestScore - a.latestScore
                      })

                    setComparisonData(prev => ({
                      ...prev,
                      toolToTool: toolComparison
                    }))
                    setIsLoading(false)
                  }, 100)
                }}
                variant="outline"
                size="sm"
                className="text-xs px-3 py-1 rounded-lg"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              
              {/* Time Range Filter */}
              <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="30d">Last 30 Days</SelectItem>
                  <SelectItem value="7d">Last 7 Days</SelectItem>
                  <SelectItem value="24h">Last 24 Hours</SelectItem>
                </SelectContent>
              </Select>
              
              {/* View Mode Selector */}
              <Select value={viewMode} onValueChange={(value: "charts" | "table" | "summary") => setViewMode(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="charts">Charts</SelectItem>
                  <SelectItem value="table">Table</SelectItem>
                  <SelectItem value="summary">Summary</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Tools Completed</p>
                    <p className="text-2xl font-bold text-foreground">{comparisonData.toolToTool.length}</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Attempts</p>
                    <p className="text-2xl font-bold text-foreground">{comparisonData.attemptToAttempt.length}</p>
                  </div>
                  <Target className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Score</p>
                    <p className="text-2xl font-bold text-foreground">
                      {comparisonData.toolToTool.length > 0 
                        ? Math.round(comparisonData.toolToTool.reduce((sum, tool) => sum + tool.latestScore, 0) / comparisonData.toolToTool.length)
                        : 0}%
                    </p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Phases Completed</p>
                    <p className="text-2xl font-bold text-foreground">{comparisonData.phaseToPhase.length}</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* No Data State */}
        {!isLoading && comparisonData.toolToTool.length === 0 && comparisonData.phaseToPhase.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <BarChart3 className="w-16 h-16 mx-auto mb-6 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">Not Enough Data to Compare</h3>
            <p className="mb-4">You need to complete at least one diagnostic or phase assessment to see comparison data.</p>
            <div className="flex gap-3 justify-center">
              <Button onClick={onExploreTools} variant="default">
                Take Diagnostics
              </Button>
              <Button onClick={onDashboard} variant="outline">
                Go to Dashboard
              </Button>
            </div>
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-8">
              <TabsTrigger value="business-health">Business Health</TabsTrigger>
              <TabsTrigger value="growth-journey">Growth Journey</TabsTrigger>
              <TabsTrigger value="business-impact">Business Impact</TabsTrigger>
              <TabsTrigger value="smart-recommendations">Smart Coach</TabsTrigger>
              <TabsTrigger value="industry-benchmarks">Industry Benchmarks</TabsTrigger>
              <TabsTrigger value="detailed-analysis">Detailed Analysis</TabsTrigger>
              <TabsTrigger value="advanced-features">Advanced Features</TabsTrigger>
              <TabsTrigger value="feature-explorer">Feature Explorer</TabsTrigger>
            </TabsList>

            {/* Business Health Dashboard */}
            <TabsContent value="business-health" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Business Health Overview
                  </CardTitle>
                  <CardDescription>
                    Your business health across key operational areas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <RefreshCw className="w-6 h-6 animate-spin" />
                      <span className="ml-2">Loading business health data...</span>
                    </div>
                  ) : comparisonData.businessHealth.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <Target className="w-16 h-16 mx-auto mb-6 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">No Business Health Data</h3>
                      <p className="mb-4">Complete diagnostics to see your business health analysis.</p>
                      <div className="flex gap-3 justify-center">
                        <Button onClick={onExploreTools} variant="default">
                          Take Diagnostics
                        </Button>
                        <Button onClick={onDashboard} variant="outline">
                          Go to Dashboard
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Overall Health Score */}
                      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold mb-2">Business Health Score</h3>
                            <p className="text-blue-100">Overall business performance across all areas</p>
                          </div>
                          <div className="text-right">
                            <div className="text-4xl font-bold">
                              {Math.round(comparisonData.businessHealth.reduce((sum, h) => sum + h.score, 0) / comparisonData.businessHealth.length)}%
                            </div>
                            <div className="text-blue-100 text-sm">Overall Health</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {['Operations', 'Financial', 'Growth'].map(category => {
                            const categoryHealth = comparisonData.businessHealth.filter(h => h.category === category)
                            const avgScore = categoryHealth.length > 0 ? 
                              Math.round(categoryHealth.reduce((sum, h) => sum + h.score, 0) / categoryHealth.length) : 0
                            return (
                              <div key={category} className="bg-white/20 rounded-lg p-4">
                                <div className="text-sm text-blue-100 mb-2">{category}</div>
                                <div className="text-2xl font-bold">{avgScore}%</div>
                                <div className="text-xs text-blue-100">
                                  {avgScore >= 80 ? 'Excellent' : avgScore >= 60 ? 'Good' : avgScore >= 40 ? 'Fair' : 'Needs Attention'}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      {/* Health Meters */}
                      <div className="space-y-4">
                        {comparisonData.businessHealth.map((health) => (
                          <div key={health.toolName} className="border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{health.healthIcon}</span>
                                <div>
                                  <h3 className="font-semibold text-foreground">{health.toolName}</h3>
                                  <p className="text-sm text-muted-foreground">{health.category} Category</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className={`text-2xl font-bold ${health.healthColor}`}>{health.score}%</div>
                                <div className="text-sm text-muted-foreground">{health.healthStatus}</div>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Health Level</span>
                                <span>{health.healthStatus}</span>
                              </div>
                              <div className="w-full bg-muted rounded-full h-3">
                                <div 
                                  className={`h-3 rounded-full transition-all duration-500 ${
                                    health.score >= 80 ? 'bg-green-500' : 
                                    health.score >= 60 ? 'bg-yellow-500' : 
                                    health.score >= 40 ? 'bg-orange-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${health.score}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Smart Coach */}
            <TabsContent value="smart-recommendations" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Your Business Coach
                  </CardTitle>
                  <CardDescription>
                    Personalized recommendations and expert guidance for your business
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <RefreshCw className="w-6 h-6 animate-spin" />
                      <span className="ml-2">Loading recommendations...</span>
                    </div>
                  ) : comparisonData.smartRecommendations.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <Target className="w-16 h-16 mx-auto mb-6 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">No Recommendations Available</h3>
                      <p className="mb-4">Complete more diagnostics to get personalized recommendations.</p>
                      <div className="flex gap-3 justify-center">
                        <Button onClick={onExploreTools} variant="default">
                          Take Diagnostics
                        </Button>
                        <Button onClick={onDashboard} variant="outline">
                          Go to Dashboard
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Coach Summary */}
                      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-lg p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold mb-2">Your Business Coach</h3>
                            <p className="text-green-100">Based on your diagnostic results and business phase</p>
                          </div>
                          <Button 
                            onClick={() => setCoachModalOpen(true)}
                            variant="secondary"
                            className="bg-white text-green-600 hover:bg-gray-100"
                          >
                            Book Consultation
                          </Button>
                        </div>
                      </div>

                      {/* Smart Recommendations */}
                      <div className="space-y-4">
                        {comparisonData.smartRecommendations.map((rec, index) => (
                          <div key={index} className="border rounded-lg p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className={`w-3 h-3 rounded-full ${
                                  rec.impact === 'High' ? 'bg-red-500' : 
                                  rec.impact === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                                }`}></div>
                                <div>
                                  <h3 className="font-semibold text-foreground">{rec.title}</h3>
                                  <p className="text-sm text-muted-foreground">{rec.description}</p>
                                </div>
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {rec.impact} Impact
                              </Badge>
                            </div>
                            <div className="bg-muted/50 rounded-lg p-3">
                              <p className="text-sm font-medium text-foreground">Recommended Action:</p>
                              <p className="text-sm text-muted-foreground">{rec.action}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Book Consultation */}
                      <div className="border rounded-lg p-6 bg-muted/20">
                        <div className="text-center">
                          <h3 className="text-lg font-semibold mb-2">Need Expert Guidance?</h3>
                          <p className="text-muted-foreground mb-4">
                            Book a personalized consultation with our business experts to discuss your specific challenges and opportunities.
                          </p>
                          <Button 
                            onClick={() => setCoachModalOpen(true)}
                            className="bg-primary text-primary-foreground hover:bg-primary/90"
                          >
                            Book Free Consultation
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Growth Journey Timeline */}
            <TabsContent value="growth-journey" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Growth Journey Timeline
                  </CardTitle>
                  <CardDescription>
                    Your business evolution and learning progress over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <RefreshCw className="w-6 h-6 animate-spin" />
                      <span className="ml-2">Loading journey data...</span>
                    </div>
                  ) : comparisonData.growthJourney.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <TrendingUp className="w-16 h-16 mx-auto mb-6 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">No Journey Data Available</h3>
                      <p className="mb-4">Complete diagnostics to see your growth journey timeline.</p>
                      <div className="flex gap-3 justify-center">
                        <Button onClick={onExploreTools} variant="default">
                          Take Diagnostics
                        </Button>
                        <Button onClick={onDashboard} variant="outline">
                          Go to Dashboard
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Journey Summary */}
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold mb-2">Your Business Journey</h3>
                            <p className="text-blue-100">Progress and learning patterns over time</p>
                          </div>
                          <div className="text-right">
                            <div className="text-4xl font-bold">
                              {comparisonData.growthJourney.length}
                            </div>
                            <div className="text-blue-100 text-sm">Total Attempts</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-white/20 rounded-lg p-4">
                            <div className="text-sm text-blue-100 mb-2">Average Score</div>
                            <div className="text-2xl font-bold">
                              {Math.round(comparisonData.growthJourney.reduce((sum, j) => sum + j.score, 0) / comparisonData.growthJourney.length)}%
                            </div>
                          </div>
                          <div className="bg-white/20 rounded-lg p-4">
                            <div className="text-sm text-blue-100 mb-2">Improvements</div>
                            <div className="text-2xl font-bold">
                              {comparisonData.growthJourney.filter(j => j.improvement > 0).length}
                            </div>
                          </div>
                          <div className="bg-white/20 rounded-lg p-4">
                            <div className="text-sm text-blue-100 mb-2">Tools Mastered</div>
                            <div className="text-2xl font-bold">
                              {new Set(comparisonData.growthJourney.map(j => j.toolName)).size}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Timeline */}
                      <div className="space-y-4">
                        {comparisonData.growthJourney.map((journey, index) => (
                          <div key={index} className="flex items-start gap-4">
                            <div className="flex flex-col items-center">
                              <div className={`w-4 h-4 rounded-full ${
                                journey.score >= 80 ? 'bg-green-500' : 
                                journey.score >= 60 ? 'bg-yellow-500' : 
                                journey.score >= 40 ? 'bg-orange-500' : 'bg-red-500'
                              }`}></div>
                              {index < comparisonData.growthJourney.length - 1 && (
                                <div className="w-0.5 h-8 bg-muted mt-2"></div>
                              )}
                            </div>
                            <div className="flex-1 border rounded-lg p-4">
                              <div className="flex items-center justify-between mb-2">
                                <h3 className="font-semibold text-foreground">{journey.toolName}</h3>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-xs">
                                    Attempt {journey.attemptNumber}
                                  </Badge>
                                  <Badge variant={journey.score >= 80 ? "default" : journey.score >= 60 ? "secondary" : "destructive"}>
                                    {journey.score}%
                                  </Badge>
                                </div>
                              </div>
                              <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <span>{journey.date}</span>
                                {journey.improvement > 0 && (
                                  <span className="text-green-600 font-medium">
                                    +{journey.improvement}% improvement
                                  </span>
                                )}
                              </div>
                              <div className="mt-2">
                                <div className="w-full bg-muted rounded-full h-2">
                                  <div 
                                    className={`h-2 rounded-full transition-all duration-500 ${
                                      journey.score >= 80 ? 'bg-green-500' : 
                                      journey.score >= 60 ? 'bg-yellow-500' : 
                                      journey.score >= 40 ? 'bg-orange-500' : 'bg-red-500'
                                    }`}
                                    style={{ width: `${journey.score}%` }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Business Impact Analysis */}
            <TabsContent value="business-impact" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Business Impact Analysis
                  </CardTitle>
                  <CardDescription>
                    Quantified business impact of your diagnostic scores
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <RefreshCw className="w-6 h-6 animate-spin" />
                      <span className="ml-2">Loading impact analysis...</span>
                    </div>
                  ) : comparisonData.businessImpact.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <TrendingUp className="w-16 h-16 mx-auto mb-6 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">No Impact Data Available</h3>
                      <p className="mb-4">Complete diagnostics to see your business impact analysis.</p>
                      <div className="flex gap-3 justify-center">
                        <Button onClick={onExploreTools} variant="default">
                          Take Diagnostics
                        </Button>
                        <Button onClick={onDashboard} variant="outline">
                          Go to Dashboard
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Total Impact Summary */}
                      <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold mb-2">Total Business Impact</h3>
                            <p className="text-purple-100">Potential annual impact based on your current scores</p>
                          </div>
                          <div className="text-right">
                            <div className="text-4xl font-bold">
                              ${comparisonData.businessImpact.reduce((sum, impact) => sum + impact.totalImpact, 0).toLocaleString()}
                            </div>
                            <div className="text-purple-100 text-sm">Annual Potential</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-white/20 rounded-lg p-4">
                            <div className="text-sm text-purple-100 mb-2">Time Saved</div>
                            <div className="text-2xl font-bold">
                              {comparisonData.businessImpact.reduce((sum, impact) => sum + impact.timeSaved, 0)} hrs/week
                            </div>
                          </div>
                          <div className="bg-white/20 rounded-lg p-4">
                            <div className="text-sm text-purple-100 mb-2">Revenue Impact</div>
                            <div className="text-2xl font-bold">
                              {comparisonData.businessImpact.reduce((sum, impact) => sum + impact.revenueImpact, 0)}%
                            </div>
                          </div>
                          <div className="bg-white/20 rounded-lg p-4">
                            <div className="text-sm text-purple-100 mb-2">Risk Reduction</div>
                            <div className="text-2xl font-bold">
                              {comparisonData.businessImpact.reduce((sum, impact) => sum + impact.riskReduction, 0)}%
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Individual Impact Cards */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {comparisonData.businessImpact.map((impact) => (
                          <div key={impact.toolName} className="border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h3 className="font-semibold text-foreground">{impact.toolName}</h3>
                              <Badge variant={impact.score >= 80 ? "default" : impact.score >= 60 ? "secondary" : "destructive"}>
                                {impact.score}%
                              </Badge>
                            </div>
                            <div className="space-y-3">
                              <div className="flex justify-between text-sm">
                                <span>Time Saved:</span>
                                <span className="font-medium">{impact.timeSaved} hrs/week</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Revenue Impact:</span>
                                <span className="font-medium">{impact.revenueImpact}%</span>
                              </div>
                              {impact.riskReduction > 0 && (
                                <div className="flex justify-between text-sm">
                                  <span>Risk Reduction:</span>
                                  <span className="font-medium">{impact.riskReduction}%</span>
                                </div>
                              )}
                              <div className="pt-2 border-t">
                                <div className="flex justify-between text-sm font-medium">
                                  <span>Total Impact:</span>
                                  <span className="text-primary">${impact.totalImpact.toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Detailed Analysis */}
            <TabsContent value="detailed-analysis" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Detailed Analysis
                  </CardTitle>
                  <CardDescription>
                    Comprehensive analysis with charts, tables, and summary views
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <RefreshCw className="w-6 h-6 animate-spin" />
                      <span className="ml-2">Loading detailed analysis...</span>
                    </div>
                  ) : comparisonData.toolToTool.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <BarChart3 className="w-16 h-16 mx-auto mb-6 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">No Data Available</h3>
                      <p className="mb-4">Complete diagnostics to see detailed analysis.</p>
                      <div className="flex gap-3 justify-center">
                        <Button onClick={onExploreTools} variant="default">
                          Take Diagnostics
                        </Button>
                        <Button onClick={onDashboard} variant="outline">
                          Go to Dashboard
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {viewMode === "charts" ? (
                        <div className="space-y-6">
                          {/* Chart View */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Score Distribution Chart */}
                            <div className="border rounded-lg p-4">
                              <h4 className="font-semibold mb-4">Score Distribution</h4>
                              <div className="space-y-3">
                                {comparisonData.toolToTool
                                  .filter(tool => tool.completed)
                                  .map((tool, index) => (
                                    <div key={tool.toolName} className="flex items-center gap-3">
                                      <div className="w-24 text-sm truncate">{tool.toolName}</div>
                                      <div className="flex-1 bg-muted rounded-full h-3">
                                        <div 
                                          className={`h-3 rounded-full ${getScoreColor(tool.latestScore).replace('text-', 'bg-')}`}
                                          style={{ width: `${tool.latestScore}%` }}
                                        ></div>
                                      </div>
                                      <div className="w-12 text-sm font-medium">{tool.latestScore}%</div>
                                    </div>
                                  ))}
                              </div>
                            </div>
                            
                            {/* Attempt Comparison Chart */}
                            <div className="border rounded-lg p-4">
                              <h4 className="font-semibold mb-4">Attempt Analysis</h4>
                              <div className="space-y-3">
                                {comparisonData.toolToTool
                                  .filter(tool => tool.attemptCount > 1)
                                  .map((tool) => (
                                    <div key={tool.toolName} className="flex items-center gap-3">
                                      <div className="w-24 text-sm truncate">{tool.toolName}</div>
                                      <div className="flex-1 flex gap-1">
                                        {Array.from({ length: tool.attemptCount }, (_, i) => (
                                          <div 
                                            key={i}
                                            className={`h-3 flex-1 rounded ${i === tool.attemptCount - 1 ? 'bg-green-500' : 'bg-gray-300'}`}
                                          ></div>
                                        ))}
                                      </div>
                                      <div className="w-12 text-sm font-medium">{tool.attemptCount}</div>
                                    </div>
                                  ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : viewMode === "table" ? (
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b">
                                <th className="text-left p-3 font-medium">Tool</th>
                                <th className="text-left p-3 font-medium">Status</th>
                                <th className="text-left p-3 font-medium">Score</th>
                                <th className="text-left p-3 font-medium">Attempts</th>
                                <th className="text-left p-3 font-medium">Last Activity</th>
                                <th className="text-left p-3 font-medium">Trend</th>
                              </tr>
                            </thead>
                            <tbody>
                              {comparisonData.toolToTool.map((tool) => (
                                <tr key={tool.toolName} className="border-b hover:bg-muted/50">
                                  <td className="p-3 font-medium">{tool.toolName}</td>
                                  <td className="p-3">
                                    <Badge variant={tool.completed ? "default" : "secondary"} className="text-xs">
                                      {tool.completed ? "Completed" : "In Progress"}
                                    </Badge>
                                  </td>
                                  <td className="p-3">
                                    {tool.completed ? (
                                      <span className={getScoreColor(tool.latestScore)}>{tool.latestScore}%</span>
                                    ) : (
                                      <span className="text-gray-600">In Progress</span>
                                    )}
                                  </td>
                                  <td className="p-3">{tool.attemptCount}</td>
                                  <td className="p-3">
                                    {tool.lastAttempt ? new Date(tool.lastAttempt).toLocaleDateString() : 'Never'}
                                  </td>
                                  <td className="p-3">
                                    {tool.completed && getTrendIcon(tool.trend)}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {comparisonData.toolToTool.map((tool, index) => (
                            <div key={tool.toolName} className="border rounded-lg p-4">
                              <div className="flex items-center justify-between mb-3">
                                <h3 className="font-semibold text-foreground">{tool.toolName}</h3>
                                <div className="flex items-center gap-2">
                                  <Badge variant={tool.completed ? "default" : "secondary"}>
                                    {tool.completed ? "Completed" : "In Progress"}
                                  </Badge>
                                  {tool.completed && (
                                    <Badge className={getScoreBadgeColor(tool.latestScore)}>
                                      {tool.latestScore}%
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                <div>
                                  <span className="text-muted-foreground">Attempts:</span>
                                  <span className="ml-2 font-medium">{tool.attemptCount}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Last Activity:</span>
                                  <span className="ml-2 font-medium">
                                    {tool.lastAttempt ? new Date(tool.lastAttempt).toLocaleDateString() : 'Never'}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Progress:</span>
                                  <span className="ml-2 font-medium">
                                    {tool.completed ? '100%' : `${Math.round((tool.currentQuestion / tool.totalQuestions) * 100)}%`}
                                  </span>
                                </div>
                              </div>
                              <div className="mt-3">
                                {tool.completed ? (
                                  <Progress value={tool.latestScore} className="h-2" />
                                ) : (
                                  <Progress value={(tool.currentQuestion / tool.totalQuestions) * 100} className="h-2" />
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Advanced Features Hub */}
            <TabsContent value="advanced-features" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Advanced Business Intelligence Features
                  </CardTitle>
                  <CardDescription>
                    Discover powerful tools designed to accelerate your business growth
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    
                    {/* Feature 1: Predictive Analytics */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-blue-600" />
                        </div>
                        <h3 className="font-semibold">Predictive Analytics</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        AI-powered predictions about your business performance and growth trajectory.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Score predictions: "You'll reach 85% in 2 weeks"</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Growth forecasting with timelines</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Business impact projections</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('predictive-analytics')}
                      >
                        Enable Predictions
                      </Button>
                    </div>

                    {/* Feature 2: AI-Powered Recommendations */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <Target className="w-5 h-5 text-green-600" />
                        </div>
                        <h3 className="font-semibold">Smart Learning Path</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Personalized recommendations based on your learning patterns and business needs.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Optimal learning sequence</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Best time to learn insights</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Adaptive difficulty adjustment</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('smart-learning-path')}
                      >
                        Get Recommendations
                      </Button>
                    </div>

                    {/* Feature 3: Advanced Visualizations */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <BarChart3 className="w-5 h-5 text-purple-600" />
                        </div>
                        <h3 className="font-semibold">Advanced Charts</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Interactive visualizations that reveal hidden patterns in your business data.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Heat maps for strength analysis</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Radar charts for multi-dimensional comparison</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Interactive dashboards with drill-down</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('advanced-charts')}
                      >
                        View Advanced Charts
                      </Button>
                    </div>

                    {/* Feature 4: Deep Dive Analytics */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                          <Eye className="w-5 h-5 text-orange-600" />
                        </div>
                        <h3 className="font-semibold">Deep Analytics</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Granular analysis of your performance at question and pattern level.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Question-level performance breakdown</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Time analysis and efficiency metrics</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Pattern recognition and correlations</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('deep-analytics')}
                      >
                        Explore Deep Analytics
                      </Button>
                    </div>

                    {/* Feature 5: Comparative Analytics */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                          <Award className="w-5 h-5 text-red-600" />
                        </div>
                        <h3 className="font-semibold">Peer Comparison</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Compare your performance against similar businesses and industry standards.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Peer benchmarking by business size</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Industry-specific comparisons</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Geographic and demographic analysis</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('peer-comparison')}
                      >
                        Compare with Peers
                      </Button>
                    </div>

                    {/* Feature 6: Actionable Business Insights */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                          <Zap className="w-5 h-5 text-yellow-600" />
                        </div>
                        <h3 className="font-semibold">Business Insights</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Concrete, actionable insights that directly impact your bottom line.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>ROI calculations for improvements</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Priority matrix for maximum impact</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Resource allocation recommendations</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('business-insights')}
                      >
                        Get Business Insights
                      </Button>
                    </div>

                    {/* Feature 7: Goal Setting & Tracking */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                          <Target className="w-5 h-5 text-indigo-600" />
                        </div>
                        <h3 className="font-semibold">Smart Goals</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Intelligent goal setting with automated tracking and milestone celebrations.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>AI-suggested realistic goals</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Progress tracking with predictions</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Milestone celebrations and badges</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('smart-goals')}
                      >
                        Set Smart Goals
                      </Button>
                    </div>

                    {/* Feature 8: Gamification */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                          <Award className="w-5 h-5 text-pink-600" />
                        </div>
                        <h3 className="font-semibold">Gamification</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Make learning fun and engaging with points, badges, and challenges.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Points system for improvements</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Achievement badges and levels</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Weekly challenges and leaderboards</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('gamification')}
                      >
                        Start Gaming
                      </Button>
                    </div>

                    {/* Feature 9: Social & Collaboration */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                          <Users className="w-5 h-5 text-teal-600" />
                        </div>
                        <h3 className="font-semibold">Business Network</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Connect with other business owners and learn from their experiences.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Mentor matching system</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Group challenges and competitions</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Knowledge sharing and tips</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('business-network')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                    {/* Feature 10: Smart Notifications */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                          <Bell className="w-5 h-5 text-cyan-600" />
                        </div>
                        <h3 className="font-semibold">Smart Alerts</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Proactive notifications that keep you on track and informed.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Performance drop alerts</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Milestone achievement notifications</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Customizable alert preferences</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('smart-alerts')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                    {/* Feature 11: Personalization */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-lime-100 rounded-lg flex items-center justify-center">
                          <Settings className="w-5 h-5 text-lime-600" />
                        </div>
                        <h3 className="font-semibold">Personalization</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Customize your experience to match your learning style and preferences.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Custom dashboard layouts</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Saved views and bookmarks</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Personalized learning paths</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('personalization')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                    {/* Feature 12: Advanced Data Processing */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Database className="w-5 h-5 text-gray-600" />
                        </div>
                        <h3 className="font-semibold">Data Integration</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Seamless integration with your existing business tools and systems.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Real-time data synchronization</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Offline mode for continuous learning</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Export to PDF, Excel, presentations</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('data-integration')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                    {/* Feature 13: Mobile Optimization */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                          <Smartphone className="w-5 h-5 text-emerald-600" />
                        </div>
                        <h3 className="font-semibold">Mobile Experience</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Full functionality optimized for mobile devices and touch interactions.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Progressive web app functionality</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Touch-optimized navigation</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Push notifications on mobile</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('mobile-optimization')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                    {/* Feature 14: Advanced UI/UX */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
                          <Palette className="w-5 h-5 text-violet-600" />
                        </div>
                        <h3 className="font-semibold">Custom Themes</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Personalize your interface with custom themes and accessibility options.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Dark/light mode with auto-switching</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Custom color schemes</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Accessibility features and support</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('custom-themes')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                    {/* Feature 15: Interactive Elements */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center">
                          <MousePointer className="w-5 h-5 text-rose-600" />
                        </div>
                        <h3 className="font-semibold">Interactive Features</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Rich interactive elements that make data exploration intuitive and engaging.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Hover details and rich tooltips</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Click-to-drill data exploration</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Drag & drop dashboard customization</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('interactive-features')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                    {/* Feature 16: Strategic Planning */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                          <Map className="w-5 h-5 text-amber-600" />
                        </div>
                        <h3 className="font-semibold">Strategic Planning</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Long-term business planning with actionable roadmaps and market insights.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>90-day business roadmaps</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Resource planning and allocation</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Market trends and competitive analysis</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('strategic-planning')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                    {/* Feature 17: Performance Optimization */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center">
                          <Gauge className="w-5 h-5 text-sky-600" />
                        </div>
                        <h3 className="font-semibold">Performance Optimization</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Continuous optimization of your learning and business performance.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>A/B testing for improvement strategies</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Performance tracking over time</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Efficiency metrics and optimization tips</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('performance-optimization')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                    {/* Feature 18: Intelligent Automation */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                          <Bot className="w-5 h-5 text-slate-600" />
                        </div>
                        <h3 className="font-semibold">Smart Automation</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Intelligent automation that handles routine tasks and optimizes your workflow.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Auto-scheduling of learning sessions</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Smart reminders and notifications</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Automated report generation</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('smart-automation')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                    {/* Feature 19: Machine Learning */}
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-fuchsia-100 rounded-lg flex items-center justify-center">
                          <Brain className="w-5 h-5 text-fuchsia-600" />
                        </div>
                        <h3 className="font-semibold">Machine Learning</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Advanced AI that learns from your behavior and adapts to your needs.
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Pattern recognition and insights</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Predictive modeling for performance</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Personalized learning adaptation</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleFeatureClick('machine-learning')}
                        
                      >
                        Configure Alerts
                      </Button>
                    </div>

                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Feature Explorer */}
            <TabsContent value="feature-explorer" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Feature Explorer
                  </CardTitle>
                  <CardDescription>
                    Understand how each feature can transform your business
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    
                    {/* How Features Help Your Business */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4">How These Features Transform Your Business</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">1</div>
                            <div>
                              <h4 className="font-semibold">Accelerate Growth</h4>
                              <p className="text-sm text-muted-foreground">Predictive analytics and smart recommendations help you focus on high-impact areas, potentially doubling your improvement rate.</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>
                            <div>
                              <h4 className="font-semibold">Save Time & Money</h4>
                              <p className="text-sm text-muted-foreground">Automated insights and optimized learning paths can save 10+ hours per week and identify $50K+ in missed opportunities.</p>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>
                            <div>
                              <h4 className="font-semibold">Stay Competitive</h4>
                              <p className="text-sm text-muted-foreground">Peer benchmarking and industry analysis ensure you're not falling behind and identify competitive advantages.</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">4</div>
                            <div>
                              <h4 className="font-semibold">Build Confidence</h4>
                              <p className="text-sm text-muted-foreground">Gamification and achievement tracking provide motivation and proof of progress, building confidence in your decisions.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Feature Categories */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* Analytics & Intelligence */}
                      <div className="border rounded-lg p-4">
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <BarChart3 className="w-4 h-4" />
                          Analytics & Intelligence
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>Predictive Analytics</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span>Deep Dive Analytics</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>Comparative Analytics</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            <span>Machine Learning</span>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-3">
                          Transform raw data into actionable business intelligence
                        </p>
                      </div>

                      {/* User Experience */}
                      <div className="border rounded-lg p-4">
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <User className="w-4 h-4" />
                          User Experience
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>Gamification</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span>Personalization</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>Smart Notifications</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            <span>Interactive Elements</span>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-3">
                          Make learning engaging and personalized
                        </p>
                      </div>

                      {/* Business Growth */}
                      <div className="border rounded-lg p-4">
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          Business Growth
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>Strategic Planning</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span>Performance Optimization</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>Goal Setting & Tracking</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            <span>Business Insights</span>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-3">
                          Drive measurable business outcomes
                        </p>
                      </div>

                    </div>

                    {/* Implementation Roadmap */}
                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold mb-4">Implementation Roadmap</h4>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
                          <div className="flex-1">
                            <h5 className="font-medium">Week 1-2: Core Analytics</h5>
                            <p className="text-sm text-muted-foreground">Start with predictive analytics, deep dive analytics, and basic visualizations</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
                          <div className="flex-1">
                            <h5 className="font-medium">Week 3-4: User Experience</h5>
                            <p className="text-sm text-muted-foreground">Add gamification, personalization, and smart notifications</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
                          <div className="flex-1">
                            <h5 className="font-medium">Week 5-6: Business Intelligence</h5>
                            <p className="text-sm text-muted-foreground">Implement strategic planning, goal tracking, and business insights</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">4</div>
                          <div className="flex-1">
                            <h5 className="font-medium">Week 7-8: Advanced Features</h5>
                            <p className="text-sm text-muted-foreground">Add machine learning, automation, and social features</p>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Industry Benchmarks */}
            <TabsContent value="industry-benchmarks" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Industry Benchmarks
                  </CardTitle>
                  <CardDescription>
                    Compare your performance against industry standards
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <RefreshCw className="w-6 h-6 animate-spin" />
                      <span className="ml-2">Loading benchmark data...</span>
                    </div>
                  ) : comparisonData.benchmarks.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <Award className="w-16 h-16 mx-auto mb-6 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">No Benchmark Data Available</h3>
                      <p className="mb-4">Complete diagnostics to see how you compare against industry standards.</p>
                      <div className="flex gap-3 justify-center">
                        <Button onClick={onExploreTools} variant="default">
                          Take Diagnostics
                        </Button>
                        <Button onClick={onDashboard} variant="outline">
                          Go to Dashboard
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {comparisonData.benchmarks.map((benchmark) => (
                        <div key={benchmark.toolName} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="font-semibold text-foreground">{benchmark.toolName}</h3>
                              <p className="text-sm text-muted-foreground">{benchmark.category} Category</p>
                            </div>
                            <Badge className={getScoreBadgeColor(benchmark.userScore)}>
                              Your Score: {benchmark.userScore}%
                            </Badge>
                          </div>
                          
                          {/* Multiple Attempts Progress */}
                          {benchmark.attempts && benchmark.attempts.length > 1 && (
                            <div className="mb-4">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-muted-foreground">Attempt Progress</span>
                                <span className="text-xs text-muted-foreground">{benchmark.attempts.length} attempts</span>
                              </div>
                              <div className="flex gap-1 h-3">
                                {benchmark.attempts.map((attempt, index) => (
                                  <div
                                    key={index}
                                    className={`h-3 rounded transition-all duration-300 ${
                                      attempt.score >= 80 ? 'bg-green-500' :
                                      attempt.score >= 60 ? 'bg-yellow-500' :
                                      attempt.score >= 40 ? 'bg-orange-500' : 'bg-red-500'
                                    }`}
                                    style={{ 
                                      width: `${(attempt.score / benchmark.topPerformers) * 100}%`,
                                      minWidth: '8px'
                                    }}
                                    title={`Attempt ${index + 1}: ${attempt.score}%`}
                                  />
                                ))}
                              </div>
                              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                                <span>First: {benchmark.attempts[0]?.score || 0}%</span>
                                <span>Latest: {benchmark.userScore}%</span>
                              </div>
                            </div>
                          )}
                          
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Your Performance</span>
                              <div className="flex items-center gap-2">
                                <Progress 
                                  value={benchmark.userScore} 
                                  className="w-24 h-2"
                                  style={{
                                    '--progress-background': benchmark.userScore >= 80 ? '#22c55e' :
                                                           benchmark.userScore >= 60 ? '#eab308' :
                                                           benchmark.userScore >= 40 ? '#f97316' : '#ef4444'
                                  } as React.CSSProperties
                                }
                                />
                                <span className="text-sm font-medium">{benchmark.userScore}%</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Industry Average</span>
                              <div className="flex items-center gap-2">
                                <Progress value={benchmark.industryAvg} className="w-24 h-2 bg-blue-200" />
                                <span className="text-sm font-medium">{benchmark.industryAvg}%</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Top Performers</span>
                              <div className="flex items-center gap-2">
                                <Progress value={benchmark.topPerformers} className="w-24 h-2 bg-green-200" />
                                <span className="text-sm font-medium">{benchmark.topPerformers}%</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                            <p className="text-sm text-muted-foreground">
                              {getBenchmarkFeedback(benchmark)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}

        {/* Business Coach Booking Modal */}
        <Dialog open={coachModalOpen} onOpenChange={setCoachModalOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Book Business Consultation</DialogTitle>
              <DialogDescription>
                Schedule a personalized consultation with our business experts
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Enter your full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="Enter your email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="business">Business Name</Label>
                <Input id="business" placeholder="Enter your business name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="Enter your phone number" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Preferred Date</Label>
                <Input id="date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Preferred Time</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="9am">9:00 AM</SelectItem>
                    <SelectItem value="10am">10:00 AM</SelectItem>
                    <SelectItem value="11am">11:00 AM</SelectItem>
                    <SelectItem value="2pm">2:00 PM</SelectItem>
                    <SelectItem value="3pm">3:00 PM</SelectItem>
                    <SelectItem value="4pm">4:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="focus">Focus Areas</Label>
                <Textarea 
                  id="focus" 
                  placeholder="What specific areas would you like to discuss? (e.g., marketing, operations, growth)"
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCoachModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                alert('Consultation request submitted! We will contact you within 24 hours.')
                setCoachModalOpen(false)
              }}>
                Book Consultation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}

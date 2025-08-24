"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ChevronLeft, X as CloseIcon, ChevronDown, RefreshCw, Target, TrendingUp, BarChart3, Play, Download, Share2, AlertTriangle, Zap, Activity, CheckCircle, Clock, Eye, ArrowRight, FileText, ExternalLink } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Switch } from "@/components/ui/switch"
import { 
  getDashboardData, 
  getDashboardMetrics, 
  getPhaseData, 
  getAllDiagnosticProgress,
  getReports,
  getUserData,
  formatTimestamp,
  formatLastActive,
  saveDiagnosticProgress,
  markReportDownloaded,
  clearDiagnosticProgress,
  getDiagnosticInsights,
  getDiagnosticTimeline,
  getDiagnosticComparison,
  type DiagnosticProgress
} from "@/lib/dashboard-tracking"
import { getActivities, clearActivities, createBackupBeforeReset, clearAllBackups } from "@/lib/activity-manager"
import ConfirmDialog from "@/components/confirm-dialog"
import { ExportResetDialog } from "@/components/export-reset-dialog"
import { RestoreDialog } from "@/components/restore-dialog"
import { useActivities } from "@/hooks/use-activities"
import SharedNavigation from "@/components/shared-navigation"

interface DashboardProps {
  onBack: () => void
  onLogoClick: () => void
  navigateToView: (view: any) => void
  onDashboard: () => void
  onExploreTools: () => void
  onSignUp: () => void
}

export default function Dashboard({ onBack, onLogoClick, navigateToView, onDashboard, onExploreTools, onSignUp }: DashboardProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [dialogOpen, setDialogOpen] = useState<string | null>(null)
  const [showAllTools, setShowAllTools] = useState(true)
  const [showReportModal, setShowReportModal] = useState(false)
  const [selectedReport, setSelectedReport] = useState<any>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const [dashboardData, setDashboardData] = useState(getDashboardData())
  const [metrics, setMetrics] = useState(getDashboardMetrics())
  const activities = useActivities(undefined) // Get all activities, not just recent ones
  const [phaseData, setPhaseData] = useState(getPhaseData())
  const [diagnosticProgress, setDiagnosticProgress] = useState(getAllDiagnosticProgress())
  const [reports, setReports] = useState(getReports())
  const [userData, setUserData] = useState(getUserData())
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const [showGuidedExperience, setShowGuidedExperience] = useState(false)
  const [guidedTarget, setGuidedTarget] = useState<string>('')

  // Refresh dashboard data
  useEffect(() => {
    const refreshData = () => {
      const newData = getDashboardData()
      const newMetrics = getDashboardMetrics()
      const newActivities = getActivities()
      const newPhaseData = getPhaseData()
      const newDiagnosticProgress = getAllDiagnosticProgress()
      const newReports = getReports()
      const newUserData = getUserData()
      
      console.log(`🔄 Dashboard refresh - Activities: ${newActivities.length}, Diagnostics: ${newDiagnosticProgress.length}, Completed: ${newDiagnosticProgress.filter(d => d.completed).length}`)
      console.log(`🔍 Phase data:`, newPhaseData)
      
      setDashboardData(newData)
      setMetrics(newMetrics)

      setPhaseData(newPhaseData)
      setDiagnosticProgress(newDiagnosticProgress)
      setReports(newReports)
      setUserData(newUserData)
    }

    refreshData()
    
    // Refresh data every 2 seconds for more responsive updates
    const interval = setInterval(refreshData, 2000)
    
    return () => clearInterval(interval)
  }, [])

  // Close mobile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Handle phase test navigation
  const handlePhaseTest = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }
    // Set a flag to indicate user is coming from dashboard for guided experience
    sessionStorage.setItem('dashboard_guided_navigation', 'phase_assessment')
    navigateToView("tools")
  }

  // Handle business health overview navigation
  const handleBusinessHealthNavigation = (toolName: string) => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }
    // Set a flag to indicate user is coming from dashboard for guided experience
    sessionStorage.setItem('dashboard_guided_navigation', `business_health_${toolName}`)
    navigateToView("tools")
  }

  // Handle diagnostic navigation with resume functionality
  const [retakeDialog, setRetakeDialog] = useState<{ open: boolean; toolName: string | null }>({ open: false, toolName: null })
  const [exportDialogOpen, setExportDialogOpen] = useState(false)
  const [restoreDialogOpen, setRestoreDialogOpen] = useState(false)
  const [selectedAttempts, setSelectedAttempts] = useState<{ [key: string]: number }>({})



  const handleDiagnosticStart = (toolName: string) => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }
    
    const progress = diagnosticProgress.find(d => d.toolName === toolName)
    
    if (progress && !progress.completed) {
      // Resume from where user left off
      navigateToView("diagnostic")
    } else if (progress && progress.completed) {
      setRetakeDialog({ open: true, toolName })
    } else {
      // Start new diagnostic with guided experience
      // Set a flag to indicate user is coming from dashboard for guided experience
      console.log(`🎯 Setting guided navigation for progress overview: progress_overview_${toolName}`)
      sessionStorage.setItem('dashboard_guided_navigation', `progress_overview_${toolName}`)
      onExploreTools()
    }
  }

  // Handle viewing results for completed diagnostics
  const handleViewResults = (toolName: string) => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }
    
    // Find the diagnostic progress data
    console.log(`🔍 Looking for tool: "${toolName}"`)
    console.log(`🔍 Available diagnostics:`, diagnosticProgress.map(d => ({ name: d.toolName, completed: d.completed, latestScore: d.latestScore, attemptCount: d.attemptCount })))
    
    const progress = diagnosticProgress.find(d => d.toolName === toolName)
    if (progress && progress.completed) {
      console.log(`📊 View Results - Tool: ${progress.toolName}, Score: ${progress.latestScore}, Attempts: ${progress.attemptCount}`)
      // Store the data in sessionStorage so the partial report can access it
      sessionStorage.setItem('dashboard_view_results', JSON.stringify({
        toolName: progress.toolName,
        score: progress.latestScore,
        answers: progress.attempts && progress.attempts.length > 0 ? progress.attempts[progress.attempts.length - 1].answers : [],
        attemptCount: progress.attemptCount
      }))
    } else {
      console.log(`❌ No progress found for tool: ${toolName}`)
    }
    
    navigateToView("partial-report")
  }

  // Get attempt information for display
  const getAttemptInfo = (diagnostic: DiagnosticProgress) => {
    if (diagnostic.attemptCount > 1 && diagnostic.attempts && diagnostic.attempts.length > 0) {
      const attempts = diagnostic.attempts.sort((a: any, b: any) => a.completedAt - b.completedAt)
      const bestScore = Math.max(...attempts.map((a: any) => a.score || 0))
      const averageScore = Math.round(attempts.reduce((sum: number, a: any) => sum + (a.score || 0), 0) / diagnostic.attemptCount)
      const latestAttempt = attempts[attempts.length - 1]
      const firstAttempt = attempts[0]
      const overallImprovement = latestAttempt.score - firstAttempt.score
      
      return {
        attemptCount: diagnostic.attemptCount,
        bestScore,
        averageScore,
        latestScore: diagnostic.latestScore,
        overallImprovement,
        firstAttemptDate: new Date(firstAttempt.completedAt).toLocaleDateString(),
        latestAttemptDate: new Date(latestAttempt.completedAt).toLocaleDateString(),
        timeline: attempts.map((a: any) => ({
          attemptNumber: a.attemptNumber,
          score: a.score,
          date: new Date(a.completedAt).toLocaleDateString(),
          improvement: a.improvementFromPrevious,
          trend: a.trend,
          timeSpent: a.timeSpent
        }))
      }
    }
    return null
  }

  // Handle retaking diagnostics
  const handleRetakeDiagnostic = (toolName: string) => {
    // Don't clear the diagnostic progress - preserve all attempts
    // Just set guided navigation flag to highlight the current tool
      if (typeof window !== 'undefined') {
      sessionStorage.setItem('dashboard_guided_navigation', `business_health_${toolName}`)
        window.scrollTo(0, 0)
      }
      navigateToView("tools")
  }

  // Handle report download
  const handleReportDownload = (report: any) => {
    setSelectedReport(report)
    setShowReportModal(true)
    markReportDownloaded(report.toolName)
  }

  // Handle sharing
  const handleShare = (report: any) => {
    const shareText = `Check out my ${report.toolName} diagnostic results! Score: ${report.score}%`
    const shareUrl = window.location.origin
    
    if (navigator.share) {
      navigator.share({
        title: `${report.toolName} Diagnostic Results`,
        text: shareText,
        url: shareUrl
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)
      alert('Share link copied to clipboard!')
    }
  }

  // Handle single report download
  const handleDownloadReport = async (report: any) => {
    setIsDownloading(true)
    try {
      // Validate that we have the required data
      if (!report.answers || !Array.isArray(report.answers) || report.answers.length === 0) {
        throw new Error('Missing diagnostic answers. Please retake the diagnostic.')
      }

      const response = await fetch('/api/download-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          toolName: report.toolName,
          score: report.score,
          answers: report.answers,
          name: report.name || userData.name,
          email: report.email || userData.email
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate PDF')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${report.toolName.replace(/\s+/g, '-').toLowerCase()}-report.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Download failed:', error)
      alert('Failed to download report. Please try again.')
    } finally {
      setIsDownloading(false)
    }
  }

  // Handle all reports download
  const handleDownloadAllReports = async () => {
    setIsDownloading(true)
    try {
      // Get completed diagnostics with full data (including answers)
      const completedDiagnostics = diagnosticProgress.filter(d => d.completed)
      
      if (completedDiagnostics.length === 0) {
        alert('No completed diagnostics available for download.')
        return
      }

      const response = await fetch('/api/download-all-reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          reports: completedDiagnostics,
          name: userData.name || 'User'
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate ZIP')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${userData.name || 'user'}-diagnostic-reports.zip`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Download failed:', error)
      alert('Failed to download reports. Please try again.')
    } finally {
      setIsDownloading(false)
    }
  }

  // Handle reset
  const handleReset = () => {
    // Create backup before opening export dialog
    createBackupBeforeReset()
    setExportDialogOpen(true)
  }





  const footerLinks = [
    {
      id: "about-us",
      title: "About Us",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    },
    {
      id: "privacy-policy",
      title: "Privacy Policy",
      content: "NNX1™ is powered by the NNX1™ Diagnostic Engine, developed and licensed by NBLK LLC. As a product of NBLK, NNX1™ adheres to the same data handling, protection, and privacy standards outlined in the NBLK Privacy Policy.\n\nYou can review the full policy here: www.n-blk.com/privacy"
    },
    {
      id: "sitemap",
      title: "Sitemap",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium."
    },
    {
      id: "terms-of-use",
      title: "Terms of Use",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit."
    }
  ]

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-hidden">
      <SharedNavigation
        onLogoClick={onLogoClick}
        navigateToView={navigateToView}
        onDashboard={onDashboard}
        onExploreTools={onExploreTools}
        onSignUp={onSignUp}
        showDashboardButtons={true}
        onRestoreData={() => setRestoreDialogOpen(true)}
        onClearBackups={() => {
          if (confirm('Are you sure you want to clear all backup history? This action cannot be undone.')) {
            clearAllBackups()
            // Refresh the page to update the UI
            window.location.reload()
          }
        }}
        onStartFresh={handleReset}
      />

      {/* Main Content */}
      <div className="flex-1 max-w-6xl mx-auto px-8 py-8">
        {/* Phase Progress Section - Show if phase is completed */}
        {phaseData.completed && (
          <div className="mb-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold mb-2">Phase Assessment Complete</h2>
                <p className="text-blue-100">Your business is in the <strong>{phaseData.phase}</strong> phase</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{phaseData.score}%</div>
                <div className="text-blue-100 text-sm">Completion Score</div>
              </div>
            </div>
            <div className="w-full bg-blue-400/30 rounded-full h-3 mb-2">
              <div 
                className="bg-white h-3 rounded-full transition-all duration-500" 
                style={{width: `${phaseData.score}%`}}
              ></div>
            </div>
            <p className="text-blue-100 text-sm">
              Completed on {new Date(phaseData.completedAt).toLocaleDateString()}
              </p>
            </div>
        )}

        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {userData.name || "Business Owner"}!
          </h1>
          <p className="text-muted-foreground text-lg">
            Here's your personalized business diagnostic overview
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Last active: {formatLastActive(userData.lastActive)}
          </p>
          
          {/* Phase Test Prompt - Show if phase not completed */}
          {!phaseData.completed && (
            <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Take the Phase Assessment first to get personalized insights
                  </p>
                  <p className="text-xs text-muted-foreground">
                    This will help us understand your business stage and provide better recommendations
                  </p>
                </div>
                <Button 
                  onClick={handlePhaseTest}
                  size="sm"
                  className="bg-yellow-500 hover:bg-yellow-600 text-white"
                >
                  Start Phase Test
                </Button>
              </div>
            </div>
          )}
            </div>
            


        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground">Total Diagnostics</h3>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">{metrics.totalDiagnostics}</p>
            <p className="text-xs text-muted-foreground mb-3">Available assessments</p>
            <div className="flex items-center text-xs text-blue-500 cursor-pointer" onClick={onExploreTools}>
              <span>All tools ready</span>
              <div className="ml-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground">Completed</h3>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">{metrics.completed}</p>
            <p className="text-xs text-muted-foreground mb-3">
              {Math.round((metrics.completed / metrics.totalDiagnostics) * 100)}% completion rate
            </p>
            <div className="w-full bg-gray-700 rounded-full h-1">
              <div 
                className="bg-blue-500 h-1 rounded-full transition-all duration-500" 
                style={{width: `${(metrics.completed / metrics.totalDiagnostics) * 100}%`}}
              ></div>
            </div>
            </div>
            
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground">Average Score</h3>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">{metrics.averageScore}%</p>
            <p className="text-xs text-muted-foreground mb-3">
              {metrics.averageScore > 0 ? `Based on ${metrics.completed} completed` : 'No scores yet'}
            </p>
            <div className="flex items-center text-xs text-blue-500">
              <span>Performance tracking</span>
              <div className="ml-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            </div>
        </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground">Last Activity</h3>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">
              {formatLastActive(metrics.lastActivity)}
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              {activities.length > 0 ? activities[0].description : 'No recent activity'}
            </p>
            <div className="flex items-center text-xs text-blue-500 cursor-pointer" onClick={onExploreTools}>
              <span>Keep momentum going</span>
            </div>
          </div>
        </div>

        {/* Overall Statistics Section */}
        {diagnosticProgress.filter(d => d.completed).length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-green-500" />
              <h2 className="text-xl font-semibold text-foreground">Overall Statistics</h2>
            </div>
            <p className="text-muted-foreground mb-6">Summary of all your diagnostic performance across all tools.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-foreground mb-2">
                  {diagnosticProgress.filter(d => d.completed).length}
                </div>
                <div className="text-sm text-muted-foreground">Completed Diagnostics</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-6 text-center relative group">
                <div className="text-3xl font-bold text-foreground mb-2">
                  {diagnosticProgress.reduce((sum, d) => sum + (d.attemptCount || 0), 0)}
                </div>
                <div className="text-sm text-muted-foreground">Total Attempts</div>
                
                {/* Hover Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                  <div className="flex flex-col gap-1">
                    {diagnosticProgress
                      .filter(d => d.completed && d.attemptCount > 0)
                      .sort((a, b) => (b.latestCompletedAt || 0) - (a.latestCompletedAt || 0))
                      .map(diagnostic => (
                        <div key={diagnostic.toolName} className="flex justify-between gap-2">
                          <span>{diagnostic.toolName.replace(" Diagnostic", "")}:</span>
                          <span className="font-semibold">{diagnostic.attemptCount} attempt{diagnostic.attemptCount > 1 ? 's' : ''}</span>
                        </div>
                      ))}
                  </div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-foreground mb-2">
                  {Math.round(diagnosticProgress.filter(d => d.completed).reduce((sum, d) => sum + (d.latestScore || 0), 0) / diagnosticProgress.filter(d => d.completed).length)}%
                </div>
                <div className="text-sm text-muted-foreground">Average Score</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-foreground mb-2">
                  {Math.max(...diagnosticProgress.filter(d => d.completed).map(d => d.latestScore || 0))}%
                </div>
                <div className="text-sm text-muted-foreground">Best Score</div>
              </div>
            </div>
          </div>
        )}

        {/* Timeline Tracking Section */}
        {diagnosticProgress.filter(d => d.completed && d.attemptCount > 1).length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-blue-500" />
              <h2 className="text-xl font-semibold text-foreground">Progress Timeline</h2>
            </div>
            <p className="text-muted-foreground mb-6">Track your improvement over time across all diagnostics.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {diagnosticProgress
                .filter(d => d.completed && d.attemptCount > 1)
                .map(diagnostic => {
                  const timeline = getDiagnosticTimeline(diagnostic.toolName)
                  const comparison = getDiagnosticComparison(diagnostic.toolName)
                  
                  return (
                    <div key={diagnostic.toolName} className="bg-card border border-border rounded-lg p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="font-semibold text-foreground">
                          {diagnostic.toolName.replace(" Diagnostic", "")}
                        </h3>
                      </div>
                      
                      {comparison && (
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Total Attempts</span>
                            <span className="text-sm font-semibold text-foreground">{comparison.totalAttempts}</span>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">First Score</span>
                            <span className="text-sm font-semibold text-foreground">{comparison.firstScore}%</span>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Latest Score</span>
                            <span className="text-sm font-semibold text-foreground">{comparison.latestScore}%</span>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Overall Improvement</span>
                            <span className={`text-sm font-semibold ${
                              comparison.overallImprovement > 0 ? 'text-green-500' : 
                              comparison.overallImprovement < 0 ? 'text-red-500' : 'text-gray-500'
                            }`}>
                              {comparison.overallImprovement > 0 ? '+' : ''}{comparison.overallImprovement}%
                            </span>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Best Score</span>
                            <span className="text-sm font-semibold text-green-500">{comparison.bestScore}%</span>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Average Score</span>
                            <span className="text-sm font-semibold text-foreground">{comparison.averageScore}%</span>
                          </div>
                          
                          {comparison.averageTimeSpent && (
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">Avg Time</span>
                              <span className="text-sm font-semibold text-foreground">{comparison.averageTimeSpent}s</span>
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className="mt-4 pt-4 border-t border-border">
                        <h4 className="text-sm font-medium text-foreground mb-3">Attempt Timeline</h4>
                        <div className="space-y-2">
                          {timeline.map((attempt, index) => (
                            <div key={index} className="flex justify-between items-center text-xs">
                              <span className="text-muted-foreground">Attempt {attempt.attemptNumber}</span>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">{attempt.score}%</span>
                                {attempt.improvementFromPrevious !== undefined && (
                                  <span className={`px-1 py-0.5 rounded text-xs ${
                                    attempt.improvementFromPrevious > 0 ? 'bg-green-600 text-white' : 
                                    attempt.improvementFromPrevious < 0 ? 'bg-red-600 text-white' : 'bg-gray-600 text-white'
                                  }`}>
                                    {attempt.improvementFromPrevious > 0 ? '+' : ''}{attempt.improvementFromPrevious}%
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
            </div>
          </div>
        )}

        {/* Progress Overview Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
              <h2 className="text-xl font-semibold text-foreground">Progress Overview</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Show all tools</span>
              <Switch 
                checked={showAllTools} 
                onCheckedChange={setShowAllTools}
              />
            </div>
          </div>
          <p className="text-muted-foreground mb-6">Track your completion status across all diagnostics.</p>
          
          {showAllTools && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Data Hygiene Card */}
              <div className={`bg-card border border-border rounded-lg p-6 relative ${
                showGuidedExperience && guidedTarget === "Data Hygiene & Business Clarity Diagnostic" 
                  ? 'animate-pulse bg-blue-50 dark:bg-blue-900/20 shadow-lg shadow-blue-500/25 border-blue-300 dark:border-blue-700' 
                  : ''
              }`}>
                {/* Contextual Guide for Data Hygiene */}
                {showGuidedExperience && guidedTarget === "Data Hygiene & Business Clarity Diagnostic" && (
                  <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full shadow-lg animate-pulse">
                    <Target className="w-3 h-3 inline mr-1" />
                    Start Here
                  </div>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-5 h-5 text-muted-foreground" />
                  <h3 className="text-base font-medium text-foreground">Data Hygiene & Business Clarity</h3>
                </div>
                <div className="flex items-center justify-between mb-4">
                  {(() => {
                    const progress = diagnosticProgress.find(d => d.toolName === "Data Hygiene & Business Clarity Diagnostic")
                    if (!progress) {
                      return <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">Not Started</span>
                    } else if (progress.completed) {
                      const attemptInfo = getAttemptInfo(progress)
                      return (
                        <div className="flex flex-col gap-1">
                          <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">Completed</span>
                          {attemptInfo && (
                            <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                              {attemptInfo.attemptCount} attempt{attemptInfo.attemptCount > 1 ? 's' : ''} • Best: {attemptInfo.bestScore}%
                            </span>
                          )}
                        </div>
                      )
                    } else {
                      return <span className="text-xs bg-yellow-600 text-white px-2 py-1 rounded">In Progress</span>
                    }
                  })()}
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground">
                      {(() => {
                        const progress = diagnosticProgress.find(d => d.toolName === "Data Hygiene & Business Clarity Diagnostic")
                        if (!progress) return "0/10"
                        if (progress.completed) return `${progress.totalQuestions}/${progress.totalQuestions}`
                        return `${progress.currentQuestion}/${progress.totalQuestions}`
                      })()}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
                      style={{
                        width: (() => {
                          const progress = diagnosticProgress.find(d => d.toolName === "Data Hygiene & Business Clarity Diagnostic")
                          if (!progress) return '0%'
                          return `${(progress.currentQuestion / progress.totalQuestions) * 100}%`
                        })()
                      }}
                    ></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <button 
                    onClick={() => handleDiagnosticStart("Data Hygiene & Business Clarity Diagnostic")}
                    className="w-full bg-card text-card-foreground border border-border hover:bg-muted py-2 px-4 rounded text-sm font-medium"
                  >
                    {(() => {
                      const progress = diagnosticProgress.find(d => d.toolName === "Data Hygiene & Business Clarity Diagnostic")
                      if (!progress) return "Start Diagnostic"
                      if (progress.completed) return "Retake Diagnostic"
                      return "Resume Diagnostic"
                    })()}
                  </button>
                  {(() => {
                    const progress = diagnosticProgress.find(d => d.toolName === "Data Hygiene & Business Clarity Diagnostic")
                    if (progress && progress.completed) {
                      return (
                        <button 
                          onClick={() => handleViewResults("Data Hygiene & Business Clarity Diagnostic")}
                          className="w-full bg-blue-500 text-white hover:bg-blue-600 py-2 px-4 rounded text-sm font-medium"
                        >
                          View Results
                        </button>
                      )
                    }
                    return null
                  })()}
                </div>
              </div>

              {/* Marketing Card */}
              <div className={`bg-card border border-border rounded-lg p-6 relative ${
                showGuidedExperience && guidedTarget === "Marketing Effectiveness Diagnostic" 
                  ? 'animate-pulse bg-blue-50 dark:bg-blue-900/20 shadow-lg shadow-blue-500/25 border-blue-300 dark:border-blue-700' 
                  : ''
              }`}>
                {/* Contextual Guide for Marketing */}
                {showGuidedExperience && guidedTarget === "Marketing Effectiveness Diagnostic" && (
                  <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full shadow-lg animate-pulse">
                    <Target className="w-3 h-3 inline mr-1" />
                    Start Here
                  </div>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="w-5 h-5 text-muted-foreground" />
                  <h3 className="text-base font-medium text-foreground">Marketing Effectiveness</h3>
                </div>
                <div className="flex items-center justify-between mb-4">
                  {(() => {
                    const progress = diagnosticProgress.find(d => d.toolName === "Marketing Effectiveness Diagnostic")
                    if (!progress) {
                      return <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">Not Started</span>
                    } else if (progress.completed) {
                      const attemptInfo = getAttemptInfo(progress)
                      return (
                        <div className="flex flex-col gap-1">
                          <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">Completed</span>
                          {attemptInfo && (
                            <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                              {attemptInfo.attemptCount} attempt{attemptInfo.attemptCount > 1 ? 's' : ''} • Best: {attemptInfo.bestScore}%
                            </span>
                          )}
                        </div>
                      )
                    } else {
                      return <span className="text-xs bg-yellow-600 text-white px-2 py-1 rounded">In Progress</span>
                    }
                  })()}
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground">
                      {(() => {
                        const progress = diagnosticProgress.find(d => d.toolName === "Marketing Effectiveness Diagnostic")
                        if (!progress) return "0/10"
                        if (progress.completed) return `${progress.totalQuestions}/${progress.totalQuestions}`
                        return `${progress.currentQuestion}/${progress.totalQuestions}`
                      })()}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
                      style={{
                        width: (() => {
                          const progress = diagnosticProgress.find(d => d.toolName === "Marketing Effectiveness Diagnostic")
                          if (!progress) return '0%'
                          return `${(progress.currentQuestion / progress.totalQuestions) * 100}%`
                        })()
                      }}
                    ></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <button 
                    onClick={() => handleDiagnosticStart("Marketing Effectiveness Diagnostic")}
                    className="w-full bg-card text-card-foreground border border-border hover:bg-muted py-2 px-4 rounded text-sm font-medium"
                  >
                    {(() => {
                      const progress = diagnosticProgress.find(d => d.toolName === "Marketing Effectiveness Diagnostic")
                      if (!progress) return "Start Diagnostic"
                      if (progress.completed) return "Retake Diagnostic"
                      return "Resume Diagnostic"
                    })()}
                  </button>
                  {(() => {
                    const progress = diagnosticProgress.find(d => d.toolName === "Marketing Effectiveness Diagnostic")
                    if (progress && progress.completed) {
                      return (
                        <button 
                          onClick={() => handleViewResults("Marketing Effectiveness Diagnostic")}
                          className="w-full bg-blue-500 text-white hover:bg-blue-600 py-2 px-4 rounded text-sm font-medium"
                        >
                          View Results
                        </button>
                      )
                    }
                    return null
                  })()}
                </div>
              </div>

              {/* Cash Flow Card */}
              <div className={`bg-card border border-border rounded-lg p-6 relative ${
                showGuidedExperience && guidedTarget === "Cash Flow & Financial Clarity Diagnostic" 
                  ? 'animate-pulse bg-blue-50 dark:bg-blue-900/20 shadow-lg shadow-blue-500/25 border-blue-300 dark:border-blue-700' 
                  : ''
              }`}>
                {/* Contextual Guide for Cash Flow */}
                {showGuidedExperience && guidedTarget === "Cash Flow & Financial Clarity Diagnostic" && (
                  <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full shadow-lg animate-pulse">
                    <Target className="w-3 h-3 inline mr-1" />
                    Start Here
                  </div>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 className="w-5 h-5 text-muted-foreground" />
                  <h3 className="text-base font-medium text-foreground">Cash Flow & Financial Clarity</h3>
                </div>
                <div className="flex items-center justify-between mb-4">
                  {(() => {
                    const progress = diagnosticProgress.find(d => d.toolName === "Cash Flow & Financial Clarity Diagnostic")
                    if (!progress) {
                      return <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">Not Started</span>
                    } else if (progress.completed) {
                      const attemptInfo = getAttemptInfo(progress)
                      return (
                        <div className="flex flex-col gap-1">
                          <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">Completed</span>
                          {attemptInfo && (
                            <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                              {attemptInfo.attemptCount} attempt{attemptInfo.attemptCount > 1 ? 's' : ''} • Best: {attemptInfo.bestScore}%
                            </span>
                          )}
                        </div>
                      )
                    } else {
                      return <span className="text-xs bg-yellow-600 text-white px-2 py-1 rounded">In Progress</span>
                    }
                  })()}
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground">
                      {(() => {
                        const progress = diagnosticProgress.find(d => d.toolName === "Cash Flow & Financial Clarity Diagnostic")
                        if (!progress) return "0/10"
                        if (progress.completed) return `${progress.totalQuestions}/${progress.totalQuestions}`
                        return `${progress.currentQuestion}/${progress.totalQuestions}`
                      })()}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
                      style={{
                        width: (() => {
                          const progress = diagnosticProgress.find(d => d.toolName === "Cash Flow & Financial Clarity Diagnostic")
                          if (!progress) return '0%'
                          return `${(progress.currentQuestion / progress.totalQuestions) * 100}%`
                        })()
                      }}
                    ></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <button 
                    onClick={() => handleDiagnosticStart("Cash Flow & Financial Clarity Diagnostic")}
                    className="w-full bg-card text-card-foreground border border-border hover:bg-muted py-2 px-4 rounded text-sm font-medium"
                  >
                    {(() => {
                      const progress = diagnosticProgress.find(d => d.toolName === "Cash Flow & Financial Clarity Diagnostic")
                      if (!progress) return "Start Diagnostic"
                      if (progress.completed) return "Retake Diagnostic"
                      return "Resume Diagnostic"
                    })()}
                  </button>
                  {(() => {
                    const progress = diagnosticProgress.find(d => d.toolName === "Cash Flow & Financial Clarity Diagnostic")
                    if (progress && progress.completed) {
                      return (
                        <button 
                          onClick={() => handleViewResults("Cash Flow & Financial Clarity Diagnostic")}
                          className="w-full bg-blue-500 text-white hover:bg-blue-600 py-2 px-4 rounded text-sm font-medium"
                        >
                          View Results
                        </button>
                      )
                    }
                    return null
                  })()}
                </div>
              </div>

              {/* Operational Efficiency Card */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-5 h-5 bg-muted rounded-full"></div>
                  <h3 className="text-base font-medium text-foreground">Operational Efficiency</h3>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">Coming Soon</span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground">0/10</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-muted-foreground h-2 rounded-full" style={{width: '0%'}}></div>
                  </div>
                </div>
                <button 
                  disabled
                  className="w-full bg-muted text-muted-foreground py-2 px-4 rounded text-sm font-medium cursor-not-allowed"
                >
                  Coming Soon
                </button>
              </div>

              {/* Customer Retention Card */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-5 h-5 bg-muted rounded-full"></div>
                  <h3 className="text-base font-medium text-foreground">Customer Retention & Growth</h3>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">Coming Soon</span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground">0/10</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-muted-foreground h-2 rounded-full" style={{width: '0%'}}></div>
                  </div>
                </div>
                <button 
                  disabled
                  className="w-full bg-muted text-muted-foreground py-2 px-4 rounded text-sm font-medium cursor-not-allowed"
                >
                  Coming Soon
                </button>
              </div>

              {/* Team Support Card */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-5 h-5 bg-muted rounded-full"></div>
                  <h3 className="text-base font-medium text-foreground">Support & Grow Your Team</h3>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">Coming Soon</span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground">0/10</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-muted-foreground h-2 rounded-full" style={{width: '0%'}}></div>
                  </div>
                </div>
                <button 
                  disabled
                  className="w-full bg-muted text-muted-foreground py-2 px-4 rounded text-sm font-medium cursor-not-allowed"
                >
                  Coming Soon
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Business Health Overview Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-blue-500" />
            <h2 className="text-2xl font-bold text-foreground">Business Health Overview</h2>
          </div>
          <p className="text-muted-foreground mb-6">Key areas to focus on for business growth</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Data Hygiene & Business Clarity */}
            <div className={`bg-card border border-border rounded-lg p-6 relative flex flex-col ${
              showGuidedExperience && guidedTarget === "Data Hygiene & Business Clarity Diagnostic" 
                ? 'animate-pulse bg-blue-50 dark:bg-blue-900/20 shadow-lg shadow-blue-500/25 border-blue-300 dark:border-blue-700' 
                : ''
            }`}>
              {/* Contextual Guide for Data Hygiene Business Health */}
              {showGuidedExperience && guidedTarget === "Data Hygiene & Business Clarity Diagnostic" && (
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full shadow-lg animate-pulse">
                  <Target className="w-3 h-3 inline mr-1" />
                  Start Here
                </div>
              )}
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-5 h-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold text-foreground">Data Hygiene & Business Clarity</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">Organize and optimize your business data</p>
              
              <div className="space-y-3 mb-6 flex-grow">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Data Organization</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Foundation</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Business Processes</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Efficiency</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-foreground">System Integration</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Optimization</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Data Security</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Protection</span>
                </div>
              </div>
              
              <button 
                onClick={() => handleBusinessHealthNavigation("Data Hygiene & Business Clarity Diagnostic")}
                className="w-full bg-gray-800 text-white hover:bg-gray-700 py-2 px-4 rounded text-sm font-medium mt-auto"
              >
                Assess Data Health
              </button>
            </div>

            {/* Marketing Effectiveness */}
            <div className={`bg-card border border-border rounded-lg p-6 relative flex flex-col ${
              showGuidedExperience && guidedTarget === "Marketing Effectiveness Diagnostic" 
                ? 'animate-pulse bg-blue-50 dark:bg-blue-900/20 shadow-lg shadow-blue-500/25 border-blue-300 dark:border-blue-700' 
                : ''
            }`}>
              {/* Contextual Guide for Marketing Business Health */}
              {showGuidedExperience && guidedTarget === "Marketing Effectiveness Diagnostic" && (
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full shadow-lg animate-pulse">
                  <Target className="w-3 h-3 inline mr-1" />
                  Start Here
                </div>
              )}
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-5 h-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold text-foreground">Marketing Effectiveness</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">Essential marketing practices for business success</p>
              
              <div className="space-y-3 mb-6 flex-grow">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Target Audience</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Critical</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Brand Consistency</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Important</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Customer Feedback</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Essential</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-foreground">ROI Tracking</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Key Metric</span>
                </div>
              </div>
              
              <button 
                onClick={() => handleBusinessHealthNavigation("Marketing Effectiveness Diagnostic")}
                className="w-full bg-gray-800 text-white hover:bg-gray-700 py-2 px-4 rounded text-sm font-medium mt-auto"
              >
                Assess Marketing Health
              </button>
            </div>

            {/* Cash Flow & Financial Clarity */}
            <div className={`bg-card border border-border rounded-lg p-6 relative flex flex-col ${
              showGuidedExperience && guidedTarget === "Cash Flow & Financial Clarity Diagnostic" 
                ? 'animate-pulse bg-blue-50 dark:bg-blue-900/20 shadow-lg shadow-blue-500/25 border-blue-300 dark:border-blue-700' 
                : ''
            }`}>
              {/* Contextual Guide for Cash Flow Business Health */}
              {showGuidedExperience && guidedTarget === "Cash Flow & Financial Clarity Diagnostic" && (
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full shadow-lg animate-pulse">
                  <Target className="w-3 h-3 inline mr-1" />
                  Start Here
                </div>
              )}
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="w-5 h-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold text-foreground">Cash Flow & Financial Clarity</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">Core financial practices for stability</p>
              
              <div className="space-y-3 mb-6 flex-grow">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Expense Tracking</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Foundation</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Cash Flow Forecast</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Planning</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Emergency Funds</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Security</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Profitability</span>
                  <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">Goal</span>
                </div>
              </div>
              
              <button 
                onClick={() => handleBusinessHealthNavigation("Cash Flow & Financial Clarity Diagnostic")}
                className="w-full bg-gray-800 text-white hover:bg-gray-700 py-2 px-4 rounded text-sm font-medium mt-auto"
              >
                Assess Financial Health
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="w-5 h-5 text-yellow-500" />
            <h2 className="text-xl font-semibold text-foreground">Quick Actions</h2>
          </div>
          <p className="text-muted-foreground mb-6">Get things done faster with these shortcuts.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 text-center hover:bg-card/80 transition-colors cursor-pointer flex flex-col" onClick={() => {
              if (typeof window !== 'undefined') {
                window.scrollTo(0, 0)
              }
              onExploreTools()
            }}>
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Start New Diagnostic</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">Begin a fresh assessment to track your progress.</p>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  if (typeof window !== 'undefined') {
                    window.scrollTo(0, 0)
                  }
                  onExploreTools()
                }}
                className="w-full bg-transparent border border-gray-600 text-white hover:bg-gray-600 py-2 px-4 rounded text-sm mt-auto"
              >
                Get Started
              </button>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center hover:bg-card/80 transition-colors cursor-pointer flex flex-col">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Download Reports</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">
                {diagnosticProgress.filter(d => d.completed).length > 0 
                  ? `${diagnosticProgress.filter(d => d.completed).length} diagnostic${diagnosticProgress.filter(d => d.completed).length > 1 ? 's' : ''} ready for download` 
                  : 'Complete diagnostics to download reports'}
              </p>
              <button 
                onClick={() => {
                  if (diagnosticProgress.filter(d => d.completed).length > 0) {
                    handleDownloadAllReports()
                  } else {
                    if (typeof window !== 'undefined') {
                      window.scrollTo(0, 0)
                    }
                    onExploreTools()
                  }
                }}
                disabled={isDownloading}
                className={`w-full py-2 px-4 rounded text-sm mt-auto flex items-center justify-center gap-2 ${
                  diagnosticProgress.filter(d => d.completed).length > 0 
                    ? 'bg-green-600 text-white hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed' 
                    : 'bg-gray-600 text-gray-300 cursor-not-allowed'
                }`}
              >
                <Download className="w-4 h-4" />
                {diagnosticProgress.filter(d => d.completed).length > 0 
                  ? (isDownloading ? 'Generating...' : `Download All (${diagnosticProgress.filter(d => d.completed).length})`)
                  : 'Complete First'
                }
              </button>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center hover:bg-card/80 transition-colors cursor-pointer flex flex-col">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Get Detailed Reports</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">
                {diagnosticProgress.filter(d => d.completed).length > 0 
                  ? `${diagnosticProgress.filter(d => d.completed).length} diagnostic${diagnosticProgress.filter(d => d.completed).length > 1 ? 's' : ''} ready for detailed reports` 
                  : 'Complete a diagnostic to get detailed reports'}
              </p>
              <div className="space-y-2 mt-auto">
              <button 
                onClick={() => {
                  if (diagnosticProgress.filter(d => d.completed).length > 0) {
                    // Navigate to email capture for the first completed diagnostic
                    const completedDiagnostic = diagnosticProgress.find(d => d.completed)
                    if (completedDiagnostic) {
                      // Store the diagnostic data in sessionStorage so the email capture can access it
                      sessionStorage.setItem('dashboard_email_capture', JSON.stringify({
                        toolName: completedDiagnostic.toolName,
                          score: completedDiagnostic.latestScore,
                          answers: completedDiagnostic.attempts && completedDiagnostic.attempts.length > 0 ? completedDiagnostic.attempts[completedDiagnostic.attempts.length - 1].answers : []
                      }))
                        console.log(`📧 Navigating to email capture with data: ${completedDiagnostic.toolName}, Score: ${completedDiagnostic.latestScore}`)
                      navigateToView("email-capture")
                    }
                  } else {
                    if (typeof window !== 'undefined') {
                      window.scrollTo(0, 0)
                    }
                    onExploreTools()
                  }
                }}
                  className={`w-full py-2 px-4 rounded text-sm ${
                  diagnosticProgress.filter(d => d.completed).length > 0 
                      ? 'bg-transparent border border-border text-foreground hover:bg-muted' 
                      : 'bg-muted text-muted-foreground cursor-not-allowed'
                }`}
              >
                {diagnosticProgress.filter(d => d.completed).length > 0 ? 'Get Detailed Report' : 'Complete First'}
              </button>
                
                {diagnosticProgress.filter(d => d.completed).length > 1 && (
                  <button 
                    onClick={handleDownloadAllReports}
                    disabled={isDownloading}
                    className="w-full py-2 px-4 rounded text-sm bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    {isDownloading ? 'Generating...' : `Download All (${diagnosticProgress.filter(d => d.completed).length})`}
                  </button>
                )}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center hover:bg-card/80 transition-colors cursor-pointer flex flex-col">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Share2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Share Results</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">
                {reports.length > 0 ? 'Share your progress with your team or advisors.' : 'Complete a diagnostic to share results.'}
              </p>
              <button 
                onClick={() => {
                  if (reports.length > 0) {
                    handleShare(reports[0])
                  } else {
                    if (typeof window !== 'undefined') {
                      window.scrollTo(0, 0)
                    }
                    onExploreTools()
                  }
                }}
                className={`w-full py-2 px-4 rounded text-sm mt-auto ${
                  reports.length > 0 
                    ? 'bg-transparent border border-border text-foreground hover:bg-muted' 
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                }`}
              >
                {reports.length > 0 ? 'Share Now' : 'Complete First'}
              </button>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center hover:bg-card/80 transition-colors cursor-pointer flex flex-col">
              <div className="w-12 h-12 border-2 border-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Assess Phase</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">
                {phaseData.completed ? 'Reassess your business phase for updated insights.' : 'Take the phase assessment to understand your business stage.'}
              </p>
              <button 
                onClick={handlePhaseTest}
                className="w-full bg-transparent border border-border text-foreground hover:bg-muted py-2 px-4 rounded text-sm mt-auto"
              >
                {phaseData.completed ? 'Reassess Now' : 'Assess Now'}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Insights & Recommendations */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              <h3 className="text-lg font-semibold text-foreground">Insights & Recommendations</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">Personalized insights based on your diagnostic results</p>
            
            {diagnosticProgress.filter(d => d.completed).length > 0 ? (
              <div className="space-y-4">
                {diagnosticProgress
                  .filter(d => d.completed)
                  .sort((a, b) => (b.latestCompletedAt || 0) - (a.latestCompletedAt || 0)) // Sort by most recent first
                  .slice(0, 3)
                  .map((diagnostic, index) => {
                  const timeline = getDiagnosticTimeline(diagnostic.toolName)
                  const hasMultipleAttempts = timeline.length > 1
                  
                  return (
                    <div key={index} className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-foreground">{diagnostic.toolName}</h4>
                        <span className="text-sm text-blue-500">{diagnostic.latestScore}%</span>
                      </div>
                      
                      {hasMultipleAttempts ? (
                        <div className="space-y-3">
                          {/* Attempt Selector */}
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xs font-medium text-foreground">Select Attempt:</span>
                            <div className="flex gap-1 overflow-x-auto pb-1">
                              {timeline.map((attempt, attemptIndex) => (
                                <button
                                  key={attemptIndex}
                                  onClick={() => {
                                    const newSelectedAttempts = { ...selectedAttempts }
                                    newSelectedAttempts[diagnostic.toolName] = attempt.attemptNumber
                                    setSelectedAttempts(newSelectedAttempts)
                                  }}
                                  className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${
                                    selectedAttempts[diagnostic.toolName] === attempt.attemptNumber
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-muted/80 text-muted-foreground hover:bg-muted'
                                  }`}
                                >
                                  #{attempt.attemptNumber} ({attempt.score}%)
                                </button>
                              ))}
                            </div>
                          </div>
                          
                          {/* Insights for Selected Attempt */}
                          <div className="border-t border-border/50 pt-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-medium text-foreground">
                                Attempt #{selectedAttempts[diagnostic.toolName] || timeline[timeline.length - 1].attemptNumber}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(timeline.find(a => a.attemptNumber === (selectedAttempts[diagnostic.toolName] || timeline[timeline.length - 1].attemptNumber))?.completedAt || 0).toLocaleDateString()}
                              </span>
                            </div>
                            
                                                         {(() => {
                               const selectedAttempt = timeline.find(a => a.attemptNumber === (selectedAttempts[diagnostic.toolName] || timeline[timeline.length - 1].attemptNumber))
                               const insights = selectedAttempt?.insights || []
                               
                               return insights.length > 0 ? (
                      <div className="space-y-2">
                                   {insights.map((insight: { description: string }, insightIndex: number) => (
                          <div key={insightIndex} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                       <p className="text-xs text-muted-foreground">{insight.description}</p>
                          </div>
                        ))}
                      </div>
                               ) : (
                                 <p className="text-xs text-muted-foreground">No insights available for this attempt.</p>
                               )
                             })()}
                          </div>
                        </div>
                      ) : (
                                                 // Single attempt - show insights directly
                         (() => {
                           const insights = getDiagnosticInsights(diagnostic.toolName)
                           return insights && insights.length > 0 ? (
                             <div className="space-y-2">
                               {insights.map((insight: { description: string }, insightIndex: number) => (
                                 <div key={insightIndex} className="flex items-start gap-2">
                                   <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                   <p className="text-sm text-muted-foreground">{insight.description}</p>
                                 </div>
                               ))}
                             </div>
                           ) : (
                             <p className="text-sm text-muted-foreground">No insights available for this diagnostic.</p>
                           )
                         })()
                      )}
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-6 h-6 bg-white rounded-sm"></div>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Get Started</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Complete your first diagnostic to see your progress and insights.
                </p>
                <button onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.scrollTo(0, 0)
                  }
                  onExploreTools()
                }} className="bg-foreground text-background hover:bg-foreground/90 py-2 px-4 rounded text-sm font-medium">
                  Start Diagnostic
                </button>
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">Your latest diagnostic activities and progress</p>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {activities.length > 0 ? (
                <div className="space-y-4">
                  {/* Activity Summary */}
                  <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                    <span className="text-sm font-medium text-foreground">Total Activities</span>
                    <span className="text-sm font-semibold text-foreground">{activities.length}</span>
                  </div>
                  
                  {/* Activity Timeline */}
                  <div className="space-y-3">
                    {activities.map((activity) => (
                      <div key={activity.id} className="border border-border rounded-lg p-4 hover:bg-muted/20 transition-colors">
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'phase_started' ? 'bg-purple-400' :
                      activity.type === 'phase_completed' ? 'bg-purple-500' :
                      activity.type === 'diagnostic_started' ? 'bg-blue-400' :
                      activity.type === 'diagnostic_completed' ? 'bg-green-500' :
                      activity.type === 'report_viewed' ? 'bg-blue-400' :
                            activity.type === 'report_sent' ? 'bg-blue-500' :
                      'bg-blue-500'
                    }`}>
                            {activity.type === 'phase_started' || activity.type === 'phase_completed' ? (
                        <Target className="w-4 h-4 text-white" />
                      ) : activity.type === 'diagnostic_started' ? (
                        <Play className="w-4 h-4 text-white" />
                      ) : activity.type === 'diagnostic_completed' ? (
                        <CheckCircle className="w-4 h-4 text-white" />
                      ) : activity.type === 'report_viewed' ? (
                        <Eye className="w-4 h-4 text-white" />
                            ) : activity.type === 'report_sent' ? (
                              <FileText className="w-4 h-4 text-white" />
                      ) : (
                        <Play className="w-4 h-4 text-white" />
                      )}
                    </div>
                          
                    <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-sm font-medium text-foreground">{activity.description}</p>
                              <span className="text-xs text-muted-foreground">{formatTimestamp(activity.timestamp)}</span>
                            </div>
                            
                            <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">
                        {activity.type === 'diagnostic_completed' && activity.score ? `Scored ${activity.score}%` :
                         activity.type === 'phase_completed' && activity.score ? `Phase: ${activity.phase} (${activity.score}%)` :
                                 activity.type === 'report_sent' ? 'Detailed report sent via email' :
                                 activity.type === 'report_viewed' ? 'Partial report viewed' :
                                 activity.type === 'diagnostic_started' ? 'Diagnostic session started' :
                                 activity.type === 'phase_started' ? 'Phase assessment started' :
                         'Activity logged'}
                      </p>
                              
                              {activity.type === 'diagnostic_completed' && activity.toolName && (
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-blue-500 font-medium">{activity.toolName}</span>
                                  {activity.score && (
                                    <span className={`text-xs px-2 py-1 rounded ${
                                      activity.score >= 80 ? 'bg-green-500/20 text-green-500' :
                                      activity.score >= 60 ? 'bg-yellow-500/20 text-yellow-500' :
                                      'bg-red-500/20 text-red-500'
                                    }`}>
                                      {activity.score}%
                                    </span>
                                  )}
                    </div>
                              )}
                    </div>
                  </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Activity className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">No activity yet</p>
                  <p className="text-xs text-muted-foreground mt-1">Start a diagnostic to see your activity here</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Attempt History Section - Full Width */}
        {diagnosticProgress.filter(d => d.completed).length > 0 && (
          <div className="mt-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-purple-500" />
                <h2 className="text-xl font-semibold text-foreground">Attempt History</h2>
              </div>
              <p className="text-muted-foreground mb-6">Complete history of all your diagnostic attempts with detailed timeline and performance metrics.</p>
              
              <div className="space-y-6">
                {diagnosticProgress
                  .filter(d => d.completed)
                  .sort((a, b) => (b.latestCompletedAt || 0) - (a.latestCompletedAt || 0)) // Sort by most recent first
                  .map(diagnostic => {
                    const timeline = getDiagnosticTimeline(diagnostic.toolName)
                    const comparison = getDiagnosticComparison(diagnostic.toolName)
                    
                    return (
                      <div key={diagnostic.toolName} className="border border-border rounded-lg p-6">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-3">
                            <h3 className="text-lg font-semibold text-foreground">
                              {diagnostic.toolName.replace(" Diagnostic", "")}
                            </h3>
                            <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                              {diagnostic.attemptCount} attempt{diagnostic.attemptCount > 1 ? 's' : ''}
                            </span>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-foreground">{diagnostic.latestScore}%</div>
                            <div className="text-sm text-muted-foreground">Latest Score</div>
                          </div>
                        </div>
                        
                        {/* 2-Column Layout */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {/* Left Column - Performance Summary */}
                          <div className="space-y-4">
                            <h4 className="font-medium text-foreground border-b border-border pb-2">Performance Summary</h4>
                            
                            {comparison ? (
                              <div className="space-y-3">
                                <div className="flex justify-between items-center p-3 bg-muted/20 rounded-lg">
                                  <span className="text-sm text-muted-foreground">First Attempt</span>
                                  <span className="text-sm font-semibold text-foreground">{comparison.firstScore}%</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-muted/20 rounded-lg">
                                  <span className="text-sm text-muted-foreground">Best Score</span>
                                  <span className="text-sm font-semibold text-green-500">{comparison.bestScore}%</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-muted/20 rounded-lg">
                                  <span className="text-sm text-muted-foreground">Average Score</span>
                                  <span className="text-sm font-semibold text-foreground">{comparison.averageScore}%</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-muted/20 rounded-lg">
                                  <span className="text-sm text-muted-foreground">Overall Improvement</span>
                                  <span className={`text-sm font-semibold ${
                                    comparison.overallImprovement > 0 ? 'text-green-500' : 
                                    comparison.overallImprovement < 0 ? 'text-red-500' : 'text-gray-500'
                                  }`}>
                                    {comparison.overallImprovement > 0 ? '+' : ''}{comparison.overallImprovement}%
                                  </span>
                                </div>
                                {comparison.averageTimeSpent && (
                                  <div className="flex justify-between items-center p-3 bg-muted/20 rounded-lg">
                                    <span className="text-sm text-muted-foreground">Average Time</span>
                                    <span className="text-sm font-semibold text-foreground">{comparison.averageTimeSpent}s</span>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="text-center py-8 text-muted-foreground">
                                <div className="text-sm">Single attempt completed</div>
                              </div>
                            )}
                          </div>
                          
                          {/* Right Column - Detailed Attempt Timeline */}
                          <div className="space-y-4">
                            <h4 className="font-medium text-foreground border-b border-border pb-2">Attempt Timeline</h4>
                            
                            <div className="space-y-3">
                              {timeline.map((attempt, index) => (
                                <div key={index} className="border border-border rounded-lg p-4">
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                                        #{attempt.attemptNumber}
                                      </div>
                                      <div>
                                        <div className="text-lg font-bold text-foreground">{attempt.score}%</div>
                                        <div className="text-xs text-muted-foreground">Score</div>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <div className="text-sm font-semibold text-foreground">
                                        {new Date(attempt.completedAt).toLocaleDateString()}
                                      </div>
                                      <div className="text-xs text-muted-foreground">Completed</div>
                                    </div>
                                  </div>
                                  
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="flex justify-between items-center p-2 bg-muted/20 rounded-lg">
                                      <span className="text-muted-foreground">Questions:</span>
                                      <span className="font-semibold">{attempt.questionsAnswered}/{attempt.totalQuestions}</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-muted/20 rounded-lg">
                                      <span className="text-muted-foreground">Time Spent:</span>
                                      <span className="font-semibold">{attempt.timeSpent ? `${attempt.timeSpent}s` : '0s'}</span>
                                    </div>
                                    {attempt.improvementFromPrevious !== undefined && (
                                      <div className="flex justify-between items-center p-2 bg-muted/20 rounded-lg">
                                        <span className="text-muted-foreground">Improvement:</span>
                                        <span className={`font-semibold ${
                                          attempt.improvementFromPrevious > 0 ? 'text-green-500' : 
                                          attempt.improvementFromPrevious < 0 ? 'text-red-500' : 'text-gray-500'
                                        }`}>
                                          {attempt.improvementFromPrevious > 0 ? '+' : ''}{attempt.improvementFromPrevious}%
                                        </span>
                                      </div>
                                    )}
                                    {attempt.trend && (
                                      <div className="flex justify-between items-center p-2 bg-muted/20 rounded-lg">
                                        <span className="text-muted-foreground">Trend:</span>
                                        <span className={`font-semibold ${
                                          attempt.trend === 'improving' ? 'text-green-500' : 
                                          attempt.trend === 'declining' ? 'text-red-500' : 'text-gray-500'
                                        }`}>
                                          {attempt.trend}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-6 pt-4 border-t border-border">
                          <Button
                            onClick={() => handleViewResults(diagnostic.toolName)}
                            className="flex-1 bg-blue-600 text-white hover:bg-blue-700"
                          >
                            View Results
                          </Button>
                          <Button
                            onClick={() => {
                              setRetakeDialog({ open: true, toolName: diagnostic.toolName })
                            }}
                            variant="outline"
                            className="flex-1"
                          >
                            Retake Diagnostic
                          </Button>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="sticky left-0 right-0 bottom-0 py-6 bg-background backdrop-blur-md border-t border-border">
        <div className="max-w-5xl mx-auto px-4 text-center">
          {/* Footer Links */}
          <div className="flex flex-wrap justify-center items-center text-sm">
            {footerLinks.map((link, index) => (
              <div key={link.id} className="flex items-center">
                <button
                  onClick={() => setDialogOpen(link.id)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.title}
                </button>
                {index < footerLinks.length - 1 && (
                  <span className="text-muted-foreground mx-4"> | </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </footer>

      {/* Footer Link Dialogs */}
      {footerLinks.map((link) => (
        <Dialog key={link.id} open={dialogOpen === link.id} onOpenChange={() => setDialogOpen(null)}>
          <DialogContent className="max-w-xl bg-card border border-border">
            <div className="flex flex-col items-left gap-4">
              {/* Header with close button */}
              <div className="flex items-left justify-between w-full mb-1">
                <div className="text-lg font-semibold text-foreground">{link.title}</div>
                {/* Removed duplicate close button - DialogContent has built-in close */}
              </div>
              
              {/* Content */}
              <div className="w-full bg-muted border-2 border-border rounded-lg p-6 shadow-lg">
                <div className="text-muted-foreground text-sm leading-relaxed">{link.content}</div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ))}

      {/* Report Modal */}
      <Dialog open={showReportModal} onOpenChange={setShowReportModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              {selectedReport?.toolName} Diagnostic Report
            </DialogTitle>
            <DialogDescription>
              Report for {selectedReport?.name} - Score: {selectedReport?.score}%
            </DialogDescription>
          </DialogHeader>
          
          {selectedReport && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div>
                  <h3 className="font-semibold text-foreground">{selectedReport.toolName}</h3>
                  <p className="text-sm text-muted-foreground">Completed on {new Date(selectedReport.requestedAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-500">{selectedReport.score}%</div>
                  <div className="text-sm text-muted-foreground">Completion Score</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-foreground">Report Summary</h4>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownloadReport(selectedReport)}
                      disabled={isDownloading}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {isDownloading ? 'Generating...' : 'Download PDF'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleShare(selectedReport)}
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`mailto:?subject=${selectedReport.toolName} Diagnostic Report&body=Check out my ${selectedReport.toolName} diagnostic results! Score: ${selectedReport.score}%`)}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Email
                    </Button>
                  </div>
                </div>
                
                <div className="p-4 bg-gray-800 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    {selectedReport.score >= 70 ? 'Excellent performance! Your business shows strong practices in this area.' :
                     selectedReport.score >= 50 ? 'Good progress. There are opportunities for improvement in specific areas.' :
                     'Room for improvement. Focus on the key areas identified in the diagnostic.'}
                  </p>
                </div>
                
                <div className="text-center text-sm text-muted-foreground">
                  <p>Full detailed report has been sent to {selectedReport.email}</p>
                  <p className="mt-1">Check your email for the complete analysis and recommendations.</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Retake Confirmation */}
      <ConfirmDialog
        open={retakeDialog.open}
        title="Retake Diagnostic?"
        description="Your last completed score will remain saved. Retake will start a fresh session."
        confirmLabel="Retake"
        onCancel={() => {
          setRetakeDialog({ open: false, toolName: null })
        }}
        onConfirm={() => {
          if (retakeDialog.toolName) handleRetakeDiagnostic(retakeDialog.toolName)
          setRetakeDialog({ open: false, toolName: null })
        }}
      />

      {/* Export & Reset */}
      <ExportResetDialog
        open={exportDialogOpen}
        onClose={() => setExportDialogOpen(false)}
        onExportJson={async () => { 
          const snapshot = getDashboardData(); 
          const response = await fetch('/api/export-json', { 
            method:'POST', 
            headers:{'Content-Type':'application/json'}, 
            body: JSON.stringify({ data: snapshot }) 
          }); 
          if(response.ok) { 
            const blob = await response.blob(); 
            const url = URL.createObjectURL(blob); 
            const a=document.createElement('a'); 
            a.href=url; 
            a.download='nblk-backup.json'; 
            document.body.appendChild(a); 
            a.click(); 
            a.remove(); 
            URL.revokeObjectURL(url); 
          } 
        }}
        onExportPdf={async () => { 
          const snapshot = getDashboardData(); 
          const response = await fetch('/api/export-pdf', { 
            method:'POST', 
            headers:{'Content-Type':'application/json'}, 
            body: JSON.stringify({ data: snapshot }) 
          }); 
          if(response.ok) { 
            const blob = await response.blob(); 
            const url = URL.createObjectURL(blob); 
            const a=document.createElement('a'); 
            a.href=url; 
            a.download='nblk-report.pdf'; 
            document.body.appendChild(a); 
            a.click(); 
            a.remove(); 
            URL.revokeObjectURL(url); 
          } 
        }}
        onExportZip={async (exportType = 'complete', selectedSections = {}, profileData = null) => {
          try {
            // Use comprehensive PDF export for beautiful reports
            const response = await fetch('/api/comprehensive-export', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                userData: getUserData(),
                diagnosticProgress,
                activities,
                phaseData,
                exportType,
                selectedSections,
                profileData
              }),
            })

            if (!response.ok) {
              throw new Error('Failed to generate export')
            }

            const blob = await response.blob()
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `business-diagnostic-export-${new Date().toISOString().split('T')[0]}.zip`
            document.body.appendChild(a)
            a.click()
            window.URL.revokeObjectURL(url)
            document.body.removeChild(a)
          } catch (error) {
            console.error('Export failed:', error)
            alert('Failed to generate export. Please try again.')
          }
        }}
        onReset={async () => { 
          localStorage.removeItem('nblk_dashboard_data'); 
          clearActivities(); 
          window.location.reload(); 
        }}
        userData={getUserData()}
        diagnosticProgress={diagnosticProgress}
        activities={activities}
      />

      {/* Restore Dialog */}
      <RestoreDialog
        open={restoreDialogOpen}
        onClose={() => setRestoreDialogOpen(false)}
      />
    </div>
  )
} 
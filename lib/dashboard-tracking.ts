// Dashboard Tracking System
// This file handles all dynamic dashboard functionality

export interface PhaseData {
  completed: boolean
  phase: string
  score: number
  completedAt: number
  answers: boolean[]
}

export interface DiagnosticAttempt {
  sessionId: string
  score: number
  completedAt: number
  startedAt: number
  answers: DiagnosticAnswer[]
  insights?: Array<{
    description: string
  }>
  // Additional tracking for comparison
  attemptNumber: number
  timeSpent?: number // in seconds
  questionsAnswered: number
  totalQuestions: number
  // Performance metrics
  improvementFromPrevious?: number
  trend?: 'improving' | 'declining' | 'stable'
}

export interface DiagnosticProgress {
  toolName: string
  completed: boolean
  currentQuestion: number
  totalQuestions: number
  answers: DiagnosticAnswer[]
  startedAt: number
  completedAt?: number
  sessionId: string
  // Store all attempts for this tool
  attempts: DiagnosticAttempt[]
  // Current/latest attempt info
  latestScore: number
  latestCompletedAt?: number
  attemptCount: number
}

export interface DiagnosticAnswer {
  questionId: string
  question: string
  answer: "Yes" | "No"
}



export interface ReportData {
  toolName: string
  name: string
  email: string
  score: number
  requestedAt: number
  reportContent?: string
  downloaded: boolean
}

export interface DashboardData {
  userData: {
    name: string
    email: string
    lastActive: number
  }
  phase: PhaseData
  diagnostics: DiagnosticProgress[]
  reports: ReportData[]
  insights: any[]
}

// Storage keys
const STORAGE_KEYS = {
  DASHBOARD_DATA: 'nblk_dashboard_data',
  PHASE_DATA: 'nblk_phase_data',
  DIAGNOSTIC_PROGRESS: 'nblk_diagnostic_progress',
  USER_ACTIVITIES: 'nblk_user_activities',
  REPORTS: 'nblk_reports',
  USER_DATA: 'nblk_user_data'
}

// Initialize dashboard data
export const initializeDashboardData = (): DashboardData => {
  if (typeof window === 'undefined') {
    return getDefaultDashboardData()
  }

  const existing = localStorage.getItem(STORAGE_KEYS.DASHBOARD_DATA)
  if (existing) {
    try {
      const data = JSON.parse(existing)
      // Migrate existing data to new structure
      return migrateDashboardData(data)
    } catch (error) {
      console.error('❌ Error migrating dashboard data:', error)
      console.log('🔄 Resetting dashboard data due to migration error')
      clearDashboardData()
      return getDefaultDashboardData()
    }
  }

  return getDefaultDashboardData()
}

// Migrate existing data to new structure
const migrateDashboardData = (data: any): DashboardData => {
  // Ensure diagnostics have the new structure
  if (data.diagnostics && Array.isArray(data.diagnostics)) {
    data.diagnostics = data.diagnostics.map((diagnostic: any) => {
      // If this is old data without attempts array, migrate it
      if (!diagnostic.attempts) {
        const migratedDiagnostic: DiagnosticProgress = {
          toolName: diagnostic.toolName,
          completed: diagnostic.completed || false,
          currentQuestion: diagnostic.currentQuestion || 0,
          totalQuestions: diagnostic.totalQuestions || 0,
          answers: diagnostic.answers || [],
          startedAt: diagnostic.startedAt || Date.now(),
          completedAt: diagnostic.completedAt,
          sessionId: diagnostic.sessionId || generateId(),
          attempts: [],
          latestScore: 0,
          attemptCount: 0
        }

        // If this was a completed diagnostic, create an attempt from the old data
        if (diagnostic.completed && diagnostic.score !== undefined) {
          const attempt: DiagnosticAttempt = {
            sessionId: diagnostic.sessionId || generateId(),
            score: diagnostic.score,
            completedAt: diagnostic.completedAt || Date.now(),
            answers: diagnostic.answers || [],
            insights: diagnostic.insights
          }
          migratedDiagnostic.attempts = [attempt]
          migratedDiagnostic.latestScore = diagnostic.score
          migratedDiagnostic.attemptCount = 1
        }

        return migratedDiagnostic
      }

      // If attempts exist, ensure all required properties are present
      return {
        ...diagnostic,
        attempts: diagnostic.attempts || [],
        latestScore: diagnostic.latestScore || (diagnostic.attempts?.length > 0 ? Math.max(...diagnostic.attempts.map((a: any) => a.score || 0)) : 0),
        attemptCount: diagnostic.attemptCount || (diagnostic.attempts?.length || 0)
      }
    })
  }

  return data
}

const getDefaultDashboardData = (): DashboardData => ({
  userData: {
    name: "",
    email: "",
    lastActive: Date.now()
  },
  phase: {
    completed: false,
    phase: "",
    score: 0,
    completedAt: 0,
    answers: []
  },
  diagnostics: [],
  reports: [],
  insights: []
})

// Save dashboard data
export const saveDashboardData = (data: DashboardData) => {
  if (typeof window === 'undefined') return
  
  localStorage.setItem(STORAGE_KEYS.DASHBOARD_DATA, JSON.stringify(data))
}











// Get dashboard data
export const getDashboardData = (): DashboardData => {
  if (typeof window === 'undefined') {
    return getDefaultDashboardData()
  }

  const data = localStorage.getItem(STORAGE_KEYS.DASHBOARD_DATA)
  if (!data) {
    const defaultData = getDefaultDashboardData()
    saveDashboardData(defaultData)
    return defaultData
  }

  try {
    return JSON.parse(data)
  } catch {
    const defaultData = getDefaultDashboardData()
    saveDashboardData(defaultData)
    return defaultData
  }
}

// Phase tracking
export const savePhaseCompletion = (phase: string, score: number, answers: boolean[]) => {
  console.log(`💾 savePhaseCompletion called for phase: ${phase}, score: ${score}`)
  
  const data = getDashboardData()
  data.phase = {
    completed: true,
    phase,
    score,
    completedAt: Date.now(),
    answers
  }
  
  console.log(`💾 Saving phase completion data to localStorage`)
  saveDashboardData(data)
  console.log(`✅ Phase completion saved successfully`)
  return data
}

export const getPhaseData = (): PhaseData => {
  return getDashboardData().phase
}

// Diagnostic tracking
export const saveDiagnosticProgress = (progress: DiagnosticProgress) => {
  console.log(`💾 Saving diagnostic progress: ${progress.toolName}, Completed: ${progress.completed}`)
  
  const data = getDashboardData()
  const existingIndex = data.diagnostics.findIndex(d => d.toolName === progress.toolName)
  
  if (existingIndex >= 0) {
    const existing = data.diagnostics[existingIndex]
    
    if (progress.completed) {
      // This is a completion - add as new attempt
      const attemptNumber = (existing.attemptCount || 0) + 1
      const timeSpent = progress.completedAt && progress.startedAt ? 
        Math.round((progress.completedAt - progress.startedAt) / 1000) : undefined
      
      // Calculate improvement from previous attempt
      let improvementFromPrevious: number | undefined
      let trend: 'improving' | 'declining' | 'stable' | undefined
      
      if (existing.attempts && existing.attempts.length > 0) {
        const previousScore = existing.attempts[existing.attempts.length - 1].score
        const currentScore = progress.latestScore || 0
        improvementFromPrevious = currentScore - previousScore
        
        if (improvementFromPrevious > 5) trend = 'improving'
        else if (improvementFromPrevious < -5) trend = 'declining'
        else trend = 'stable'
      }
      
      const newAttempt: DiagnosticAttempt = {
        sessionId: progress.sessionId,
        score: progress.latestScore || 0,
        completedAt: progress.completedAt || Date.now(),
        startedAt: progress.startedAt || Date.now(),
        answers: progress.answers,
        insights: progress.attempts?.[progress.attempts.length - 1]?.insights,
        attemptNumber,
        timeSpent,
        questionsAnswered: progress.answers.length,
        totalQuestions: progress.totalQuestions,
        improvementFromPrevious,
        trend
      }
      
      // Update existing diagnostic with new attempt
      data.diagnostics[existingIndex] = {
        ...progress,
        attempts: [...(existing.attempts || []), newAttempt],
        latestScore: progress.latestScore || 0,
        latestCompletedAt: progress.completedAt || Date.now(),
        attemptCount: attemptNumber
      }
      
      console.log(`🔄 Added new attempt for ${progress.toolName}. Total attempts: ${data.diagnostics[existingIndex].attemptCount}`)
    } else {
      // This is progress update (not completion) - just update the current progress
      data.diagnostics[existingIndex] = {
        ...progress,
        attempts: existing.attempts || [],
        latestScore: existing.latestScore || 0,
        latestCompletedAt: existing.latestCompletedAt,
        attemptCount: existing.attemptCount || 0
      }
      console.log(`🔄 Updated progress for ${progress.toolName}`)
    }
  } else {
    // New diagnostic
    const newDiagnostic: DiagnosticProgress = {
      ...progress,
      attempts: progress.completed ? [{
        sessionId: progress.sessionId,
        score: progress.latestScore || 0,
        completedAt: progress.completedAt || Date.now(),
        startedAt: progress.startedAt || Date.now(),
        answers: progress.answers,
        attemptNumber: 1,
        timeSpent: progress.completedAt && progress.startedAt ? 
          Math.round((progress.completedAt - progress.startedAt) / 1000) : undefined,
        questionsAnswered: progress.answers.length,
        totalQuestions: progress.totalQuestions
      }] : [],
      latestScore: progress.completed ? (progress.latestScore || 0) : 0,
      latestCompletedAt: progress.completed ? (progress.completedAt || Date.now()) : undefined,
      attemptCount: progress.completed ? 1 : 0
    }
    
    data.diagnostics.push(newDiagnostic)
    console.log(`➕ Added new diagnostic: ${progress.toolName}`)
  }
  
  saveDashboardData(data)
  console.log(`💾 Dashboard data saved. Total diagnostics: ${data.diagnostics.length}`)
  return data
}

export const getDiagnosticProgress = (toolName: string): DiagnosticProgress | null => {
  const data = getDashboardData()
  return data.diagnostics.find(d => d.toolName === toolName) || null
}

export const getAllDiagnosticProgress = (): DiagnosticProgress[] => {
  return getDashboardData().diagnostics
}

// Save insights for a diagnostic
export const saveDiagnosticInsights = (toolName: string, insights: Array<{ description: string }>) => {
  const data = getDashboardData()
  const diagnostic = data.diagnostics.find(d => d.toolName === toolName)
  
  if (diagnostic && diagnostic.attempts && diagnostic.attempts.length > 0) {
    // Save insights to the latest attempt
    const latestAttempt = diagnostic.attempts[diagnostic.attempts.length - 1]
    latestAttempt.insights = insights
    console.log(`💡 Saved insights for ${toolName} (attempt ${diagnostic.attemptCount}):`, insights)
    saveDashboardData(data)
  } else {
    console.warn(`⚠️ No diagnostic or attempts found for ${toolName} to save insights`)
  }
  
  return data
}

// Get insights for a diagnostic (from latest attempt)
export const getDiagnosticInsights = (toolName: string): Array<{ description: string }> | null => {
  const data = getDashboardData()
  const diagnostic = data.diagnostics.find(d => d.toolName === toolName)
  
  if (diagnostic && diagnostic.attempts && diagnostic.attempts.length > 0) {
    const latestAttempt = diagnostic.attempts[diagnostic.attempts.length - 1]
    return latestAttempt.insights || null
  }
  
  return null
}

// Report tracking
export const saveReportRequest = (reportData: Omit<ReportData, 'requestedAt' | 'downloaded'>) => {
  console.log(`💾 saveReportRequest called for: ${reportData.toolName}, score: ${reportData.score}`)
  
  const data = getDashboardData()
  const newReport: ReportData = {
    ...reportData,
    requestedAt: Date.now(),
    downloaded: false
  }
  
  data.reports.push(newReport)
  data.userData.name = reportData.name
  data.userData.email = reportData.email
  

  
  console.log(`💾 Report data saved. Total reports: ${data.reports.length}`)
  saveDashboardData(data)
  return data
}

export const markReportDownloaded = (toolName: string) => {
  const data = getDashboardData()
  const report = data.reports.find(r => r.toolName === toolName)
  if (report) {
    report.downloaded = true
    saveDashboardData(data)
  }
  return data
}

export const getReports = (): ReportData[] => {
  return getDashboardData().reports
}

// User data
export const updateUserData = (name: string, email: string) => {
  const data = getDashboardData()
  data.userData.name = name
  data.userData.email = email
  data.userData.lastActive = Date.now()
  
  saveDashboardData(data)
  return data
}

export const getUserData = () => {
  return getDashboardData().userData
}



// Utility functions
export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9)
}

export const formatTimestamp = (timestamp: number): string => {
  const date = new Date(timestamp)
  const now = new Date()
  const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)
  
  if (diffInHours < 24) {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: true 
    })
  } else {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }
}

export const formatLastActive = (timestamp: number): string => {
  const date = new Date(timestamp)
  const now = new Date()
  const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)
  
  if (diffInHours < 1) {
    return 'Just now'
  } else if (diffInHours < 24) {
    const hours = Math.floor(diffInHours)
    return `${hours} hour${hours > 1 ? 's' : ''} ago`
  } else {
    const days = Math.floor(diffInHours / 24)
    return `${days} day${days > 1 ? 's' : ''} ago`
  }
}

// Dashboard metrics
export const getDashboardMetrics = () => {
  const data = getDashboardData()
  const completedDiagnostics = data.diagnostics.filter(d => d.completed)
  const totalScore = completedDiagnostics.reduce((sum, d) => sum + (d.latestScore || 0), 0)
  const averageScore = completedDiagnostics.length > 0 ? Math.round(totalScore / completedDiagnostics.length) : 0
  
  return {
    totalDiagnostics: 3, // Fixed number of available diagnostics
    completed: completedDiagnostics.length,
    averageScore,
    lastActivity: data.userData.lastActive,
    phaseCompleted: data.phase.completed,
    phase: data.phase.phase,
    phaseScore: data.phase.score
  }
}

// Resume functionality
export const getResumeData = (toolName: string) => {
  const progress = getDiagnosticProgress(toolName)
  if (!progress || progress.completed) return null
  
  return {
    toolName: progress.toolName,
    currentQuestion: progress.currentQuestion,
    totalQuestions: progress.totalQuestions,
    sessionId: progress.sessionId,
    answers: progress.answers,
    startedAt: progress.startedAt
  }
}

// Clear all data (for testing)
export const clearDashboardData = () => {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEYS.DASHBOARD_DATA)
  localStorage.removeItem(STORAGE_KEYS.PHASE_DATA)
  localStorage.removeItem(STORAGE_KEYS.DIAGNOSTIC_PROGRESS)
  localStorage.removeItem(STORAGE_KEYS.USER_ACTIVITIES)
  localStorage.removeItem(STORAGE_KEYS.REPORTS)
  localStorage.removeItem(STORAGE_KEYS.USER_DATA)
  console.log('🧹 All dashboard data cleared')
}

// Reset dashboard data if corrupted
export const resetDashboardData = () => {
  if (typeof window === 'undefined') return
  console.log('🔄 Resetting dashboard data due to corruption')
  clearDashboardData()
  return getDefaultDashboardData()
}

// Clear specific diagnostic progress
export const clearDiagnosticProgress = (toolName: string) => {
  const data = getDashboardData()
  data.diagnostics = data.diagnostics.filter(d => d.toolName !== toolName)
  saveDashboardData(data)
  return data
}

// Get timeline data for a specific tool
export const getDiagnosticTimeline = (toolName: string) => {
  const diagnostic = getDiagnosticProgress(toolName)
  if (!diagnostic || !diagnostic.attempts) return []
  
  return diagnostic.attempts.map(attempt => ({
    attemptNumber: attempt.attemptNumber,
    score: attempt.score,
    completedAt: attempt.completedAt,
    startedAt: attempt.startedAt,
    timeSpent: attempt.timeSpent,
    improvementFromPrevious: attempt.improvementFromPrevious,
    trend: attempt.trend,
    questionsAnswered: attempt.questionsAnswered,
    totalQuestions: attempt.totalQuestions,
    insights: attempt.insights || []
  })).sort((a, b) => a.completedAt - b.completedAt)
}

// Get comparison data between attempts
export const getDiagnosticComparison = (toolName: string) => {
  const diagnostic = getDiagnosticProgress(toolName)
  if (!diagnostic || !diagnostic.attempts || diagnostic.attempts.length < 2) return null
  
  const attempts = diagnostic.attempts.sort((a, b) => a.completedAt - b.completedAt)
  const firstAttempt = attempts[0]
  const latestAttempt = attempts[attempts.length - 1]
  
  return {
    totalAttempts: attempts.length,
    firstScore: firstAttempt.score,
    latestScore: latestAttempt.score,
    overallImprovement: latestAttempt.score - firstAttempt.score,
    averageScore: Math.round(attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length),
    bestScore: Math.max(...attempts.map(a => a.score)),
    worstScore: Math.min(...attempts.map(a => a.score)),
    averageTimeSpent: attempts.filter(a => a.timeSpent).length > 0 ? 
      Math.round(attempts.reduce((sum, a) => sum + (a.timeSpent || 0), 0) / attempts.filter(a => a.timeSpent).length) : undefined,
    timeline: attempts.map(a => ({
      attemptNumber: a.attemptNumber,
      score: a.score,
      date: new Date(a.completedAt).toLocaleDateString(),
      improvement: a.improvementFromPrevious,
      trend: a.trend
    }))
  }
}

// Get all diagnostic timelines for dashboard overview
export const getAllDiagnosticTimelines = () => {
  const data = getDashboardData()
  return data.diagnostics.map(diagnostic => ({
    toolName: diagnostic.toolName,
    timeline: getDiagnosticTimeline(diagnostic.toolName),
    comparison: getDiagnosticComparison(diagnostic.toolName)
  }))
}

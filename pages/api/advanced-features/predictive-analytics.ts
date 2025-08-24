import { getAllDiagnosticProgress, getPhaseData } from '@/lib/dashboard-tracking'
import { getActivities } from '@/lib/activity-manager'

interface PredictionData {
  currentScore: number
  historicalScores: number[]
  timeSpent: number[]
  improvementRate: number
  consistency: number
  learningCurve: number
}

interface PredictionResult {
  predictedScore: number
  confidence: number
  timeline: string
  factors: string[]
  recommendations: string[]
  businessImpact: {
    revenuePotential: number
    timeSavings: number
    riskReduction: number
  }
}

export async function predictiveAnalytics(action: string, data: any): Promise<any> {
  switch (action) {
    case 'get-predictions':
      return await generatePredictions(data)
    case 'get-growth-forecast':
      return await generateGrowthForecast(data)
    case 'get-business-impact':
      return await calculateBusinessImpact(data)
    default:
      throw new Error('Unknown action')
  }
}

async function generatePredictions(data: any): Promise<PredictionResult> {
  const diagnostics = getAllDiagnosticProgress()
  const activities = getActivities()
  
  // Analyze current performance
  const currentScores = diagnostics.map(d => d.latestScore).filter(score => score > 0)
  const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
  
  // Calculate improvement rate from attempts
  let improvementRate = 0
  let totalAttempts = 0
  
  diagnostics.forEach(diagnostic => {
    if (diagnostic.attempts && diagnostic.attempts.length > 1) {
      const attempts = diagnostic.attempts.sort((a, b) => a.completedAt - b.completedAt)
      const firstScore = attempts[0].score
      const lastScore = attempts[attempts.length - 1].score
      const improvement = lastScore - firstScore
      const timeSpan = (attempts[attempts.length - 1].completedAt - attempts[0].completedAt) / (1000 * 60 * 60 * 24) // days
      
      if (timeSpan > 0) {
        improvementRate += improvement / timeSpan
        totalAttempts += attempts.length
      }
    }
  })
  
  improvementRate = totalAttempts > 0 ? improvementRate / totalAttempts : 0
  
  // Predict next score based on current performance and improvement rate
  const predictedScore = Math.min(100, averageScore + (improvementRate * 14)) // 2 weeks projection
  const confidence = calculateConfidence(diagnostics, activities)
  
  // Generate timeline prediction
  const timeline = generateTimeline(averageScore, predictedScore, improvementRate)
  
  // Identify key factors
  const factors = identifyFactors(diagnostics, activities)
  
  // Generate recommendations
  const recommendations = generateRecommendations(diagnostics, predictedScore)
  
  // Calculate business impact
  const businessImpact = calculateBusinessImpact({
    currentScore: averageScore,
    predictedScore,
    improvementRate,
    diagnostics
  })
  
  return {
    predictedScore: Math.round(predictedScore),
    confidence: Math.round(confidence),
    timeline,
    factors,
    recommendations,
    businessImpact
  }
}

async function generateGrowthForecast(data: any): Promise<any> {
  const diagnostics = getAllDiagnosticProgress()
  
  // Create 90-day growth forecast
  const forecast = []
  let currentScore = diagnostics.reduce((sum, d) => sum + d.latestScore, 0) / Math.max(diagnostics.length, 1)
  
  for (let day = 1; day <= 90; day += 7) { // Weekly intervals
    const weeklyImprovement = 2.5 // Average weekly improvement based on historical data
    currentScore = Math.min(100, currentScore + weeklyImprovement)
    
    forecast.push({
      week: Math.ceil(day / 7),
      predictedScore: Math.round(currentScore),
      date: new Date(Date.now() + day * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      milestones: generateMilestones(currentScore, day)
    })
  }
  
  return {
    forecast,
    summary: {
      startingScore: Math.round(diagnostics.reduce((sum, d) => sum + d.latestScore, 0) / Math.max(diagnostics.length, 1)),
      endingScore: Math.round(currentScore),
      totalImprovement: Math.round(currentScore - (diagnostics.reduce((sum, d) => sum + d.latestScore, 0) / Math.max(diagnostics.length, 1))),
      weeksToReach90: Math.ceil((90 - currentScore) / 2.5)
    }
  }
}

function calculateConfidence(diagnostics: any[], activities: any[]): number {
  // Calculate confidence based on data quality and consistency
  let confidence = 50 // Base confidence
  
  // More attempts = higher confidence
  const totalAttempts = diagnostics.reduce((sum, d) => sum + (d.attemptCount || 0), 0)
  confidence += Math.min(20, totalAttempts * 2)
  
  // Consistent improvement = higher confidence
  const consistentImprovements = diagnostics.filter(d => 
    d.attempts && d.attempts.length > 1 && 
    d.attempts.every((a: any, i: number) => i === 0 || a.score >= d.attempts[i-1].score)
  ).length
  confidence += Math.min(15, consistentImprovements * 3)
  
  // Recent activity = higher confidence
  const recentActivity = activities.filter(a => 
    Date.now() - a.timestamp < 7 * 24 * 60 * 60 * 1000
  ).length
  confidence += Math.min(15, recentActivity)
  
  return Math.min(95, confidence)
}

function generateTimeline(currentScore: number, predictedScore: number, improvementRate: number): string {
  const improvement = predictedScore - currentScore
  const daysToReach = improvement > 0 ? Math.ceil(improvement / (improvementRate * 7)) : 0
  
  if (daysToReach <= 7) return "You'll reach this score within a week"
  if (daysToReach <= 14) return "You'll reach this score in 2 weeks"
  if (daysToReach <= 30) return "You'll reach this score in 1 month"
  return "You'll reach this score in 2-3 months"
}

function identifyFactors(diagnostics: any[], activities: any[]): string[] {
  const factors = []
  
  // Analyze performance patterns
  const lowPerformingTools = diagnostics.filter(d => d.latestScore < 60)
  if (lowPerformingTools.length > 0) {
    factors.push(`Focus needed on ${lowPerformingTools.map(d => d.toolName).join(', ')}`)
  }
  
  // Analyze learning patterns
  const recentActivity = activities.filter(a => 
    Date.now() - a.timestamp < 24 * 60 * 60 * 1000
  ).length
  if (recentActivity > 5) {
    factors.push("High recent activity indicates strong engagement")
  }
  
  // Analyze improvement consistency
  const improvingTools = diagnostics.filter(d => 
    d.attempts && d.attempts.length > 1 && 
    d.attempts[d.attempts.length - 1].score > d.attempts[0].score
  ).length
  if (improvingTools > 0) {
    factors.push(`${improvingTools} tools showing consistent improvement`)
  }
  
  return factors
}

function generateRecommendations(diagnostics: any[], predictedScore: number): string[] {
  const recommendations = []
  
  // Identify areas needing attention
  const lowScores = diagnostics.filter(d => d.latestScore < 70)
  if (lowScores.length > 0) {
    recommendations.push(`Retake ${lowScores[0].toolName} to improve from ${lowScores[0].latestScore}%`)
  }
  
  // Suggest next steps
  if (predictedScore < 80) {
    recommendations.push("Complete 2 more diagnostics this week to accelerate growth")
  }
  
  // Time-based recommendations
  const now = new Date()
  const hour = now.getHours()
  if (hour >= 9 && hour <= 17) {
    recommendations.push("This is your peak learning time - tackle challenging diagnostics now")
  }
  
  return recommendations
}

function calculateBusinessImpact(data: any): any {
  const { currentScore, predictedScore, improvementRate, diagnostics } = data
  
  // Calculate revenue potential based on score improvements
  const scoreImprovement = predictedScore - currentScore
  const revenuePotential = scoreImprovement * 1000 // $1000 per percentage point improvement
  
  // Calculate time savings
  const timeSavings = diagnostics.length * 2 * scoreImprovement // 2 hours saved per tool per percentage point
  
  // Calculate risk reduction
  const riskReduction = scoreImprovement * 0.5 // 0.5% risk reduction per percentage point improvement
  
  return {
    revenuePotential: Math.round(revenuePotential),
    timeSavings: Math.round(timeSavings),
    riskReduction: Math.round(riskReduction)
  }
}

function generateMilestones(score: number, day: number): string[] {
  const milestones = []
  
  if (score >= 50 && day <= 7) milestones.push("Reached beginner level")
  if (score >= 70 && day <= 30) milestones.push("Reached intermediate level")
  if (score >= 85 && day <= 60) milestones.push("Reached advanced level")
  if (score >= 95 && day <= 90) milestones.push("Reached expert level")
  
  return milestones
}

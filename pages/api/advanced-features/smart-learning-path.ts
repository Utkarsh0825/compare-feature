import { getAllDiagnosticProgress, getPhaseData } from '@/lib/dashboard-tracking'
import { getActivities } from '@/lib/activity-manager'

interface LearningPattern {
  bestTimeToLearn: string
  optimalDuration: number
  preferredTools: string[]
  learningStyle: 'visual' | 'analytical' | 'practical' | 'social'
  difficultyPreference: 'easy' | 'medium' | 'hard'
  consistency: number
}

interface LearningPath {
  recommendedSequence: string[]
  estimatedTime: number
  difficultyProgression: string[]
  expectedOutcomes: string[]
  personalizedTips: string[]
}

export async function smartLearningPath(action: string, data: any): Promise<any> {
  switch (action) {
    case 'get-learning-patterns':
      return await analyzeLearningPatterns(data)
    case 'get-optimal-sequence':
      return await generateOptimalSequence(data)
    case 'get-personalized-recommendations':
      return await generatePersonalizedRecommendations(data)
    case 'get-adaptive-difficulty':
      return await calculateAdaptiveDifficulty(data)
    default:
      throw new Error('Unknown action')
  }
}

async function analyzeLearningPatterns(data: any): Promise<LearningPattern> {
  const diagnostics = getAllDiagnosticProgress()
  const activities = getActivities()
  
  // Analyze time patterns
  const timeAnalysis = analyzeTimePatterns(activities)
  
  // Analyze tool preferences
  const toolPreferences = analyzeToolPreferences(diagnostics)
  
  // Analyze learning style
  const learningStyle = analyzeLearningStyle(diagnostics, activities)
  
  // Analyze difficulty preference
  const difficultyPreference = analyzeDifficultyPreference(diagnostics)
  
  // Calculate consistency
  const consistency = calculateConsistency(activities)
  
  return {
    bestTimeToLearn: timeAnalysis.bestTime,
    optimalDuration: timeAnalysis.optimalDuration,
    preferredTools: toolPreferences,
    learningStyle,
    difficultyPreference,
    consistency
  }
}

async function generateOptimalSequence(data: any): Promise<LearningPath> {
  const diagnostics = getAllDiagnosticProgress()
  const patterns = await analyzeLearningPatterns(data)
  
  // Get all available tools
  const allTools = [
    'Data Hygiene & Business Clarity',
    'Marketing & Customer Acquisition',
    'Financial Health & Cash Flow',
    'Operational Efficiency',
    'Team & Leadership'
  ]
  
  // Filter out completed tools
  const completedTools = diagnostics.filter(d => d.completed).map(d => d.toolName)
  const remainingTools = allTools.filter(tool => !completedTools.includes(tool))
  
  // Sort remaining tools based on learning patterns
  const recommendedSequence = sortToolsByPattern(remainingTools, patterns, diagnostics)
  
  // Calculate estimated time
  const estimatedTime = calculateEstimatedTime(recommendedSequence, patterns)
  
  // Generate difficulty progression
  const difficultyProgression = generateDifficultyProgression(recommendedSequence, patterns)
  
  // Generate expected outcomes
  const expectedOutcomes = generateExpectedOutcomes(recommendedSequence, diagnostics)
  
  // Generate personalized tips
  const personalizedTips = generatePersonalizedTips(patterns, recommendedSequence)
  
  return {
    recommendedSequence,
    estimatedTime,
    difficultyProgression,
    expectedOutcomes,
    personalizedTips
  }
}

async function generatePersonalizedRecommendations(data: any): Promise<any> {
  const patterns = await analyzeLearningPatterns(data)
  const diagnostics = getAllDiagnosticProgress()
  
  const recommendations = []
  
  // Time-based recommendations
  const now = new Date()
  const currentHour = now.getHours()
  const bestHour = parseInt(patterns.bestTimeToLearn.split(':')[0])
  
  if (Math.abs(currentHour - bestHour) <= 2) {
    recommendations.push("This is your optimal learning time! Start a diagnostic now.")
  } else {
    recommendations.push(`Your best learning time is ${patterns.bestTimeToLearn}. Plan your next session then.`)
  }
  
  // Tool-specific recommendations
  if (patterns.preferredTools.length > 0) {
    recommendations.push(`You perform best with ${patterns.preferredTools[0]}. Consider retaking it to improve your score.`)
  }
  
  // Learning style recommendations
  switch (patterns.learningStyle) {
    case 'visual':
      recommendations.push("You learn best through visual data. Focus on charts and graphs in your reports.")
      break
    case 'analytical':
      recommendations.push("You excel at analytical thinking. Dive deep into detailed reports and metrics.")
      break
    case 'practical':
      recommendations.push("You prefer hands-on learning. Apply insights immediately to your business.")
      break
    case 'social':
      recommendations.push("You learn well from others. Consider joining our business network feature.")
      break
  }
  
  // Consistency recommendations
  if (patterns.consistency < 0.5) {
    recommendations.push("Try to maintain a consistent learning schedule for better results.")
  } else {
    recommendations.push("Great consistency! Keep up the regular learning routine.")
  }
  
  return {
    recommendations,
    patterns,
    nextBestAction: getNextBestAction(patterns, diagnostics)
  }
}

async function calculateAdaptiveDifficulty(data: any): Promise<any> {
  const diagnostics = getAllDiagnosticProgress()
  const { toolName } = data
  
  const diagnostic = diagnostics.find(d => d.toolName === toolName)
  if (!diagnostic) {
    return { difficulty: 'medium', reason: 'No previous attempts' }
  }
  
  // Analyze previous performance
  const attempts = diagnostic.attempts || []
  if (attempts.length === 0) {
    return { difficulty: 'medium', reason: 'First attempt' }
  }
  
  const latestScore = attempts[attempts.length - 1].score
  const improvement = attempts.length > 1 ? 
    attempts[attempts.length - 1].score - attempts[0].score : 0
  
  // Determine adaptive difficulty
  let difficulty = 'medium'
  let reason = ''
  
  if (latestScore >= 85 && improvement > 10) {
    difficulty = 'hard'
    reason = 'High performance with strong improvement - ready for advanced challenges'
  } else if (latestScore >= 70 && improvement > 5) {
    difficulty = 'medium'
    reason = 'Good performance with steady improvement - maintain current level'
  } else if (latestScore < 60 || improvement < 0) {
    difficulty = 'easy'
    reason = 'Lower performance or declining scores - focus on fundamentals'
  } else {
    difficulty = 'medium'
    reason = 'Stable performance - continue with current approach'
  }
  
  return {
    difficulty,
    reason,
    suggestedQuestions: getSuggestedQuestions(difficulty, toolName),
    estimatedTime: getEstimatedTime(difficulty, attempts)
  }
}

function analyzeTimePatterns(activities: any[]): any {
  const timeSlots = new Array(24).fill(0)
  
  activities.forEach(activity => {
    const hour = new Date(activity.timestamp).getHours()
    timeSlots[hour]++
  })
  
  const bestHour = timeSlots.indexOf(Math.max(...timeSlots))
  const bestTime = `${bestHour.toString().padStart(2, '0')}:00`
  
  // Calculate optimal duration based on activity patterns
  const recentActivities = activities.filter(a => 
    Date.now() - a.timestamp < 7 * 24 * 60 * 60 * 1000
  )
  
  const averageDuration = recentActivities.length > 0 ? 
    Math.round(recentActivities.length * 15) : 30 // 15 minutes per activity
  
  return {
    bestTime,
    optimalDuration: Math.min(120, Math.max(15, averageDuration))
  }
}

function analyzeToolPreferences(diagnostics: any[]): string[] {
  // Sort tools by performance
  const toolPerformance = diagnostics
    .filter(d => d.completed)
    .map(d => ({
      toolName: d.toolName,
      score: d.latestScore,
      attempts: d.attemptCount
    }))
    .sort((a, b) => b.score - a.score)
  
  return toolPerformance.slice(0, 3).map(t => t.toolName)
}

function analyzeLearningStyle(diagnostics: any[], activities: any[]): string {
  // Analyze based on activity patterns and performance
  const visualIndicators = activities.filter(a => 
    a.type === 'report_viewed' || a.description.includes('chart')
  ).length
  
  const analyticalIndicators = diagnostics.filter(d => 
    d.attemptCount > 1 && d.attempts?.some((a: any) => a.timeSpent && a.timeSpent > 300)
  ).length
  
  const practicalIndicators = activities.filter(a => 
    a.description.includes('applied') || a.description.includes('implemented')
  ).length
  
  const socialIndicators = activities.filter(a => 
    a.description.includes('shared') || a.description.includes('network')
  ).length
  
  const indicators = [
    { style: 'visual', count: visualIndicators },
    { style: 'analytical', count: analyticalIndicators },
    { style: 'practical', count: practicalIndicators },
    { style: 'social', count: socialIndicators }
  ]
  
  const dominantStyle = indicators.reduce((max, current) => 
    current.count > max.count ? current : max
  )
  
  return dominantStyle.style
}

function analyzeDifficultyPreference(diagnostics: any[]): string {
  const completedDiagnostics = diagnostics.filter(d => d.completed)
  
  if (completedDiagnostics.length === 0) return 'medium'
  
  const averageScore = completedDiagnostics.reduce((sum, d) => sum + d.latestScore, 0) / completedDiagnostics.length
  
  if (averageScore >= 80) return 'hard'
  if (averageScore <= 60) return 'easy'
  return 'medium'
}

function calculateConsistency(activities: any[]): number {
  const recentActivities = activities.filter(a => 
    Date.now() - a.timestamp < 30 * 24 * 60 * 60 * 1000 // Last 30 days
  )
  
  if (recentActivities.length === 0) return 0
  
  // Calculate consistency based on regular intervals
  const sortedActivities = recentActivities.sort((a, b) => a.timestamp - b.timestamp)
  const intervals = []
  
  for (let i = 1; i < sortedActivities.length; i++) {
    const interval = sortedActivities[i].timestamp - sortedActivities[i-1].timestamp
    intervals.push(interval / (1000 * 60 * 60 * 24)) // Convert to days
  }
  
  if (intervals.length === 0) return 1
  
  const averageInterval = intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length
  const variance = intervals.reduce((sum, interval) => sum + Math.pow(interval - averageInterval, 2), 0) / intervals.length
  
  // Lower variance = higher consistency
  const consistency = Math.max(0, 1 - (variance / 10))
  return Math.min(1, consistency)
}

function sortToolsByPattern(tools: string[], patterns: LearningPattern, diagnostics: any[]): string[] {
  // Score each tool based on user patterns
  const toolScores = tools.map(tool => {
    let score = 0
    
    // Prefer tools that match learning style
    if (patterns.learningStyle === 'analytical' && tool.includes('Data')) score += 3
    if (patterns.learningStyle === 'practical' && tool.includes('Operational')) score += 3
    if (patterns.learningStyle === 'social' && tool.includes('Team')) score += 3
    
    // Consider difficulty preference
    if (patterns.difficultyPreference === 'easy' && tool.includes('Data')) score += 2
    if (patterns.difficultyPreference === 'hard' && tool.includes('Financial')) score += 2
    
    // Consider tool complexity (estimated)
    const complexity = {
      'Data Hygiene & Business Clarity': 1,
      'Marketing & Customer Acquisition': 2,
      'Financial Health & Cash Flow': 3,
      'Operational Efficiency': 2,
      'Team & Leadership': 3
    }
    
    if (patterns.difficultyPreference === 'easy' && complexity[tool as keyof typeof complexity] === 1) score += 2
    if (patterns.difficultyPreference === 'hard' && complexity[tool as keyof typeof complexity] === 3) score += 2
    
    return { tool, score }
  })
  
  return toolScores.sort((a, b) => b.score - a.score).map(t => t.tool)
}

function calculateEstimatedTime(sequence: string[], patterns: LearningPattern): number {
  const baseTimePerTool = patterns.optimalDuration
  const totalTime = sequence.length * baseTimePerTool
  
  // Adjust based on learning style
  let adjustment = 1
  switch (patterns.learningStyle) {
    case 'visual': adjustment = 0.9; break
    case 'analytical': adjustment = 1.1; break
    case 'practical': adjustment = 0.8; break
    case 'social': adjustment = 1.0; break
  }
  
  return Math.round(totalTime * adjustment)
}

function generateDifficultyProgression(sequence: string[], patterns: LearningPattern): string[] {
  const difficultyMap = {
    'Data Hygiene & Business Clarity': 'easy',
    'Marketing & Customer Acquisition': 'medium',
    'Financial Health & Cash Flow': 'hard',
    'Operational Efficiency': 'medium',
    'Team & Leadership': 'hard'
  }
  
  return sequence.map(tool => difficultyMap[tool as keyof typeof difficultyMap])
}

function generateExpectedOutcomes(sequence: string[], diagnostics: any[]): string[] {
  const outcomes = []
  
  if (sequence.length > 0) {
    outcomes.push(`Complete ${sequence[0]} to establish a strong foundation`)
  }
  
  if (sequence.length > 1) {
    outcomes.push(`Master ${sequence.slice(1, 3).join(' and ')} for operational excellence`)
  }
  
  if (sequence.length > 3) {
    outcomes.push(`Advanced tools will unlock strategic insights and competitive advantages`)
  }
  
  return outcomes
}

function generatePersonalizedTips(patterns: LearningPattern, sequence: string[]): string[] {
  const tips = []
  
  tips.push(`Study during ${patterns.bestTimeToLearn} for optimal retention`)
  
  if (patterns.learningStyle === 'visual') {
    tips.push('Review charts and graphs in your reports for better understanding')
  }
  
  if (patterns.consistency < 0.7) {
    tips.push('Set a daily reminder to maintain consistent learning habits')
  }
  
  if (sequence.length > 0) {
    tips.push(`Start with ${sequence[0]} as it matches your learning preferences`)
  }
  
  return tips
}

function getNextBestAction(patterns: LearningPattern, diagnostics: any[]): string {
  const incompleteTools = diagnostics.filter(d => !d.completed)
  
  if (incompleteTools.length === 0) {
    return 'All tools completed! Consider retaking diagnostics to improve scores.'
  }
  
  const recommendedTool = incompleteTools[0].toolName
  return `Start ${recommendedTool} during ${patterns.bestTimeToLearn} for best results.`
}

function getSuggestedQuestions(difficulty: string, toolName: string): number {
  const baseQuestions = 10
  switch (difficulty) {
    case 'easy': return Math.max(5, baseQuestions - 3)
    case 'hard': return baseQuestions + 5
    default: return baseQuestions
  }
}

function getEstimatedTime(difficulty: string, attempts: any[]): number {
  const baseTime = 30 // minutes
  const averageTimeSpent = attempts.length > 0 ? 
    attempts.reduce((sum, a) => sum + (a.timeSpent || 0), 0) / attempts.length : 0
  
  switch (difficulty) {
    case 'easy': return Math.max(15, Math.round(baseTime * 0.7))
    case 'hard': return Math.round(baseTime * 1.5)
    default: return Math.round(baseTime)
  }
}

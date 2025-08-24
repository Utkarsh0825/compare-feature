import { getAllDiagnosticProgress, getPhaseData } from '@/lib/dashboard-tracking'
import { getActivities } from '@/lib/activity-manager'

interface BusinessInsight {
  id: string
  title: string
  description: string
  category: 'revenue' | 'efficiency' | 'risk' | 'growth' | 'operations'
  impact: 'high' | 'medium' | 'low'
  roi: number
  timeToImplement: string
  priority: number
  actionItems: string[]
  estimatedSavings: number
  confidence: number
}

interface PriorityMatrix {
  highImpact: BusinessInsight[]
  mediumImpact: BusinessInsight[]
  lowImpact: BusinessInsight[]
  quickWins: BusinessInsight[]
  strategicMoves: BusinessInsight[]
}

interface BusinessImpact {
  totalRevenuePotential: number
  totalTimeSavings: number
  totalRiskReduction: number
  implementationCost: number
  netROI: number
  paybackPeriod: number
}

export async function businessInsights(action: string, data: any): Promise<any> {
  switch (action) {
    case 'get-insights':
      return await generateBusinessInsights(data)
    case 'get-priority-matrix':
      return await generatePriorityMatrix(data)
    case 'get-roi-calculations':
      return await calculateROI(data)
    case 'get-resource-allocation':
      return await getResourceAllocation(data)
    case 'get-implementation-plan':
      return await generateImplementationPlan(data)
    default:
      throw new Error('Unknown action')
  }
}

async function generateBusinessInsights(data: any): Promise<BusinessInsight[]> {
  const diagnostics = getAllDiagnosticProgress()
  const activities = getActivities()
  
  const insights: BusinessInsight[] = []
  
  // Revenue-focused insights
  const revenueInsights = generateRevenueInsights(diagnostics)
  insights.push(...revenueInsights)
  
  // Efficiency insights
  const efficiencyInsights = generateEfficiencyInsights(diagnostics, activities)
  insights.push(...efficiencyInsights)
  
  // Risk reduction insights
  const riskInsights = generateRiskInsights(diagnostics)
  insights.push(...riskInsights)
  
  // Growth insights
  const growthInsights = generateGrowthInsights(diagnostics, activities)
  insights.push(...growthInsights)
  
  // Operations insights
  const operationsInsights = generateOperationsInsights(diagnostics)
  insights.push(...operationsInsights)
  
  // Sort by priority (ROI * confidence)
  insights.sort((a, b) => (b.roi * b.confidence) - (a.roi * a.confidence))
  
  return insights
}

async function generatePriorityMatrix(data: any): Promise<PriorityMatrix> {
  const insights = await generateBusinessInsights(data)
  
  const highImpact = insights.filter(i => i.impact === 'high')
  const mediumImpact = insights.filter(i => i.impact === 'medium')
  const lowImpact = insights.filter(i => i.impact === 'low')
  
  const quickWins = insights.filter(i => 
    i.timeToImplement === '1-2 weeks' && i.roi > 200
  )
  
  const strategicMoves = insights.filter(i => 
    i.timeToImplement === '1-3 months' && i.roi > 500
  )
  
  return {
    highImpact,
    mediumImpact,
    lowImpact,
    quickWins,
    strategicMoves
  }
}

async function calculateROI(data: any): Promise<BusinessImpact> {
  const insights = await generateBusinessInsights(data)
  
  const totalRevenuePotential = insights
    .filter(i => i.category === 'revenue')
    .reduce((sum, i) => sum + i.estimatedSavings, 0)
  
  const totalTimeSavings = insights
    .filter(i => i.category === 'efficiency')
    .reduce((sum, i) => sum + i.estimatedSavings, 0)
  
  const totalRiskReduction = insights
    .filter(i => i.category === 'risk')
    .reduce((sum, i) => sum + i.estimatedSavings, 0)
  
  const implementationCost = calculateImplementationCost(insights)
  const netROI = (totalRevenuePotential + totalTimeSavings + totalRiskReduction - implementationCost) / implementationCost * 100
  const paybackPeriod = implementationCost / ((totalRevenuePotential + totalTimeSavings + totalRiskReduction) / 12) // months
  
  return {
    totalRevenuePotential,
    totalTimeSavings,
    totalRiskReduction,
    implementationCost,
    netROI: Math.round(netROI),
    paybackPeriod: Math.round(paybackPeriod * 10) / 10
  }
}

async function getResourceAllocation(data: any): Promise<any> {
  const insights = await generateBusinessInsights(data)
  const { timeAllocation, budgetAllocation } = data
  
  const resourceRecommendations = {
    immediate: {
      time: '20%',
      budget: '30%',
      focus: 'Quick wins and high-ROI improvements'
    },
    shortTerm: {
      time: '50%',
      budget: '40%',
      focus: 'Medium-term strategic improvements'
    },
    longTerm: {
      time: '30%',
      budget: '30%',
      focus: 'Long-term transformational changes'
    }
  }
  
  const teamAllocation = {
    leadership: 'Strategic oversight and decision-making',
    operations: 'Implementation of efficiency improvements',
    marketing: 'Revenue-generating initiatives',
    finance: 'Risk management and cost optimization'
  }
  
  return {
    resourceRecommendations,
    teamAllocation,
    timeline: generateResourceTimeline(insights)
  }
}

async function generateImplementationPlan(data: any): Promise<any> {
  const insights = await generateBusinessInsights(data)
  
  const phases = [
    {
      phase: 'Phase 1: Quick Wins (Weeks 1-4)',
      focus: 'High-ROI, low-effort improvements',
      insights: insights.filter(i => i.timeToImplement === '1-2 weeks' && i.roi > 150),
      expectedOutcome: 'Immediate impact and momentum building'
    },
    {
      phase: 'Phase 2: Strategic Improvements (Months 2-4)',
      focus: 'Medium-term efficiency and growth initiatives',
      insights: insights.filter(i => i.timeToImplement === '1-3 months' && i.roi > 300),
      expectedOutcome: 'Sustainable growth and operational excellence'
    },
    {
      phase: 'Phase 3: Transformation (Months 5-12)',
      focus: 'Long-term strategic initiatives',
      insights: insights.filter(i => i.timeToImplement === '3-6 months' && i.roi > 500),
      expectedOutcome: 'Market leadership and competitive advantage'
    }
  ]
  
  return {
    phases,
    successMetrics: generateSuccessMetrics(insights),
    riskMitigation: generateRiskMitigation(insights)
  }
}

function generateRevenueInsights(diagnostics: any[]): BusinessInsight[] {
  const insights: BusinessInsight[] = []
  
  // Marketing performance insights
  const marketingDiagnostic = diagnostics.find(d => d.toolName.includes('Marketing'))
  if (marketingDiagnostic && marketingDiagnostic.latestScore < 80) {
    insights.push({
      id: 'marketing-optimization',
      title: 'Marketing Performance Optimization',
      description: 'Your marketing score indicates significant revenue opportunities through improved customer acquisition strategies.',
      category: 'revenue',
      impact: 'high',
      roi: 350,
      timeToImplement: '1-3 months',
      priority: 1,
      actionItems: [
        'Implement customer segmentation strategies',
        'Optimize conversion funnel',
        'Launch targeted marketing campaigns',
        'Improve customer retention programs'
      ],
      estimatedSavings: 25000,
      confidence: 85
    })
  }
  
  // Data-driven insights
  const dataDiagnostic = diagnostics.find(d => d.toolName.includes('Data'))
  if (dataDiagnostic && dataDiagnostic.latestScore < 70) {
    insights.push({
      id: 'data-driven-decisions',
      title: 'Data-Driven Revenue Decisions',
      description: 'Improving data hygiene can lead to better customer insights and increased revenue through targeted strategies.',
      category: 'revenue',
      impact: 'medium',
      roi: 200,
      timeToImplement: '1-2 months',
      priority: 2,
      actionItems: [
        'Clean and validate customer data',
        'Implement analytics tracking',
        'Create customer behavior reports',
        'Develop data-driven pricing strategies'
      ],
      estimatedSavings: 15000,
      confidence: 75
    })
  }
  
  return insights
}

function generateEfficiencyInsights(diagnostics: any[], activities: any[]): BusinessInsight[] {
  const insights: BusinessInsight[] = []
  
  // Operational efficiency
  const operationalDiagnostic = diagnostics.find(d => d.toolName.includes('Operational'))
  if (operationalDiagnostic && operationalDiagnostic.latestScore < 75) {
    insights.push({
      id: 'operational-efficiency',
      title: 'Operational Efficiency Improvements',
      description: 'Streamlining operations can save significant time and reduce costs while improving service quality.',
      category: 'efficiency',
      impact: 'high',
      roi: 280,
      timeToImplement: '2-4 months',
      priority: 1,
      actionItems: [
        'Automate repetitive tasks',
        'Optimize workflow processes',
        'Implement performance metrics',
        'Train staff on efficiency best practices'
      ],
      estimatedSavings: 20000,
      confidence: 80
    })
  }
  
  // Time management insights
  const averageTimeSpent = diagnostics
    .filter(d => d.attempts && d.attempts.length > 0)
    .reduce((sum, d) => {
      const avgTime = d.attempts.reduce((s, a) => s + (a.timeSpent || 0), 0) / d.attempts.length
      return sum + avgTime
    }, 0) / Math.max(diagnostics.length, 1)
  
  if (averageTimeSpent > 1800) { // More than 30 minutes average
    insights.push({
      id: 'time-optimization',
      title: 'Time Management Optimization',
      description: 'Reducing time spent on diagnostics and decision-making can free up resources for revenue-generating activities.',
      category: 'efficiency',
      impact: 'medium',
      roi: 150,
      timeToImplement: '1-2 weeks',
      priority: 3,
      actionItems: [
        'Streamline diagnostic processes',
        'Create decision-making frameworks',
        'Implement time-tracking tools',
        'Set clear priorities and deadlines'
      ],
      estimatedSavings: 8000,
      confidence: 70
    })
  }
  
  return insights
}

function generateRiskInsights(diagnostics: any[]): BusinessInsight[] {
  const insights: BusinessInsight[] = []
  
  // Financial health insights
  const financialDiagnostic = diagnostics.find(d => d.toolName.includes('Financial'))
  if (financialDiagnostic && financialDiagnostic.latestScore < 70) {
    insights.push({
      id: 'financial-risk-management',
      title: 'Financial Risk Management',
      description: 'Improving financial health monitoring can prevent cash flow issues and reduce business risk.',
      category: 'risk',
      impact: 'high',
      roi: 400,
      timeToImplement: '1-2 months',
      priority: 1,
      actionItems: [
        'Implement cash flow monitoring',
        'Create financial forecasting models',
        'Establish emergency funds',
        'Review and optimize expenses'
      ],
      estimatedSavings: 30000,
      confidence: 90
    })
  }
  
  // Data security insights
  const dataDiagnostic = diagnostics.find(d => d.toolName.includes('Data'))
  if (dataDiagnostic && dataDiagnostic.latestScore < 60) {
    insights.push({
      id: 'data-security',
      title: 'Data Security and Compliance',
      description: 'Improving data hygiene and security can prevent costly breaches and ensure regulatory compliance.',
      category: 'risk',
      impact: 'medium',
      roi: 250,
      timeToImplement: '2-3 months',
      priority: 2,
      actionItems: [
        'Implement data backup systems',
        'Establish security protocols',
        'Train staff on data protection',
        'Conduct security audits'
      ],
      estimatedSavings: 18000,
      confidence: 85
    })
  }
  
  return insights
}

function generateGrowthInsights(diagnostics: any[], activities: any[]): BusinessInsight[] {
  const insights: BusinessInsight[] = []
  
  // Team and leadership insights
  const teamDiagnostic = diagnostics.find(d => d.toolName.includes('Team'))
  if (teamDiagnostic && teamDiagnostic.latestScore < 75) {
    insights.push({
      id: 'team-development',
      title: 'Team Development and Leadership',
      description: 'Investing in team development can drive innovation, improve productivity, and support business growth.',
      category: 'growth',
      impact: 'high',
      roi: 320,
      timeToImplement: '3-6 months',
      priority: 2,
      actionItems: [
        'Develop leadership training programs',
        'Implement performance management systems',
        'Create career development paths',
        'Foster innovation culture'
      ],
      estimatedSavings: 22000,
      confidence: 75
    })
  }
  
  // Learning and improvement insights
  const recentActivity = activities.filter(a => 
    Date.now() - a.timestamp < 7 * 24 * 60 * 60 * 1000
  ).length
  
  if (recentActivity < 3) {
    insights.push({
      id: 'continuous-improvement',
      title: 'Continuous Improvement Culture',
      description: 'Establishing a culture of continuous learning and improvement can drive long-term business success.',
      category: 'growth',
      impact: 'medium',
      roi: 180,
      timeToImplement: '1-3 months',
      priority: 3,
      actionItems: [
        'Establish regular learning sessions',
        'Create feedback mechanisms',
        'Implement improvement tracking',
        'Recognize and reward improvements'
      ],
      estimatedSavings: 12000,
      confidence: 65
    })
  }
  
  return insights
}

function generateOperationsInsights(diagnostics: any[]): BusinessInsight[] {
  const insights: BusinessInsight[] = []
  
  // Process optimization
  const completedTools = diagnostics.filter(d => d.completed).length
  if (completedTools < 3) {
    insights.push({
      id: 'process-optimization',
      title: 'Process Optimization and Standardization',
      description: 'Standardizing processes across all business areas can improve consistency and reduce errors.',
      category: 'operations',
      impact: 'medium',
      roi: 200,
      timeToImplement: '2-4 months',
      priority: 2,
      actionItems: [
        'Document key processes',
        'Create standard operating procedures',
        'Implement quality control measures',
        'Train staff on new processes'
      ],
      estimatedSavings: 15000,
      confidence: 70
    })
  }
  
  return insights
}

function calculateImplementationCost(insights: BusinessInsight[]): number {
  const timeCosts = {
    '1-2 weeks': 5000,
    '1-2 months': 15000,
    '1-3 months': 25000,
    '2-4 months': 35000,
    '3-6 months': 50000
  }
  
  return insights.reduce((total, insight) => {
    return total + (timeCosts[insight.timeToImplement as keyof typeof timeCosts] || 20000)
  }, 0)
}

function generateResourceTimeline(insights: BusinessInsight[]): any[] {
  const timeline = []
  const now = new Date()
  
  // Group insights by implementation time
  const quickWins = insights.filter(i => i.timeToImplement === '1-2 weeks')
  const shortTerm = insights.filter(i => i.timeToImplement === '1-2 months' || i.timeToImplement === '1-3 months')
  const longTerm = insights.filter(i => i.timeToImplement === '2-4 months' || i.timeToImplement === '3-6 months')
  
  if (quickWins.length > 0) {
    timeline.push({
      period: 'Immediate (Next 2 weeks)',
      focus: 'Quick wins and immediate impact',
      insights: quickWins,
      expectedROI: quickWins.reduce((sum, i) => sum + i.roi, 0) / quickWins.length
    })
  }
  
  if (shortTerm.length > 0) {
    timeline.push({
      period: 'Short-term (1-3 months)',
      focus: 'Strategic improvements and efficiency gains',
      insights: shortTerm,
      expectedROI: shortTerm.reduce((sum, i) => sum + i.roi, 0) / shortTerm.length
    })
  }
  
  if (longTerm.length > 0) {
    timeline.push({
      period: 'Long-term (3-6 months)',
      focus: 'Transformational changes and competitive advantage',
      insights: longTerm,
      expectedROI: longTerm.reduce((sum, i) => sum + i.roi, 0) / longTerm.length
    })
  }
  
  return timeline
}

function generateSuccessMetrics(insights: BusinessInsight[]): any[] {
  return [
    {
      metric: 'Revenue Growth',
      target: '15% increase',
      measurement: 'Monthly recurring revenue',
      timeline: '6 months'
    },
    {
      metric: 'Operational Efficiency',
      target: '25% improvement',
      measurement: 'Time to complete key processes',
      timeline: '3 months'
    },
    {
      metric: 'Risk Reduction',
      target: '50% decrease',
      measurement: 'Number of operational issues',
      timeline: '12 months'
    },
    {
      metric: 'Customer Satisfaction',
      target: '90% satisfaction rate',
      measurement: 'Customer feedback scores',
      timeline: '3 months'
    }
  ]
}

function generateRiskMitigation(insights: BusinessInsight[]): any[] {
  return [
    {
      risk: 'Implementation delays',
      mitigation: 'Phased approach with clear milestones',
      contingency: 'Adjust timeline and reallocate resources'
    },
    {
      risk: 'Resource constraints',
      mitigation: 'Prioritize high-ROI initiatives first',
      contingency: 'Consider external consultants or contractors'
    },
    {
      risk: 'Resistance to change',
      mitigation: 'Involve team in planning and provide training',
      contingency: 'Implement change management strategies'
    },
    {
      risk: 'Unexpected costs',
      mitigation: 'Build 20% buffer into budget estimates',
      contingency: 'Reassess priorities and adjust scope'
    }
  ]
}

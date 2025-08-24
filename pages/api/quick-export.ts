import { NextApiRequest, NextApiResponse } from 'next'
import JSZip from 'jszip'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const {
      userData,
      diagnosticProgress,
      activities,
      phaseData,
      exportType = 'complete',
      selectedSections = {},
      profileData
    }: {
      userData: any
      diagnosticProgress: any[]
      activities: any[]
      phaseData: any
      exportType: string
      selectedSections: any
      profileData: any
    } = req.body

    // Update user data if profile was provided
    const finalUserData = profileData ? { ...userData, ...profileData } : userData

    // Generate timestamp for filename
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0]
    const zip = new JSZip()

    // Generate main interactive HTML
    if (exportType === 'complete' || selectedSections.executiveSummary) {
      const mainHtml = generateMainInteractiveHTML({
        userData: finalUserData,
        diagnosticProgress,
        activities,
        phaseData
      })
      zip.file(`Complete-Journey-Report-${timestamp}.html`, mainHtml)
    }

    // Generate individual diagnostic HTML reports
    if (exportType === 'complete' || selectedSections.individualReports) {
      for (const diagnostic of diagnosticProgress.filter((d: any) => d.completed)) {
        const diagnosticHtml = generateDiagnosticHTML(diagnostic, finalUserData)
        zip.file(`${diagnostic.toolName.replace(/\s+/g, '-')}-Report-${timestamp}.html`, diagnosticHtml)
      }
    }

    // Generate activity timeline HTML
    if (exportType === 'complete' || selectedSections.activityTimeline) {
      const timelineHtml = generateActivityTimelineHTML(activities, finalUserData)
      zip.file(`Activity-Timeline-${timestamp}.html`, timelineHtml)
    }

    // Generate performance analytics HTML
    if (exportType === 'complete' || selectedSections.performanceAnalytics) {
      const analyticsHtml = generatePerformanceAnalyticsHTML(diagnosticProgress, finalUserData)
      zip.file(`Performance-Analytics-${timestamp}.html`, analyticsHtml)
    }

    // Generate complete JSON data
    if (exportType === 'complete' || selectedSections.completeData) {
      const jsonData = {
        exportDate: new Date().toISOString(),
        userData: finalUserData,
        diagnosticProgress,
        activities,
        phaseData,
        metadata: {
          totalActivities: activities.length,
          completedDiagnostics: diagnosticProgress.filter((d: any) => d.completed).length,
          totalAttempts: diagnosticProgress.reduce((sum: number, d: any) => sum + (d.attemptCount || 0), 0),
          exportType,
          platformVersion: '1.0.0'
        }
      }
      zip.file(`complete-data-export-${timestamp}.json`, JSON.stringify(jsonData, null, 2))
    }

    // Generate README file
    const readmeContent = generateReadmeContent(exportType, selectedSections, timestamp)
    zip.file('README.txt', readmeContent)

    // Generate ZIP file
    const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' })

    // Set response headers
    res.setHeader('Content-Type', 'application/zip')
    res.setHeader('Content-Disposition', `attachment; filename="business-diagnostic-export-${timestamp}.zip"`)
    res.setHeader('Content-Length', zipBuffer.length)

    res.send(zipBuffer)

  } catch (error) {
    console.error('Quick export error:', error)
    res.status(500).json({ error: 'Failed to generate quick export' })
  }
}

function generateMainInteractiveHTML(data: any) {
  const { userData, diagnosticProgress, activities, phaseData } = data
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Complete Business Diagnostic Journey Report</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .toc { page-break-after: always; }
        .toc-item { margin: 10px 0; }
        .page { page-break-before: always; }
        .page:first-child { page-break-before: avoid; }
        .section { margin-bottom: 20px; }
        .metric { display: inline-block; margin: 10px; padding: 10px; border: 1px solid #ccc; }
        .chart { width: 100%; height: 200px; background: #f5f5f5; margin: 10px 0; }
        .activity-item { margin: 5px 0; padding: 5px; border-left: 3px solid #007bff; }
        .diagnostic-card { border: 1px solid #ddd; padding: 15px; margin: 10px 0; }
        .score { font-size: 24px; font-weight: bold; color: #007bff; }
        .improvement { color: #28a745; }
        .decline { color: #dc3545; }
        .nav { position: fixed; top: 0; left: 0; width: 200px; height: 100%; background: #f8f9fa; padding: 20px; overflow-y: auto; }
        .content { margin-left: 220px; }
        .nav a { display: block; padding: 10px; text-decoration: none; color: #333; border-bottom: 1px solid #ddd; }
        .nav a:hover { background: #e9ecef; }
        @media print { .nav { display: none; } .content { margin-left: 0; } }
      </style>
    </head>
    <body>
      <div class="nav">
        <h3>Navigation</h3>
        <a href="#executive">Executive Summary</a>
        <a href="#journey">Business Journey</a>
        <a href="#phase">Phase Assessment</a>
        <a href="#diagnostics">Diagnostics</a>
        <a href="#timeline">Activity Timeline</a>
        <a href="#insights">Insights</a>
      </div>
      
      <div class="content">
        <div class="header">
          <h1>Complete Business Diagnostic Journey Report</h1>
          <p>Generated on ${new Date().toLocaleDateString()}</p>
          <p>User: ${userData?.name || 'Business Owner'}</p>
        </div>

        <div id="executive" class="page">
          <h2>1. Executive Summary</h2>
          <div class="section">
            <h3>Overall Performance</h3>
            <div class="metric">
              <strong>Completed Diagnostics:</strong> ${diagnosticProgress.filter((d: any) => d.completed).length}
            </div>
            <div class="metric">
              <strong>Total Attempts:</strong> ${diagnosticProgress.reduce((sum: number, d: any) => sum + (d.attemptCount || 0), 0)}
            </div>
            <div class="metric">
              <strong>Average Score:</strong> ${Math.round(diagnosticProgress.filter((d: any) => d.completed).reduce((sum: number, d: any) => sum + (d.latestScore || 0), 0) / diagnosticProgress.filter((d: any) => d.completed).length)}%
            </div>
            <div class="metric">
              <strong>Best Score:</strong> ${Math.max(...diagnosticProgress.filter((d: any) => d.completed).map((d: any) => d.latestScore || 0))}%
            </div>
          </div>
        </div>

        <div id="journey" class="page">
          <h2>2. Business Journey Overview</h2>
          <div class="section">
            <p>Your diagnostic journey started on ${new Date(Math.min(...activities.map((a: any) => a.timestamp))).toLocaleDateString()} 
            and includes ${activities.length} total activities.</p>
            
            <h3>Key Milestones:</h3>
            ${activities.filter((a: any) => a.type === 'phase_completed' || a.type === 'diagnostic_completed')
              .map((activity: any) => `<div class="activity-item">${new Date(activity.timestamp).toLocaleDateString()}: ${activity.description}</div>`)
              .join('')}
          </div>
        </div>

        <div id="phase" class="page">
          <h2>3. Phase Assessment Results</h2>
          <div class="section">
            ${phaseData?.completed ? `
              <h3>Current Business Phase: ${phaseData.phase}</h3>
              <div class="score">${phaseData.score}% Completion Score</div>
              <p>Completed on ${new Date(phaseData.completedAt).toLocaleDateString()}</p>
            ` : '<p>Phase assessment not completed</p>'}
          </div>
        </div>

        <div id="diagnostics" class="page">
          <h2>4. Diagnostic Performance Analysis</h2>
          ${diagnosticProgress.filter((d: any) => d.completed).map((diagnostic: any) => `
            <div class="diagnostic-card">
              <h3>${diagnostic.toolName}</h3>
              <div class="score">${diagnostic.latestScore}% Latest Score</div>
              <p><strong>Attempts:</strong> ${diagnostic.attemptCount}</p>
              <p><strong>Best Score:</strong> ${Math.max(...(diagnostic.attempts || []).map((a: any) => a.score))}%</p>
              <p><strong>Average Score:</strong> ${Math.round((diagnostic.attempts || []).reduce((sum: number, a: any) => sum + a.score, 0) / diagnostic.attemptCount)}%</p>
            </div>
          `).join('')}
        </div>

        <div id="timeline" class="page">
          <h2>5. Activity Timeline</h2>
          <div class="section">
            ${activities.map((activity: any) => `
              <div class="activity-item">
                <strong>${new Date(activity.timestamp).toLocaleDateString()} ${new Date(activity.timestamp).toLocaleTimeString()}</strong><br>
                ${activity.description}
              </div>
            `).join('')}
          </div>
        </div>

        <div id="insights" class="page">
          <h2>6. Key Insights & Recommendations</h2>
          <div class="section">
            <h3>Performance Trends:</h3>
            ${diagnosticProgress.filter((d: any) => d.completed).map((diagnostic: any) => {
              const attempts = diagnostic.attempts || []
              if (attempts.length > 1) {
                const firstScore = attempts[0].score
                const lastScore = attempts[attempts.length - 1].score
                const improvement = lastScore - firstScore
                return `
                  <div class="diagnostic-card">
                    <h4>${diagnostic.toolName}</h4>
                    <p>First attempt: ${firstScore}% → Latest attempt: ${lastScore}%</p>
                    <p class="${improvement >= 0 ? 'improvement' : 'decline'}">
                      ${improvement >= 0 ? '+' : ''}${improvement}% overall change
                    </p>
                  </div>
                `
              }
              return ''
            }).join('')}
          </div>
        </div>
      </div>
    </body>
    </html>
  `
}

function generateDiagnosticHTML(diagnostic: any, userData: any) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${diagnostic.toolName} Report</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .score { font-size: 48px; font-weight: bold; color: #007bff; text-align: center; }
        .attempt { border: 1px solid #ddd; padding: 15px; margin: 10px 0; }
        .improvement { color: #28a745; }
        .decline { color: #dc3545; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>${diagnostic.toolName}</h1>
        <p>Report for ${userData?.name || 'Business Owner'}</p>
        <p>Generated on ${new Date().toLocaleDateString()}</p>
      </div>

      <div class="score">${diagnostic.latestScore}%</div>
      <p style="text-align: center; font-size: 18px;">Latest Score</p>

      <h2>Performance Summary</h2>
      <p><strong>Total Attempts:</strong> ${diagnostic.attemptCount}</p>
      <p><strong>Best Score:</strong> ${Math.max(...(diagnostic.attempts || []).map((a: any) => a.score))}%</p>
      <p><strong>Average Score:</strong> ${Math.round((diagnostic.attempts || []).reduce((sum: number, a: any) => sum + a.score, 0) / diagnostic.attemptCount)}%</p>

      <h2>Attempt History</h2>
      ${(diagnostic.attempts || []).map((attempt: any, index: number) => `
        <div class="attempt">
          <h3>Attempt #${index + 1}</h3>
          <p><strong>Score:</strong> ${attempt.score}%</p>
          <p><strong>Completed:</strong> ${new Date(attempt.completedAt).toLocaleDateString()}</p>
          <p><strong>Time Spent:</strong> ${attempt.timeSpent || 0}s</p>
          ${attempt.improvementFromPrevious !== undefined ? `
            <p class="${attempt.improvementFromPrevious >= 0 ? 'improvement' : 'decline'}">
              <strong>Improvement:</strong> ${attempt.improvementFromPrevious >= 0 ? '+' : ''}${attempt.improvementFromPrevious}%
            </p>
          ` : ''}
        </div>
      `).join('')}
    </body>
    </html>
  `
}

function generateActivityTimelineHTML(activities: any[], userData: any) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Activity Timeline</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .activity { border-left: 3px solid #007bff; padding: 10px; margin: 10px 0; }
        .timestamp { color: #666; font-size: 12px; }
        .type { font-weight: bold; color: #007bff; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Complete Activity Timeline</h1>
        <p>For ${userData?.name || 'Business Owner'}</p>
        <p>Generated on ${new Date().toLocaleDateString()}</p>
      </div>

      <h2>Total Activities: ${activities.length}</h2>

      ${activities.map((activity: any) => `
        <div class="activity">
          <div class="timestamp">${new Date(activity.timestamp).toLocaleDateString()} ${new Date(activity.timestamp).toLocaleTimeString()}</div>
          <div class="type">${activity.type.replace('_', ' ').toUpperCase()}</div>
          <div>${activity.description}</div>
        </div>
      `).join('')}
    </body>
    </html>
  `
}

function generatePerformanceAnalyticsHTML(diagnosticProgress: any[], userData: any) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Performance Analytics</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .metric { display: inline-block; margin: 10px; padding: 15px; border: 1px solid #ddd; text-align: center; }
        .improvement { color: #28a745; }
        .decline { color: #dc3545; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Performance Analytics</h1>
        <p>For ${userData?.name || 'Business Owner'}</p>
        <p>Generated on ${new Date().toLocaleDateString()}</p>
      </div>

      <h2>Overall Performance Metrics</h2>
      <div class="metric">
        <strong>Completed Diagnostics</strong><br>
        ${diagnosticProgress.filter((d: any) => d.completed).length}
      </div>
      <div class="metric">
        <strong>Total Attempts</strong><br>
        ${diagnosticProgress.reduce((sum: number, d: any) => sum + (d.attemptCount || 0), 0)}
      </div>
      <div class="metric">
        <strong>Average Score</strong><br>
        ${Math.round(diagnosticProgress.filter((d: any) => d.completed).reduce((sum: number, d: any) => sum + (d.latestScore || 0), 0) / diagnosticProgress.filter((d: any) => d.completed).length)}%
      </div>
      <div class="metric">
        <strong>Best Score</strong><br>
        ${Math.max(...diagnosticProgress.filter((d: any) => d.completed).map((d: any) => d.latestScore || 0))}%
      </div>

      <h2>Individual Diagnostic Analysis</h2>
      ${diagnosticProgress.filter((d: any) => d.completed).map((diagnostic: any) => {
        const attempts = diagnostic.attempts || []
        const firstScore = attempts[0]?.score || 0
        const lastScore = attempts[attempts.length - 1]?.score || 0
        const improvement = lastScore - firstScore
        
        return `
          <div style="border: 1px solid #ddd; padding: 15px; margin: 10px 0;">
            <h3>${diagnostic.toolName}</h3>
            <p><strong>Attempts:</strong> ${diagnostic.attemptCount}</p>
            <p><strong>First Score:</strong> ${firstScore}%</p>
            <p><strong>Latest Score:</strong> ${lastScore}%</p>
            <p class="${improvement >= 0 ? 'improvement' : 'decline'}">
              <strong>Overall Change:</strong> ${improvement >= 0 ? '+' : ''}${improvement}%
            </p>
          </div>
        `
      }).join('')}
    </body>
    </html>
  `
}

function generateReadmeContent(exportType: string, selectedSections: any, timestamp: string) {
  return `
BUSINESS DIAGNOSTIC EXPORT - ${timestamp}

This ZIP file contains your complete business diagnostic journey data.

EXPORT TYPE: ${exportType.toUpperCase()} (QUICK HTML VERSION)

INCLUDED FILES:
${exportType === 'complete' ? `
- Complete-Journey-Report-${timestamp}.html: Interactive main report with navigation
- Activity-Timeline-${timestamp}.html: Complete chronological log of all activities
- Performance-Analytics-${timestamp}.html: Detailed performance analysis and trends
- [Diagnostic Name]-Report-${timestamp}.html: Individual reports for each completed diagnostic
- complete-data-export-${timestamp}.json: Raw data in JSON format for further analysis
` : `
${selectedSections.executiveSummary ? '- Executive Summary HTML\n' : ''}
${selectedSections.activityTimeline ? '- Activity Timeline HTML\n' : ''}
${selectedSections.performanceAnalytics ? '- Performance Analytics HTML\n' : ''}
${selectedSections.individualReports ? '- Individual Diagnostic Reports\n' : ''}
${selectedSections.completeData ? '- Complete Data JSON\n' : ''}
`}

HOW TO USE:
1. Extract all files from this ZIP
2. Open the main HTML report in your browser for an overview
3. Use individual HTML files for detailed analysis
4. Use the JSON file for data analysis or import into other tools
5. To print as PDF: Use browser's "Print to PDF" function

DATA INCLUDED:
- All diagnostic attempts and scores
- Complete activity timeline
- Performance trends and analytics
- Insights and recommendations
- Phase assessment results

Generated on: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
  `
}

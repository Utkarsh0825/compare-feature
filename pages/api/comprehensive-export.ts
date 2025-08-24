import { NextApiRequest, NextApiResponse } from 'next'
import puppeteer from 'puppeteer'
import JSZip from 'jszip'
import fs from 'fs'
import path from 'path'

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

    // Generate main interactive PDF
    if (exportType === 'complete' || selectedSections.executiveSummary) {
      const mainPdfBuffer = await generateMainInteractivePDF({
        userData: finalUserData,
        diagnosticProgress,
        activities,
        phaseData
      })
      zip.file(`Complete-Journey-Report-${timestamp}.pdf`, mainPdfBuffer)
    }

    // Generate individual diagnostic reports
    if (exportType === 'complete' || selectedSections.individualReports) {
      for (const diagnostic of diagnosticProgress.filter((d: any) => d.completed)) {
        const diagnosticPdfBuffer = await generateDiagnosticReport(diagnostic, finalUserData)
        zip.file(`${diagnostic.toolName.replace(/\s+/g, '-')}-Report-${timestamp}.pdf`, diagnosticPdfBuffer)
      }
    }

    // Generate activity timeline PDF
    if (exportType === 'complete' || selectedSections.activityTimeline) {
      const timelinePdfBuffer = await generateActivityTimelinePDF(activities, finalUserData)
      zip.file(`Activity-Timeline-${timestamp}.pdf`, timelinePdfBuffer)
    }

    // Generate performance analytics PDF
    if (exportType === 'complete' || selectedSections.performanceAnalytics) {
      const analyticsPdfBuffer = await generatePerformanceAnalyticsPDF(diagnosticProgress, finalUserData)
      zip.file(`Performance-Analytics-${timestamp}.pdf`, analyticsPdfBuffer)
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
    console.error('Comprehensive export error:', error)
    res.status(500).json({ error: 'Failed to generate comprehensive export' })
  }
}

async function generateMainInteractivePDF(data: any) {
  // Use a lightweight approach - generate HTML and let browser handle PDF conversion
  const html = generateMainInteractiveHTML(data)
  
  // For faster generation, return HTML content that can be converted to PDF client-side
  // or use a simpler PDF generation approach
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  })
  const page = await browser.newPage()
  
  await page.setContent(html, { waitUntil: 'domcontentloaded' })
  
  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' },
    preferCSSPageSize: true
  })
  
  await browser.close()
  return pdfBuffer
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
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body { 
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; 
          line-height: 1.6; 
          color: #1f2937; 
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          background: white;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          border-radius: 12px;
          overflow: hidden;
        }
        
        .header { 
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 60px 40px;
          text-align: center;
          position: relative;
        }
        
        .header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="white" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="white" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
        }
        
        .header h1 { 
          font-size: 2.5rem; 
          font-weight: 700; 
          margin-bottom: 10px;
          position: relative;
          z-index: 1;
        }
        
        .header p { 
          font-size: 1.1rem; 
          opacity: 0.9;
          position: relative;
          z-index: 1;
        }
        
        .toc { 
          background: #f8fafc; 
          padding: 40px;
          page-break-after: always;
        }
        
        .toc h2 { 
          color: #1f2937; 
          font-size: 1.8rem; 
          margin-bottom: 30px;
          text-align: center;
        }
        
        .toc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }
        
        .toc-item { 
          background: white;
          padding: 20px;
          border-radius: 8px;
          border-left: 4px solid #667eea;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          transition: transform 0.2s;
        }
        
        .toc-item:hover {
          transform: translateY(-2px);
        }
        
        .toc-item h3 {
          color: #667eea;
          font-weight: 600;
          margin-bottom: 8px;
        }
        
        .toc-item p {
          color: #6b7280;
          font-size: 0.9rem;
        }
        
        .page { 
          padding: 40px;
          page-break-before: always;
        }
        
        .page:first-child { page-break-before: avoid; }
        
        .section { margin-bottom: 30px; }
        
        .section h2 { 
          color: #1f2937; 
          font-size: 1.8rem; 
          margin-bottom: 20px;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 10px;
        }
        
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin: 30px 0;
        }
        
        .metric { 
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          padding: 25px;
          border-radius: 12px;
          text-align: center;
          border: 1px solid #e2e8f0;
          position: relative;
          overflow: hidden;
        }
        
        .metric::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #667eea, #764ba2);
        }
        
        .metric-value {
          font-size: 2rem;
          font-weight: 700;
          color: #667eea;
          margin-bottom: 8px;
        }
        
        .metric-label {
          color: #6b7280;
          font-size: 0.9rem;
          font-weight: 500;
        }
        
        .activity-item { 
          background: white;
          margin: 15px 0; 
          padding: 20px; 
          border-left: 4px solid #667eea;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        
        .activity-timestamp {
          color: #6b7280;
          font-size: 0.8rem;
          font-weight: 500;
          margin-bottom: 5px;
        }
        
        .activity-description {
          color: #1f2937;
          font-weight: 500;
        }
        
        .diagnostic-card { 
          background: white;
          border: 1px solid #e5e7eb; 
          padding: 25px; 
          margin: 20px 0;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          position: relative;
          overflow: hidden;
        }
        
        .diagnostic-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #10b981, #059669);
        }
        
        .diagnostic-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .diagnostic-title {
          font-size: 1.3rem;
          font-weight: 600;
          color: #1f2937;
        }
        
        .score { 
          font-size: 2.5rem; 
          font-weight: 700; 
          color: #10b981;
          text-align: center;
        }
        
        .score-label {
          text-align: center;
          color: #6b7280;
          font-size: 0.9rem;
          margin-top: 5px;
        }
        
        .improvement { color: #10b981; font-weight: 600; }
        .decline { color: #ef4444; font-weight: 600; }
        
        .progress-bar {
          width: 100%;
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
          margin: 10px 0;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981, #059669);
          border-radius: 4px;
          transition: width 0.3s ease;
        }
        
        .chart-container {
          background: #f8fafc;
          padding: 30px;
          border-radius: 12px;
          margin: 20px 0;
          border: 1px solid #e2e8f0;
        }
        
        .chart-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 20px;
          text-align: center;
        }
        
        .chart-placeholder {
          height: 200px;
          background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
          font-weight: 500;
        }
        
        @media print {
          body { background: white; }
          .container { box-shadow: none; border-radius: 0; }
          .header { background: #667eea !important; }
          .metric::before, .diagnostic-card::before { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📊 Business Diagnostic Journey Report</h1>
          <p>Generated on ${new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</p>
          <p>Prepared for: ${userData?.name || 'Business Owner'}</p>
        </div>

        <div class="toc">
          <h2>📋 Table of Contents</h2>
          <div class="toc-grid">
            <div class="toc-item">
              <h3>📈 Executive Summary</h3>
              <p>Key performance metrics and overview</p>
            </div>
            <div class="toc-item">
              <h3>🚀 Business Journey</h3>
              <p>Complete timeline and milestones</p>
            </div>
            <div class="toc-item">
              <h3>🎯 Phase Assessment</h3>
              <p>Current business phase analysis</p>
            </div>
            <div class="toc-item">
              <h3>📊 Diagnostic Analysis</h3>
              <p>Detailed performance breakdown</p>
            </div>
            <div class="toc-item">
              <h3>⏰ Activity Timeline</h3>
              <p>Chronological activity log</p>
            </div>
            <div class="toc-item">
              <h3>💡 Insights & Recommendations</h3>
              <p>Key insights and next steps</p>
            </div>
          </div>
        </div>

              <div class="page">
          <h2>📈 Executive Summary</h2>
          <div class="section">
            <p style="font-size: 1.1rem; color: #6b7280; margin-bottom: 30px;">
              This comprehensive report provides a detailed analysis of your business diagnostic journey, 
              highlighting key performance metrics, trends, and actionable insights to drive your business forward.
            </p>
            
            <div class="metrics-grid">
              <div class="metric">
                <div class="metric-value">${diagnosticProgress.filter((d: any) => d.completed).length}</div>
                <div class="metric-label">Completed Diagnostics</div>
              </div>
              <div class="metric">
                <div class="metric-value">${diagnosticProgress.reduce((sum: number, d: any) => sum + (d.attemptCount || 0), 0)}</div>
                <div class="metric-label">Total Attempts</div>
              </div>
              <div class="metric">
                <div class="metric-value">${Math.round(diagnosticProgress.filter((d: any) => d.completed).reduce((sum: number, d: any) => sum + (d.latestScore || 0), 0) / diagnosticProgress.filter((d: any) => d.completed).length)}%</div>
                <div class="metric-label">Average Score</div>
              </div>
              <div class="metric">
                <div class="metric-value">${Math.max(...diagnosticProgress.filter((d: any) => d.completed).map((d: any) => d.latestScore || 0))}%</div>
                <div class="metric-label">Best Score</div>
              </div>
            </div>
            
            <div class="chart-container">
              <div class="chart-title">Performance Overview</div>
              <div class="chart-placeholder">
                📊 Performance visualization would appear here
              </div>
            </div>
          </div>
        </div>

      <div class="page">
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

      <div class="page">
        <h2>3. Phase Assessment Results</h2>
        <div class="section">
          ${phaseData?.completed ? `
            <h3>Current Business Phase: ${phaseData.phase}</h3>
            <div class="score">${phaseData.score}% Completion Score</div>
            <p>Completed on ${new Date(phaseData.completedAt).toLocaleDateString()}</p>
          ` : '<p>Phase assessment not completed</p>'}
        </div>
      </div>

              <div class="page">
          <h2>📊 Diagnostic Performance Analysis</h2>
          <div class="section">
            <p style="font-size: 1.1rem; color: #6b7280; margin-bottom: 30px;">
              Detailed breakdown of your performance across all diagnostic tools, showing progress, trends, and areas for improvement.
            </p>
            
            ${diagnosticProgress.filter((d: any) => d.completed).map((diagnostic: any) => `
              <div class="diagnostic-card">
                <div class="diagnostic-header">
                  <div class="diagnostic-title">${diagnostic.toolName}</div>
                  <div class="score">${diagnostic.latestScore}%</div>
                </div>
                <div class="score-label">Latest Score</div>
                
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${diagnostic.latestScore}%"></div>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; margin-top: 20px;">
                  <div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: #667eea;">${diagnostic.attemptCount}</div>
                    <div style="color: #6b7280; font-size: 0.9rem;">Total Attempts</div>
                  </div>
                  <div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: #10b981;">${Math.max(...(diagnostic.attempts || []).map((a: any) => a.score))}%</div>
                    <div style="color: #6b7280; font-size: 0.9rem;">Best Score</div>
                  </div>
                  <div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: #f59e0b;">${Math.round((diagnostic.attempts || []).reduce((sum: number, a: any) => sum + a.score, 0) / diagnostic.attemptCount)}%</div>
                    <div style="color: #6b7280; font-size: 0.9rem;">Average Score</div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

      <div class="page">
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

      <div class="page">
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
    </body>
    </html>
  `
}

async function generateDiagnosticReport(diagnostic: any, userData: any) {
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  })
  const page = await browser.newPage()
  
  const html = generateDiagnosticHTML(diagnostic, userData)
  await page.setContent(html, { waitUntil: 'domcontentloaded' })
  
  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' },
    preferCSSPageSize: true
  })
  
  await browser.close()
  return pdfBuffer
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

async function generateActivityTimelinePDF(activities: any[], userData: any) {
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  })
  const page = await browser.newPage()
  
  const html = generateActivityTimelineHTML(activities, userData)
  await page.setContent(html, { waitUntil: 'domcontentloaded' })
  
  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' },
    preferCSSPageSize: true
  })
  
  await browser.close()
  return pdfBuffer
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

      ${activities.map(activity => `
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

async function generatePerformanceAnalyticsPDF(diagnosticProgress: any[], userData: any) {
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  })
  const page = await browser.newPage()
  
  const html = generatePerformanceAnalyticsHTML(diagnosticProgress, userData)
  await page.setContent(html, { waitUntil: 'domcontentloaded' })
  
  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' },
    preferCSSPageSize: true
  })
  
  await browser.close()
  return pdfBuffer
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
        ${diagnosticProgress.filter(d => d.completed).length}
      </div>
      <div class="metric">
        <strong>Total Attempts</strong><br>
        ${diagnosticProgress.reduce((sum, d) => sum + (d.attemptCount || 0), 0)}
      </div>
      <div class="metric">
        <strong>Average Score</strong><br>
        ${Math.round(diagnosticProgress.filter(d => d.completed).reduce((sum, d) => sum + (d.latestScore || 0), 0) / diagnosticProgress.filter(d => d.completed).length)}%
      </div>
      <div class="metric">
        <strong>Best Score</strong><br>
        ${Math.max(...diagnosticProgress.filter(d => d.completed).map(d => d.latestScore || 0))}%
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

EXPORT TYPE: ${exportType.toUpperCase()}

INCLUDED FILES:
${exportType === 'complete' ? `
- Complete-Journey-Report-${timestamp}.pdf: Interactive main report with clickable navigation
- Activity-Timeline-${timestamp}.pdf: Complete chronological log of all activities
- Performance-Analytics-${timestamp}.pdf: Detailed performance analysis and trends
- [Diagnostic Name]-Report-${timestamp}.pdf: Individual reports for each completed diagnostic
- complete-data-export-${timestamp}.json: Raw data in JSON format for further analysis
` : `
${selectedSections.executiveSummary ? '- Executive Summary PDF\n' : ''}
${selectedSections.activityTimeline ? '- Activity Timeline PDF\n' : ''}
${selectedSections.performanceAnalytics ? '- Performance Analytics PDF\n' : ''}
${selectedSections.individualReports ? '- Individual Diagnostic Reports\n' : ''}
${selectedSections.completeData ? '- Complete Data JSON\n' : ''}
`}

HOW TO USE:
1. Extract all files from this ZIP
2. Open the main PDF report for an overview
3. Use individual PDFs for detailed analysis
4. Use the JSON file for data analysis or import into other tools

DATA INCLUDED:
- All diagnostic attempts and scores
- Complete activity timeline
- Performance trends and analytics
- Insights and recommendations
- Phase assessment results

Generated on: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
  `
}

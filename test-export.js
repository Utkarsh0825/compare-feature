const fetch = require('node-fetch');

async function testComprehensiveExport() {
  try {
    console.log('Testing comprehensive export API...');
    
    const testData = {
      userData: {
        name: 'Test User',
        email: 'test@example.com',
        businessName: 'Test Business',
        businessType: 'Technology'
      },
      diagnosticProgress: [
        {
          toolName: 'Data Hygiene & Business Clarity',
          completed: true,
          latestScore: 75,
          attemptCount: 2,
          attempts: [
            {
              attemptNumber: 1,
              score: 60,
              completedAt: Date.now() - 86400000,
              startedAt: Date.now() - 86400000 - 300000,
              timeSpent: 300,
              questionsAnswered: 10,
              totalQuestions: 10
            },
            {
              attemptNumber: 2,
              score: 75,
              completedAt: Date.now(),
              startedAt: Date.now() - 600000,
              timeSpent: 600,
              questionsAnswered: 10,
              totalQuestions: 10,
              improvementFromPrevious: 15,
              trend: 'improving'
            }
          ]
        }
      ],
      activities: [
        {
          type: 'phase_started',
          description: 'Started Phase Assessment',
          timestamp: Date.now() - 172800000
        },
        {
          type: 'phase_completed',
          description: 'Phase Assessment completed (100%)',
          timestamp: Date.now() - 86400000
        },
        {
          type: 'diagnostic_started',
          description: 'Started Data Hygiene & Business Clarity Diagnostic',
          timestamp: Date.now() - 86400000
        },
        {
          type: 'diagnostic_completed',
          description: 'Completed Data Hygiene & Business Clarity Diagnostic (75%)',
          timestamp: Date.now()
        }
      ],
      phaseData: {
        completed: true,
        phase: 'Integration',
        score: 100,
        completedAt: Date.now() - 86400000
      },
      exportType: 'complete',
      selectedSections: {},
      profileData: null
    };

    const response = await fetch('http://localhost:3000/api/comprehensive-export', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData),
    });

    if (response.ok) {
      const buffer = await response.buffer();
      console.log('✅ Comprehensive export successful!');
      console.log(`📦 Generated ZIP file size: ${buffer.length} bytes`);
      console.log(`📄 Content-Type: ${response.headers.get('content-type')}`);
      console.log(`📋 Content-Disposition: ${response.headers.get('content-disposition')}`);
    } else {
      const errorText = await response.text();
      console.error('❌ Comprehensive export failed:', response.status, errorText);
    }
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testComprehensiveExport();

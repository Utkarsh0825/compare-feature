"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Database, 
  Link, 
  Download, 
  Upload, 
  RefreshCw, 
  CheckCircle,
  AlertTriangle,
  Clock,
  BarChart3,
  Zap,
  Eye,
  Settings,
  ExternalLink,
  FileText,
  Calendar
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface DataIntegrationPageProps {
  onBack: () => void
}

export default function DataIntegrationPage({ onBack }: DataIntegrationPageProps) {
  const [integrationData, setIntegrationData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<string>('connections')

  useEffect(() => {
    generateIntegrationData()
  }, [])

  const generateIntegrationData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Generate connected tools
    const connectedTools = [
      {
        id: 'google-analytics',
        name: 'Google Analytics',
        description: 'Website traffic and user behavior data',
        status: 'connected',
        lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        syncFrequency: 'hourly',
        dataPoints: 1250,
        icon: '📊',
        category: 'Analytics'
      },
      {
        id: 'hubspot',
        name: 'HubSpot CRM',
        description: 'Customer relationship management data',
        status: 'connected',
        lastSync: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        syncFrequency: 'hourly',
        dataPoints: 890,
        icon: '👥',
        category: 'CRM'
      },
      {
        id: 'quickbooks',
        name: 'QuickBooks',
        description: 'Financial and accounting data',
        status: 'connected',
        lastSync: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        syncFrequency: 'daily',
        dataPoints: 456,
        icon: '💰',
        category: 'Finance'
      },
      {
        id: 'mailchimp',
        name: 'Mailchimp',
        description: 'Email marketing and campaign data',
        status: 'pending',
        lastSync: null,
        syncFrequency: 'daily',
        dataPoints: 0,
        icon: '📧',
        category: 'Marketing'
      },
      {
        id: 'slack',
        name: 'Slack',
        description: 'Team communication and collaboration',
        status: 'disconnected',
        lastSync: null,
        syncFrequency: 'realtime',
        dataPoints: 0,
        icon: '💬',
        category: 'Communication'
      }
    ]
    
    // Generate sync history
    const syncHistory = [
      {
        id: 1,
        tool: 'Google Analytics',
        status: 'success',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        recordsProcessed: 1250,
        duration: '45s',
        icon: '📊'
      },
      {
        id: 2,
        tool: 'HubSpot CRM',
        status: 'success',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        recordsProcessed: 890,
        duration: '32s',
        icon: '👥'
      },
      {
        id: 3,
        tool: 'QuickBooks',
        status: 'success',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        recordsProcessed: 456,
        duration: '28s',
        icon: '💰'
      },
      {
        id: 4,
        tool: 'Mailchimp',
        status: 'failed',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        recordsProcessed: 0,
        duration: '0s',
        icon: '📧',
        error: 'Authentication failed'
      }
    ]
    
    // Generate export options
    const exportOptions = [
      {
        id: 'pdf',
        name: 'PDF Report',
        description: 'Comprehensive business report in PDF format',
        format: 'PDF',
        lastExport: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        size: '2.4 MB',
        icon: '📄'
      },
      {
        id: 'excel',
        name: 'Excel Spreadsheet',
        description: 'Raw data in Excel format for analysis',
        format: 'XLSX',
        lastExport: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        size: '1.8 MB',
        icon: '📊'
      },
      {
        id: 'csv',
        name: 'CSV Data',
        description: 'Comma-separated values for database import',
        format: 'CSV',
        lastExport: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        size: '956 KB',
        icon: '📋'
      },
      {
        id: 'json',
        name: 'JSON API',
        description: 'Structured data for API integration',
        format: 'JSON',
        lastExport: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        size: '1.2 MB',
        icon: '🔗'
      }
    ]
    
    // Generate integration statistics
    const integrationStats = {
      totalConnections: connectedTools.length,
      activeConnections: connectedTools.filter(t => t.status === 'connected').length,
      totalDataPoints: connectedTools.reduce((sum, tool) => sum + tool.dataPoints, 0),
      lastSync: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      syncSuccessRate: 85,
      dataVolume: '3.2 GB'
    }
    
    // Generate available integrations
    const availableIntegrations = [
      {
        id: 'salesforce',
        name: 'Salesforce',
        description: 'Customer relationship management',
        category: 'CRM',
        status: 'available',
        icon: '☁️'
      },
      {
        id: 'zapier',
        name: 'Zapier',
        description: 'Automation and workflow integration',
        category: 'Automation',
        status: 'available',
        icon: '⚡'
      },
      {
        id: 'trello',
        name: 'Trello',
        description: 'Project management and task tracking',
        category: 'Productivity',
        status: 'available',
        icon: '📋'
      },
      {
        id: 'asana',
        name: 'Asana',
        description: 'Team collaboration and project management',
        category: 'Productivity',
        status: 'coming-soon',
        icon: '🎯'
      }
    ]
    
    // Generate recommendations
    const recommendations = [
      {
        type: 'connection',
        title: 'Connect Mailchimp',
        description: 'Integrate email marketing data for better insights',
        action: 'Connect Mailchimp',
        impact: 'High'
      },
      {
        type: 'sync',
        title: 'Optimize Sync Frequency',
        description: 'Increase QuickBooks sync frequency for real-time financial data',
        action: 'Change to hourly sync',
        impact: 'Medium'
      },
      {
        type: 'export',
        title: 'Schedule Weekly Reports',
        description: 'Automate weekly PDF report generation',
        action: 'Set up automation',
        impact: 'Low'
      }
    ]
    
    const data = {
      connectedTools,
      syncHistory,
      exportOptions,
      integrationStats,
      availableIntegrations,
      recommendations,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setIntegrationData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Setting up data integrations...</p>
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
                  <Database className="w-6 h-6 text-gray-600" />
                  Data Integration
                </h1>
                <p className="text-muted-foreground">Seamless integration with your existing business tools</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {integrationData?.integrationStats.activeConnections}/{integrationData?.integrationStats.totalConnections} Connected
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{integrationData?.integrationStats.syncSuccessRate}%</p>
                <p className="text-xs text-muted-foreground">Sync Success</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Integration Overview */}
            <Card className="bg-gradient-to-br from-gray-50 to-blue-50 border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Link className="w-5 h-5 text-gray-600" />
                  Integration Overview
                </CardTitle>
                <CardDescription>
                  Summary of your connected tools and data synchronization
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Connected Tools</p>
                    <p className="text-3xl font-bold text-blue-600">{integrationData?.integrationStats.activeConnections}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Data Points</p>
                    <p className="text-3xl font-bold text-green-600">{integrationData?.integrationStats.totalDataPoints.toLocaleString()}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Sync Success</p>
                    <p className="text-3xl font-bold text-purple-600">{integrationData?.integrationStats.syncSuccessRate}%</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Data Volume</p>
                    <p className="text-3xl font-bold text-orange-600">{integrationData?.integrationStats.dataVolume}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Connected Tools */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Link className="w-5 h-5 text-blue-600" />
                  Connected Tools
                </CardTitle>
                <CardDescription>
                  Your currently connected business applications and their sync status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {integrationData?.connectedTools.map((tool: any, index: number) => (
                    <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                      <span className="text-2xl">{tool.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{tool.name}</h4>
                          <Badge variant={
                            tool.status === 'connected' ? 'default' :
                            tool.status === 'pending' ? 'secondary' :
                            'destructive'
                          }>
                            {tool.status}
                          </Badge>
                          <Badge variant="outline">{tool.category}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{tool.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Sync: {tool.syncFrequency}</span>
                          <span>Data: {tool.dataPoints.toLocaleString()} points</span>
                          {tool.lastSync && (
                            <span>Last sync: {new Date(tool.lastSync).toLocaleString()}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {tool.status === 'connected' && (
                          <Button size="sm" variant="outline">
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Sync Now
                          </Button>
                        )}
                        {tool.status === 'disconnected' && (
                          <Button size="sm" variant="outline">
                            <Link className="w-4 h-4 mr-2" />
                            Connect
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <Settings className="w-4 h-4 mr-2" />
                          Settings
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Export Options */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="w-5 h-5 text-green-600" />
                  Export Options
                </CardTitle>
                <CardDescription>
                  Export your data in various formats for analysis and sharing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {integrationData?.exportOptions.map((option: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{option.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-medium">{option.name}</h4>
                          <p className="text-sm text-muted-foreground">{option.description}</p>
                        </div>
                        <Badge variant="outline">{option.format}</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Last Export:</span>
                          <span>{new Date(option.lastExport).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>File Size:</span>
                          <span>{option.size}</span>
                        </div>
                        <Button size="sm" className="w-full">
                          <Download className="w-4 h-4 mr-2" />
                          Export {option.format}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Sync History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-blue-600" />
                  Recent Syncs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {integrationData?.syncHistory.slice(0, 5).map((sync: any, index: number) => (
                    <div key={index} className="flex items-center gap-3 p-2 border rounded-lg">
                      <span className="text-lg">{sync.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{sync.tool}</span>
                          <Badge variant={sync.status === 'success' ? 'default' : 'destructive'}>
                            {sync.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{sync.recordsProcessed} records</span>
                          <span>•</span>
                          <span>{sync.duration}</span>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(sync.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Available Integrations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ExternalLink className="w-5 h-5 text-purple-600" />
                  Available Integrations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {integrationData?.availableIntegrations.map((integration: any, index: number) => (
                    <div key={index} className="flex items-center gap-3 p-2 border rounded-lg">
                      <span className="text-lg">{integration.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{integration.name}</span>
                          <Badge variant={integration.status === 'available' ? 'default' : 'secondary'}>
                            {integration.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{integration.description}</p>
                      </div>
                      {integration.status === 'available' && (
                        <Button size="sm" variant="outline">
                          <Link className="w-4 h-4 mr-2" />
                          Connect
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Sync All Data
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Export All Data
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Integration Settings
                  </Button>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Data Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {integrationData?.recommendations.map((rec: any, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={rec.impact === 'High' ? 'destructive' : 'secondary'}>
                          {rec.impact} Impact
                        </Badge>
                        <span className="font-medium">{rec.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{rec.description}</p>
                      <p className="text-sm font-medium text-blue-800">{rec.action}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

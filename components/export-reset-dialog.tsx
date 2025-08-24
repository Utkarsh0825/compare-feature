"use client"
import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Download, FileText, BarChart3, Clock, Activity, User, Mail, Building } from 'lucide-react'

interface ExportResetDialogProps {
  open: boolean
  onClose: () => void
  onExportJson: () => void
  onExportPdf: () => void
  onExportZip: (exportType?: string, selectedSections?: any, profileData?: any) => void
  onReset: () => void
  userData: any
  diagnosticProgress: any[]
  activities: any[]
}

export function ExportResetDialog({
  open,
  onClose,
  onExportJson,
  onExportPdf,
  onExportZip,
  onReset,
  userData,
  diagnosticProgress,
  activities
}: ExportResetDialogProps) {
  const [exportType, setExportType] = useState<'quick' | 'complete' | 'custom'>('complete')
  const [isExporting, setIsExporting] = useState(false)
  const [showProfileForm, setShowProfileForm] = useState(false)
  const [profileData, setProfileData] = useState({
    name: userData?.name || '',
    email: userData?.email || '',
    businessName: userData?.businessName || '',
    businessType: userData?.businessType || ''
  })
  const [selectedSections, setSelectedSections] = useState({
    executiveSummary: true,
    activityTimeline: true,
    performanceAnalytics: true,
    individualReports: true,
    completeData: true
  })
  const [showResetConfirmation, setShowResetConfirmation] = useState(false)

  const hasUserDetails = userData?.name && userData?.email

  const handleExport = async () => {
    setIsExporting(true)
    try {
      if (exportType === 'complete' && !hasUserDetails && !showProfileForm) {
        setShowProfileForm(true)
        setIsExporting(false)
        return
      }

      // Update user data if profile was completed
      if (showProfileForm && profileData.name && profileData.email) {
        // Save profile data
        const updatedUserData = { ...userData, ...profileData }
        localStorage.setItem('nblk_user_data', JSON.stringify(updatedUserData))
      }

      // Generate comprehensive export
      await onExportZip(exportType, selectedSections, showProfileForm ? profileData : null)
      
      // Show confirmation before reset
      setShowResetConfirmation(true)
    } catch (error) {
      console.error('Export failed:', error)
    } finally {
      setIsExporting(false)
    }
  }

  const handleConfirmReset = () => {
    onReset()
    onClose()
  }

  const handleReset = () => {
    if (exportType === 'complete' && !hasUserDetails && !showProfileForm) {
      setShowProfileForm(true)
      return
    }
    
    // Update user data if profile was completed
    if (showProfileForm && profileData.name && profileData.email) {
      const updatedUserData = { ...userData, ...profileData }
      localStorage.setItem('nblk_user_data', JSON.stringify(updatedUserData))
    }
    
    onReset()
    onClose()
  }

  const businessTypes = [
    'Retail',
    'E-commerce',
    'Service Business',
    'Consulting',
    'Manufacturing',
    'Technology',
    'Healthcare',
    'Education',
    'Restaurant',
    'Real Estate',
    'Other'
  ]

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card border border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-foreground">
            Export & Reset Dashboard
          </DialogTitle>
        </DialogHeader>

        {!showProfileForm ? (
          <div className="space-y-6">
            {/* Export Options */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Choose Export Type</h3>
              
              <div className="grid gap-4">
                                 <div className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                   exportType === 'quick' ? 'border-blue-500 bg-blue-50/10' : 'border-border'
                 }`} onClick={() => setExportType('quick')}>
                   <div className="flex items-center gap-3">
                     <FileText className="w-5 h-5 text-blue-500" />
                     <div>
                       <h4 className="font-medium text-foreground">Quick Export</h4>
                       <p className="text-sm text-muted-foreground">Fast HTML export for instant download</p>
                     </div>
                   </div>
                 </div>

                                 <div className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                   exportType === 'complete' ? 'border-blue-500 bg-blue-50/10' : 'border-border'
                 }`} onClick={() => setExportType('complete')}>
                   <div className="flex items-center gap-3">
                     <Download className="w-5 h-5 text-green-500" />
                     <div>
                       <h4 className="font-medium text-foreground">Complete Export (Recommended)</h4>
                       <p className="text-sm text-muted-foreground">Beautiful PDF reports with professional styling</p>
                     </div>
                   </div>
                 </div>

                <div className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  exportType === 'custom' ? 'border-blue-500 bg-blue-50/10' : 'border-border'
                }`} onClick={() => setExportType('custom')}>
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5 text-purple-500" />
                    <div>
                      <h4 className="font-medium text-foreground">Custom Export</h4>
                      <p className="text-sm text-muted-foreground">Choose which sections to include</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Export Options */}
            {exportType === 'custom' && (
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Select Sections</h4>
                <div className="space-y-3">
                  {Object.entries(selectedSections).map(([key, value]) => (
                    <div key={key} className="flex items-center space-x-2">
                      <Checkbox
                        id={key}
                        checked={value}
                        onCheckedChange={(checked) => 
                          setSelectedSections(prev => ({ ...prev, [key]: checked as boolean }))
                        }
                      />
                      <Label htmlFor={key} className="text-sm text-foreground">
                        {key === 'executiveSummary' && 'Executive Summary'}
                        {key === 'activityTimeline' && 'Activity Timeline'}
                        {key === 'performanceAnalytics' && 'Performance Analytics'}
                        {key === 'individualReports' && 'Individual Diagnostic Reports'}
                        {key === 'completeData' && 'Complete Data (JSON)'}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Export Preview */}
            <div className="p-4 bg-muted/20 rounded-lg">
              <h4 className="font-medium text-foreground mb-2">Export Preview</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  <span>{activities.length} activities tracked</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  <span>{diagnosticProgress.filter(d => d.completed).length} completed diagnostics</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Complete journey from {new Date(Math.min(...activities.map(a => a.timestamp))).toLocaleDateString()}</span>
                </div>
                {!hasUserDetails && (
                  <div className="flex items-center gap-2 text-yellow-600">
                    <User className="w-4 h-4" />
                    <span>Profile details will be requested</span>
                  </div>
                )}
              </div>
              
              {/* Backup Info */}
              <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 text-sm text-green-800">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Your data has been automatically backed up and can be restored anytime</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleExport}
                disabled={isExporting}
                className="flex-1 bg-blue-600 text-white hover:bg-blue-700"
              >
                {isExporting ? 'Generating Export...' : 'Export & Reset Data'}
              </Button>
              <Button
                onClick={() => {
                  // Skip download, just reset
                  onReset()
                  onClose()
                }}
                variant="outline"
                className="flex-1"
              >
                Skip Download & Reset
              </Button>
              <Button
                onClick={onClose}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          /* Profile Form */
          <div className="space-y-6">
            <div className="text-center">
              <User className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground">Complete Your Profile</h3>
              <p className="text-sm text-muted-foreground">
                To personalize your comprehensive report, please provide your details
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={profileData.name}
                  onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <Label htmlFor="businessName">Business Name</Label>
                <Input
                  id="businessName"
                  value={profileData.businessName}
                  onChange={(e) => setProfileData(prev => ({ ...prev, businessName: e.target.value }))}
                  placeholder="Enter your business name"
                />
              </div>

              <div>
                <Label htmlFor="businessType">Business Type</Label>
                <Select value={profileData.businessType} onValueChange={(value) => setProfileData(prev => ({ ...prev, businessType: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    {businessTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleExport}
                disabled={isExporting || !profileData.name || !profileData.email}
                className="flex-1 bg-blue-600 text-white hover:bg-blue-700"
              >
                {isExporting ? 'Generating Export...' : 'Complete Export & Reset Data'}
              </Button>
              <Button
                onClick={() => {
                  // Skip download, just reset
                  onReset()
                  onClose()
                }}
                variant="outline"
                className="flex-1"
              >
                Skip Download & Reset
              </Button>
              <Button
                onClick={() => setShowProfileForm(false)}
                variant="outline"
                className="flex-1"
              >
                Back
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>

    {/* Reset Confirmation Dialog */}
    <Dialog open={showResetConfirmation} onOpenChange={setShowResetConfirmation}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5 text-green-500" />
            Export Complete!
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Your comprehensive report has been successfully exported and downloaded. 
            Your data has been backed up automatically.
          </p>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-800">
              <strong>Next:</strong> Your dashboard will be reset to start fresh. 
              You can restore your data anytime using the "Restore Data" button.
            </p>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            onClick={handleConfirmReset}
            className="flex-1 bg-green-600 text-white hover:bg-green-700"
          >
            Reset Dashboard
          </Button>
          <Button
            onClick={() => setShowResetConfirmation(false)}
            variant="outline"
            className="flex-1"
          >
            Keep Data
          </Button>
        </div>
      </DialogContent>
    </Dialog>
    </>
  )
}





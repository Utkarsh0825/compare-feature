import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Clock, RotateCcw, AlertTriangle, CheckCircle } from 'lucide-react'
import { getAvailableBackups, restoreFromBackup } from '@/lib/activity-manager'

interface RestoreDialogProps {
  open: boolean
  onClose: () => void
}

export function RestoreDialog({ open, onClose }: RestoreDialogProps) {
  const [backups, setBackups] = useState<{ timestamp: string; date: string }[]>([])
  const [isRestoring, setIsRestoring] = useState(false)
  const [restoreStatus, setRestoreStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    if (open) {
      setBackups(getAvailableBackups())
    }
  }, [open])

  const handleRestore = async (timestamp: string) => {
    setIsRestoring(true)
    setRestoreStatus('idle')
    
    try {
      const success = restoreFromBackup(timestamp)
      if (success) {
        setRestoreStatus('success')
        setTimeout(() => {
          onClose()
        }, 2000)
      } else {
        setRestoreStatus('error')
      }
    } catch (error) {
      console.error('Restore failed:', error)
      setRestoreStatus('error')
    } finally {
      setIsRestoring(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-card border border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-semibold text-foreground">
            <RotateCcw className="w-5 h-5 text-blue-500" />
            Restore Dashboard Data
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {backups.length === 0 ? (
            <div className="text-center py-8">
              <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No Backups Available</h3>
              <p className="text-sm text-muted-foreground">
                No backup data found. Backups are automatically created when you reset your dashboard.
              </p>
            </div>
          ) : (
            <>
              <div className="text-sm text-muted-foreground">
                Select a backup to restore your dashboard data:
              </div>
              
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {backups.map((backup) => (
                  <div
                    key={backup.timestamp}
                    className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/20 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium text-foreground">
                          {backup.date}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Backup created automatically
                        </div>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleRestore(backup.timestamp)}
                      disabled={isRestoring}
                      size="sm"
                      variant="outline"
                    >
                      {isRestoring ? 'Restoring...' : 'Restore'}
                    </Button>
                  </div>
                ))}
              </div>

              {restoreStatus === 'success' && (
                <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-700">Restore successful! Reloading...</span>
                </div>
              )}

              {restoreStatus === 'error' && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                  <span className="text-sm text-red-700">Restore failed. Please try again.</span>
                </div>
              )}
            </>
          )}

          <div className="flex justify-end pt-4">
            <Button onClick={onClose} variant="outline">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

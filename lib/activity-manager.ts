// Ultra-fast Activity Manager - Zero Lag, Instant Updates
interface Activity {
  id: string
  type: 'phase_started' | 'phase_completed' | 'diagnostic_started' | 'diagnostic_completed' | 'report_viewed' | 'report_sent'
  toolName?: string
  phase?: string
  score?: number
  timestamp: number
  description: string
}

class InstantActivityManager {
  private cache = new Map<string, Activity>()
  private pending: Activity[] = []
  private processing = false
  private storageKey = 'nblk_activity_cache'

  constructor() {
    this.loadFromStorage()
  }

  // Instant activity logging - never blocks UI
  logActivity(activityData: Omit<Activity, 'id' | 'timestamp'>): void {
    const activity: Activity = {
      ...activityData,
      id: this.generateId(),
      timestamp: Date.now()
    }

    // 1. Instant UI update (synchronous)
    this.updateCache(activity)

    // 2. Queue for background processing (non-blocking)
    this.pending.push(activity)

    // 3. Process when browser is idle
    if (!this.processing) {
      this.processPending()
    }
  }

  // Get activities instantly from memory
  getActivities(limit?: number): Activity[] {
    const activities = Array.from(this.cache.values())
      .sort((a, b) => b.timestamp - a.timestamp)
    
    // If no limit specified, return all activities
    if (limit === undefined) {
      return activities
    }
    
    return activities.slice(0, limit)
  }

  // Create backup before clearing
  private createBackup(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const currentData = localStorage.getItem('nblk_dashboard_data')
        const activities = localStorage.getItem('nblk_activities')
        const userData = localStorage.getItem('nblk_user_data')
        
        // Create backup even if only some data exists
        if (currentData || activities || userData) {
          const backupData = {
            dashboardData: currentData,
            activities: activities,
            userData: userData,
            backupCreatedAt: new Date().toISOString(),
            backupReason: 'manual_reset'
          }
          
          const timestamp = new Date().toISOString()
          localStorage.setItem(`nblk_backup_${timestamp}`, JSON.stringify(backupData))
          
          // Keep only last 3 backups
          const backupKeys = Object.keys(localStorage).filter(key => key.startsWith('nblk_backup_'))
          if (backupKeys.length > 3) {
            backupKeys.sort()
            localStorage.removeItem(backupKeys[0]) // Remove oldest backup
          }
          
          console.log('✅ Backup created successfully:', timestamp)
        } else {
          console.log('ℹ️ No data to backup - fresh start detected')
        }
      } catch (error) {
        console.error('Failed to create backup:', error)
      }
    }
  }

  // Clear all activities
  clearActivities(): void {
    // Don't create backup here - it's already created before reset
    this.cache.clear()
    this.pending.length = 0
    // Check if we're in a browser environment
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(this.storageKey)
    }
  }

  // Clear all existing backups
  clearAllBackups(): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const backupKeys = Object.keys(localStorage).filter(key => key.startsWith('nblk_backup_'))
        backupKeys.forEach(key => {
          localStorage.removeItem(key)
          console.log('🗑️ Removed backup:', key)
        })
        console.log(`✅ Cleared ${backupKeys.length} backups`)
      }
    } catch (error) {
      console.error('Failed to clear backups:', error)
    }
  }

  // Check for duplicates (prevent same activity within 5 seconds)
  private isDuplicate(activity: Activity): boolean {
    const recent = Array.from(this.cache.values())
      .filter(a => a.type === activity.type && a.toolName === activity.toolName)
      .sort((a, b) => b.timestamp - a.timestamp)[0]

    if (recent && (activity.timestamp - recent.timestamp) < 5000) {
      return true
    }
    return false
  }

  // Update cache instantly
  private updateCache(activity: Activity): void {
    // Prevent duplicates
    if (this.isDuplicate(activity)) {
      return
    }

    // Add to cache (no limit - store all activities)
    this.cache.set(activity.id, activity)
  }

  // Background processing - never blocks UI
  private processPending(): void {
    if (this.pending.length === 0) {
      this.processing = false
      return
    }

    this.processing = true

    // Use requestIdleCallback for background processing
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        this.savePendingActivities()
      }, { timeout: 1000 })
    } else {
      // Fallback for older browsers
      setTimeout(() => {
        this.savePendingActivities()
      }, 0)
    }
  }

  // Save pending activities to storage
  private savePendingActivities(): void {
    const activitiesToSave = [...this.pending]
    this.pending.length = 0

    try {
      // Check if we're in a browser environment
      if (typeof window !== 'undefined' && window.localStorage) {
        // Save to localStorage
        const existing = localStorage.getItem(this.storageKey)
        const stored = existing ? JSON.parse(existing) : []
        const updated = [...activitiesToSave, ...stored] // Store all activities - no limit
        localStorage.setItem(this.storageKey, JSON.stringify(updated))
      }
    } catch (error) {
      console.warn('Activity storage failed:', error)
      // Re-queue failed activities
      this.pending.unshift(...activitiesToSave)
    }

    this.processing = false

    // Process any new pending activities
    if (this.pending.length > 0) {
      this.processPending()
    }
  }

  // Load activities from storage (background)
  private loadFromStorage(): void {
    try {
      // Check if we're in a browser environment
      if (typeof window !== 'undefined' && window.localStorage) {
        const stored = localStorage.getItem(this.storageKey)
        if (stored) {
          const activities: Activity[] = JSON.parse(stored)
          activities.forEach(activity => {
            this.cache.set(activity.id, activity)
          })
        }
      }
    } catch (error) {
      console.warn('Activity loading failed:', error)
    }
  }

  // Save current cache to storage
  private saveToStorage(): void {
    try {
      // Check if we're in a browser environment
      if (typeof window !== 'undefined' && window.localStorage) {
        const activities = Array.from(this.cache.values())
        localStorage.setItem(this.storageKey, JSON.stringify(activities))
      }
    } catch (error) {
      console.warn('Activity save failed:', error)
    }
  }

  // Generate unique ID
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36)
  }
}

// Global activity manager instance
export const activityManager = new InstantActivityManager()

// Convenience functions for easy integration
export const logActivity = (activityData: Omit<Activity, 'id' | 'timestamp'>) => {
  activityManager.logActivity(activityData)
}

export const getActivities = (limit?: number) => {
  return activityManager.getActivities(limit)
}

export const clearActivities = () => {
  activityManager.clearActivities()
}

// Get available backups
export const getAvailableBackups = (): { timestamp: string; date: string }[] => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return []
  }

  try {
    const backupKeys = Object.keys(localStorage).filter(key => key.startsWith('nblk_backup_'))
    return backupKeys
      .map(key => {
        const timestamp = key.replace('nblk_backup_', '')
        return {
          timestamp,
          date: new Date(timestamp).toLocaleString()
        }
      })
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  } catch (error) {
    console.error('Failed to get backups:', error)
    return []
  }
}

// Restore from backup
export const restoreFromBackup = (timestamp: string): boolean => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false
  }

  try {
    const backupKey = `nblk_backup_${timestamp}`
    const backupData = localStorage.getItem(backupKey)
    
    if (backupData) {
      // Parse the backup data
      const parsedBackup = JSON.parse(backupData)
      
      // Handle both old format (string) and new format (object)
      if (typeof parsedBackup === 'string') {
        // Old format - direct dashboard data
        localStorage.setItem('nblk_dashboard_data', parsedBackup)
      } else {
        // New format - structured backup object
        if (parsedBackup.dashboardData) {
          localStorage.setItem('nblk_dashboard_data', parsedBackup.dashboardData)
        }
        if (parsedBackup.activities) {
          localStorage.setItem('nblk_activities', parsedBackup.activities)
        }
        if (parsedBackup.userData) {
          localStorage.setItem('nblk_user_data', parsedBackup.userData)
        }
      }
      
      console.log('✅ Data restored successfully from backup:', timestamp)
      
      // Reload the page to reflect changes
      window.location.reload()
      return true
    }
    return false
  } catch (error) {
    console.error('Failed to restore from backup:', error)
    return false
  }
}

// Activity type helpers
export const ActivityTypes = {
  PHASE_STARTED: 'phase_started' as const,
  PHASE_COMPLETED: 'phase_completed' as const,
  DIAGNOSTIC_STARTED: 'diagnostic_started' as const,
  DIAGNOSTIC_COMPLETED: 'diagnostic_completed' as const,
  REPORT_VIEWED: 'report_viewed' as const,
  REPORT_SENT: 'report_sent' as const
}

// Clear all existing backups
export const clearAllBackups = (): void => {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const backupKeys = Object.keys(localStorage).filter(key => key.startsWith('nblk_backup_'))
      backupKeys.forEach(key => {
        localStorage.removeItem(key)
        console.log('🗑️ Removed backup:', key)
      })
      console.log(`✅ Cleared ${backupKeys.length} backups`)
    } catch (error) {
      console.error('Failed to clear backups:', error)
    }
  }
}

// Create a backup only before reset (not for milestones)
export const createBackupBeforeReset = (): void => {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const currentData = localStorage.getItem('nblk_dashboard_data')
      const activities = localStorage.getItem('nblk_activities')
      const userData = localStorage.getItem('nblk_user_data')
      
      // Create backup even if only some data exists
      if (currentData || activities || userData) {
        const backupData = {
          dashboardData: currentData,
          activities: activities,
          userData: userData,
          backupCreatedAt: new Date().toISOString(),
          backupReason: 'before_reset'
        }
        
        const timestamp = new Date().toISOString()
        localStorage.setItem(`nblk_backup_${timestamp}`, JSON.stringify(backupData))
        
        // Keep only last 3 backups (reduced from 5)
        const backupKeys = Object.keys(localStorage).filter(key => key.startsWith('nblk_backup_'))
        if (backupKeys.length > 3) {
          backupKeys.sort()
          localStorage.removeItem(backupKeys[0]) // Remove oldest backup
        }
        
        console.log('✅ Backup created before reset:', timestamp)
      } else {
        console.log('ℹ️ No data to backup - fresh start detected')
      }
    } catch (error) {
      console.error('Failed to create backup before reset:', error)
    }
  }
}

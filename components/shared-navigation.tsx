"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ui/theme-toggle"

interface SharedNavigationProps {
  onLogoClick: () => void
  navigateToView: (view: any) => void
  onDashboard: () => void
  onExploreTools: () => void
  onSignUp: () => void
  showBackButton?: boolean
  onBack?: () => void
  showDashboardButtons?: boolean
  onRestoreData?: () => void
  onClearBackups?: () => void
  onStartFresh?: () => void
}

export default function SharedNavigation({
  onLogoClick,
  navigateToView,
  onDashboard,
  onExploreTools,
  onSignUp,
  showBackButton = false,
  onBack,
  showDashboardButtons = false,
  onRestoreData,
  onClearBackups,
  onStartFresh
}: SharedNavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  // Close mobile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <>
      {/* Navigation Header */}
      <header className="sticky top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {showBackButton && onBack && (
              <Button onClick={onBack} variant="outline" size="sm">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </Button>
            )}
            
            <button
              onClick={onLogoClick}
              className="text-2xl font-bold text-foreground transition-transform hover:scale-105 cursor-pointer"
            >
              NNX1
            </button>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => navigateToView("how-it-works")}
              className="text-foreground hover:text-muted-foreground transition-colors font-medium text-sm"
            >
              How it Works
            </button>
            
            <button
              onClick={onExploreTools}
              className="text-foreground hover:text-muted-foreground transition-colors font-medium text-sm"
            >
              Explore Tools
            </button>
            
            <button
              onClick={onDashboard}
              className="text-foreground hover:text-muted-foreground transition-colors font-medium text-sm"
            >
              Dashboard
            </button>
            
            <button
              onClick={() => navigateToView("comparison")}
              className="text-foreground hover:text-muted-foreground transition-colors font-medium text-sm"
            >
              Compare
            </button>
            
            <button
              onClick={() => window.open('https://nblk.typeform.com/NBLKForm', '_blank')}
              className="text-foreground hover:text-muted-foreground transition-colors font-medium text-sm"
            >
              Feedback
            </button>
            
            <button
              onClick={() => window.open('https://nblk.typeform.com/to/qUvCLRgr', '_blank')}
              className="text-foreground hover:text-muted-foreground transition-colors font-medium text-sm"
            >
              B2B Partner
            </button>
          </nav>
          
          <div className="flex items-center gap-4">
            {showDashboardButtons && (
              <>
                <Button 
                  variant="outline"
                  size="sm"
                  className="text-xs px-3 py-1 rounded-lg"
                  onClick={onRestoreData}
                >
                  Restore Data
                </Button>
                
                <Button 
                  variant="outline"
                  size="sm"
                  className="text-xs px-3 py-1 rounded-lg text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={onClearBackups}
                >
                  Clear Backups
                </Button>
                
                <Button 
                  variant="destructive"
                  size="sm"
                  className="text-xs px-3 py-1 rounded-lg"
                  onClick={onStartFresh}
                >
                  Start Fresh (Reset)
                </Button>
              </>
            )}
            
            <button 
              onClick={onSignUp}
              className="text-sm px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
            >
              Sign Up
            </button>
            
            <ThemeToggle />
            
            {/* Mobile menu button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-foreground hover:text-muted-foreground transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden fixed top-0 left-0 right-0 bottom-0 bg-background/95 backdrop-blur-sm z-50"
          ref={mobileMenuRef}
        >
          <div className="flex flex-col h-full">
            {/* Header with close button */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="text-lg font-semibold text-foreground">Menu</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-foreground hover:text-muted-foreground transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Mobile menu items */}
            <div className="flex-1 p-4 space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  navigateToView("how-it-works")
                }}
                className="block w-full text-left text-foreground hover:text-muted-foreground transition-colors py-2"
              >
                How it Works
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  onExploreTools()
                }}
                className="block w-full text-left text-foreground hover:text-muted-foreground transition-colors py-2"
              >
                Explore Tools
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  onDashboard()
                }}
                className="block w-full text-left text-foreground hover:text-muted-foreground transition-colors py-2"
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  navigateToView("comparison")
                }}
                className="block w-full text-left text-foreground hover:text-muted-foreground transition-colors py-2"
              >
                Compare
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  window.open('https://nblk.typeform.com/NBLKForm', '_blank')
                }}
                className="block w-full text-left text-foreground hover:text-muted-foreground transition-colors py-2"
              >
                Feedback
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  window.open('https://nblk.typeform.com/to/qUvCLRgr', '_blank')
                }}
                className="block w-full text-left text-foreground hover:text-muted-foreground transition-colors py-2"
              >
                B2B Partner
              </button>
              
              {showDashboardButtons && (
                <>
                  <div className="border-t border-border pt-4 mt-4">
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false)
                        onRestoreData?.()
                      }}
                      className="block w-full text-left text-foreground hover:text-muted-foreground transition-colors py-2"
                    >
                      Restore Data
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false)
                        onClearBackups?.()
                      }}
                      className="block w-full text-left text-red-600 hover:text-red-700 transition-colors py-2"
                    >
                      Clear Backups
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false)
                        onStartFresh?.()
                      }}
                      className="block w-full text-left text-red-600 hover:text-red-700 transition-colors py-2"
                    >
                      Start Fresh (Reset)
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </>
  )
}

"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import InsightsDashboardView from "@/components/dashboard/insights-dashboard-view"

export default function InsightsPage() {
  const [greenhouseConfig, setGreenhouseConfig] = useState<{
    zoneCount: number
    zones: string[]
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const savedConfig = localStorage.getItem("greenhouseConfig")
    if (savedConfig) {
      setGreenhouseConfig(JSON.parse(savedConfig))
    }
    setLoading(false)
  }, [])

  const handleSignOut = () => {
    // Clear all localStorage data
    localStorage.removeItem("greenhouseConfig")
    localStorage.removeItem("onboardingComplete")
    localStorage.removeItem("sidebarCollapsed")
    // Navigate to home page which will show onboarding
    router.push("/")
    // Force a refresh to ensure state updates
    router.refresh()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <InsightsDashboardView 
      config={greenhouseConfig} 
      handleSignOut={handleSignOut} 
    />
  )
}

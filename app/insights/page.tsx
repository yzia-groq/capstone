"use client"

import { useState, useEffect } from "react"
import InsightsDashboardView from "@/components/dashboard/insights-dashboard-view"

export default function InsightsPage() {
  const [greenhouseConfig, setGreenhouseConfig] = useState<{
    zoneCount: number
    zones: string[]
  } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedConfig = localStorage.getItem("greenhouseConfig")
    if (savedConfig) {
      setGreenhouseConfig(JSON.parse(savedConfig))
    }
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-gray-600">Loading...</div>
      </div>
    )
  }

  return <InsightsDashboardView config={greenhouseConfig} />
}

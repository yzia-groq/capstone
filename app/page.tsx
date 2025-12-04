"use client"

import { useState, useEffect } from "react"
import OnboardingFlow from "@/components/onboarding/onboarding-flow"
import Dashboard from "@/components/dashboard/dashboard"

export default function Home() {
  const [onboardingComplete, setOnboardingComplete] = useState(false)
  const [greenhouseConfig, setGreenhouseConfig] = useState<{
    zoneCount: number
    zones: string[]
  } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkOnboardingStatus = () => {
      const savedConfig = localStorage.getItem("greenhouseConfig")
      const savedComplete = localStorage.getItem("onboardingComplete")

      if (savedComplete === "true" && savedConfig) {
        setGreenhouseConfig(JSON.parse(savedConfig))
        setOnboardingComplete(true)
      } else {
        setOnboardingComplete(false)
        setGreenhouseConfig(null)
      }
      setLoading(false)
    }

    checkOnboardingStatus()
    
    // Listen for storage changes (in case of sign out from another tab)
    window.addEventListener("storage", checkOnboardingStatus)
    
    return () => {
      window.removeEventListener("storage", checkOnboardingStatus)
    }
  }, [])

  const handleOnboardingComplete = (config: { zoneCount: number; zones: string[] }) => {
    setGreenhouseConfig(config)
    setOnboardingComplete(true)
    localStorage.setItem("greenhouseConfig", JSON.stringify(config))
    localStorage.setItem("onboardingComplete", "true")
  }

  const handleSignOut = () => {
    // Clear all localStorage data
    localStorage.removeItem("greenhouseConfig")
    localStorage.removeItem("onboardingComplete")
    localStorage.removeItem("sidebarCollapsed")
    // Update state to show onboarding
    setOnboardingComplete(false)
    setGreenhouseConfig(null)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#e8ebe9]">
        <div className="text-gray-600">Loading...</div>
      </div>
    )
  }

  if (!onboardingComplete) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />
  }

  return <Dashboard config={greenhouseConfig} handleSignOut={handleSignOut} />
}

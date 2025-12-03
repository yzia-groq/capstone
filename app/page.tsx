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
    const savedConfig = localStorage.getItem("greenhouseConfig")
    const savedComplete = localStorage.getItem("onboardingComplete")

    if (savedComplete === "true" && savedConfig) {
      setGreenhouseConfig(JSON.parse(savedConfig))
      setOnboardingComplete(true)
    }
    setLoading(false)
  }, [])

  const handleOnboardingComplete = (config: { zoneCount: number; zones: string[] }) => {
    setGreenhouseConfig(config)
    setOnboardingComplete(true)
    localStorage.setItem("greenhouseConfig", JSON.stringify(config))
    localStorage.setItem("onboardingComplete", "true")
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

  return <Dashboard config={greenhouseConfig} />
}

"use client"

import { useState } from "react"
import WelcomeStep from "./steps/welcome-step"
import ZoneSelectionStep from "./steps/zone-selection-step"
import HardwarePairingStep from "./steps/hardware-pairing-step"
import GreenhouseMappingStep from "./steps/greenhouse-mapping-step"

interface OnboardingFlowProps {
  onComplete: (config: { zoneCount: number; zones: string[] }) => void
}

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [zoneCount, setZoneCount] = useState<number | null>(null)

  const steps = [
    { component: WelcomeStep, key: "welcome" },
    { component: ZoneSelectionStep, key: "zones" },
    { component: HardwarePairingStep, key: "hardware" },
    { component: GreenhouseMappingStep, key: "mapping" },
  ]

  const handleNext = (data?: Record<string, any>) => {
    if (data?.zoneCount) {
      setZoneCount(data.zoneCount)
    }

    if (currentStep === steps.length - 1) {
      // Onboarding complete
      const zones = Array.from({ length: zoneCount || 1 }, (_, i) => `Zone ${i + 1}`)
      onComplete({ zoneCount: zoneCount || 1, zones })
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const CurrentStep = steps[currentStep].component

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <CurrentStep
          onNext={handleNext}
          onBack={handleBack}
          zoneCount={zoneCount}
          isFirstStep={currentStep === 0}
          isLastStep={currentStep === steps.length - 1}
          stepNumber={currentStep + 1}
          totalSteps={steps.length}
        />
      </div>
    </div>
  )
}

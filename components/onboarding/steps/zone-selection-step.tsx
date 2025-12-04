"use client"

import { useState } from "react"

interface ZoneSelectionStepProps {
  onNext: (data: { zoneCount: number }) => void
  onBack: () => void
  isFirstStep: boolean
  isLastStep: boolean
  stepNumber: number
  totalSteps: number
  zoneCount: number | null
}

export default function ZoneSelectionStep({ onNext, onBack, zoneCount }: ZoneSelectionStepProps) {
  const [selected, setSelected] = useState<number | null>(zoneCount)

  const zones = [1, 2, 3, 4, 5, 6, 7, 8, 9]

  const handleContinue = () => {
    if (selected) {
      onNext({ zoneCount: selected })
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px]">
      {/* Progress indicator */}
      <div className="flex gap-2 mb-12">
        <div className="w-2 h-2 rounded-full bg-black"></div>
        <div className="w-2 h-2 rounded-full bg-black"></div>
        <div className="w-2 h-2 rounded-full bg-gray-300"></div>
        <div className="w-2 h-2 rounded-full bg-gray-300"></div>
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-2">Let's get you set up</h1>

      {/* Subheading */}
      <p className="text-center text-gray-600 mb-12 max-w-md">How many zones of the greenhouse do you wish to track?</p>

      {/* Zone Grid */}
      <div className="grid grid-cols-3 gap-4 mb-12 w-full max-w-[calc(3*8rem+2*1rem)]">
        {zones.map((zone) => (
          <button
            key={zone}
            onClick={() => setSelected(zone)}
            className={`w-32 h-20 rounded font-bold text-2xl transition border ${
              selected === zone
                ? "border-[#113B07] bg-[#113B07] text-white"
                : "border-gray-300 bg-white text-gray-900 hover:border-gray-400"
            }`}
          >
            {zone}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-4 w-full max-w-[calc(3*8rem+2*1rem)]">
        <button
          onClick={onBack}
          className="flex-[1] py-3 rounded-full border-2 border-black text-black font-semibold hover:bg-gray-100 transition"
        >
          Back
        </button>
        <button
          onClick={handleContinue}
          disabled={!selected}
          className="flex-[3] py-3 rounded-full bg-[#113B07] text-white font-semibold hover:bg-[#0f3306] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </div>
  )
}

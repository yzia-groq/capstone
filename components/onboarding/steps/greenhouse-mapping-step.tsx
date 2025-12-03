"use client"

interface GreenhouseMappingStepProps {
  onNext: () => void
  onBack: () => void
  isFirstStep: boolean
  isLastStep: boolean
  stepNumber: number
  totalSteps: number
  zoneCount: number | null
}

export default function GreenhouseMappingStep({ onNext, onBack, zoneCount = 5 }: GreenhouseMappingStepProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[600px]">
      {/* Progress indicator */}
      <div className="flex gap-2 mb-12">
        <div className="w-2 h-2 rounded-full bg-black"></div>
        <div className="w-2 h-2 rounded-full bg-black"></div>
        <div className="w-2 h-2 rounded-full bg-black"></div>
        <div className="w-2 h-2 rounded-full bg-black"></div>
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-2">Now, let's map out your greenhouse.</h1>

      {/* Greenhouse Layout Visualization */}
      <div className="mb-12 p-8 border border-gray-300 rounded-lg max-w-3xl w-full">
        <div className="flex flex-col gap-2 w-full">
          {/* Top entry/exit pathway */}
          <div className="h-8 bg-gray-300 rounded w-full"></div>

          {/* Zones with walkways */}
          <div className="flex gap-2 w-full">
            {Array.from({ length: zoneCount }).map((_, i) => (
              <div key={i} className="flex gap-2 flex-1">
                <div className="flex-1 h-40 bg-green-500 rounded"></div>
                {/* Walkway column between zones */}
                {i < zoneCount - 1 && <div className="w-6 h-40 bg-gray-300 rounded flex-shrink-0"></div>}
              </div>
            ))}
          </div>

          {/* Bottom entry/exit pathway */}
          <div className="h-8 bg-gray-300 rounded w-full"></div>
        </div>
      </div>

      {/* Info text */}
      <p className="text-center text-gray-600 mb-12 text-sm">{zoneCount} zones configured • Ready to start tracking</p>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="px-8 py-3 rounded-full border-2 border-black text-black font-semibold hover:bg-gray-100 transition"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="px-12 py-3 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition"
        >
          Enter Dashboard
        </button>
      </div>
    </div>
  )
}

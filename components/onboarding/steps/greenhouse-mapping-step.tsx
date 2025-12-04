"use client"

import React from "react"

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
      <h1 className="text-4xl font-bold text-center mb-8">Now, let's map out your greenhouse.</h1>

      {/* Greenhouse Layout Visualization - Matching Dashboard Style */}
      <div className="mb-8 p-6 border border-gray-200 rounded-lg max-w-7xl w-full bg-white shadow-sm">
        <div className="relative">
          {/* Zones in column layout with aisles - matching dashboard */}
          <div className="flex gap-2 items-stretch w-full">
            {Array.from({ length: zoneCount }).map((_, idx) => (
              <React.Fragment key={idx}>
                {/* Zone column */}
                <div
                  className="flex-1 min-h-[250px] bg-primary rounded-lg"
                  style={{ minWidth: 0 }}
                >
                </div>

                {/* Aisle between zones (walkway) - only between zones, not after last */}
                {idx < zoneCount - 1 && (
                  <div className="w-6 bg-gray-300 rounded flex-shrink-0"></div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* View Zone buttons - matching dashboard */}
          <div className="flex gap-2 mt-3 w-full">
            {Array.from({ length: zoneCount }).map((_, idx) => (
              <React.Fragment key={idx}>
                <button
                  className="flex-1 h-8 bg-gray-200 rounded"
                  style={{ minWidth: 0 }}
                  disabled
                >
                </button>
                {idx < zoneCount - 1 && (
                  <div className="w-6 flex-shrink-0"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Info text */}
      <p className="text-center text-gray-600 mb-12 text-sm">{zoneCount} zones configured • Ready to start tracking</p>

      {/* Actions */}
      <div className="flex gap-4 w-full max-w-md">
        <button
          onClick={onBack}
          className="flex-[1] py-3 rounded-full border-2 border-black text-black font-semibold hover:bg-gray-100 transition"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="flex-[3] py-3 rounded-full bg-[#113B07] text-white font-semibold hover:bg-[#0e3006] transition"
        >
          Enter Dashboard
        </button>
      </div>
    </div>
  )
}

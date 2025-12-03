"use client"

import { useState } from "react"

interface HardwarePairingStepProps {
  onNext: () => void
  onBack: () => void
  isFirstStep: boolean
  isLastStep: boolean
  stepNumber: number
  totalSteps: number
  zoneCount: number | null
}

export default function HardwarePairingStep({ onNext, onBack }: HardwarePairingStepProps) {
  const [pairing, setPairing] = useState(false)
  const [paired, setPaired] = useState(false)

  const handleStartPairing = () => {
    setPairing(true)
    // Simulate pairing process
    setTimeout(() => {
      setPairing(false)
      setPaired(true)
    }, 2000)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px]">
      {/* Progress indicator */}
      <div className="flex gap-2 mb-12">
        <div className="w-2 h-2 rounded-full bg-black"></div>
        <div className="w-2 h-2 rounded-full bg-black"></div>
        <div className="w-2 h-2 rounded-full bg-black"></div>
        <div className="w-2 h-2 rounded-full bg-gray-300"></div>
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-2">Now, let's pair your hardware</h1>

      {/* Subheading */}
      <p className="text-center text-gray-600 mb-12 max-w-md">Hold the button on your camera to begin pairing</p>

      {/* Hardware Pairing Visualization */}
      <div className="mb-12 relative w-full max-w-md h-32 flex items-center justify-between px-8">
        {/* Greenhouse icon */}
        <div className="flex flex-col items-center gap-2">
          <svg width="60" height="60" viewBox="0 0 100 100" fill="none" className="stroke-black">
            <path
              d="M50 15C40 15 35 20 35 30L35 50C35 60 40 65 50 65C60 65 65 60 65 50L65 30C65 20 60 15 50 15Z"
              strokeWidth="2"
            />
            <path d="M35 65L30 75L70 75L65 65" strokeWidth="2" />
            <circle cx="45" cy="55" r="3" fill="black" />
            <circle cx="55" cy="55" r="3" fill="black" />
          </svg>
          <p className="text-sm text-gray-600">Greenhouse</p>
        </div>

        {/* Connection dots */}
        <div className="flex gap-2 items-center">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${pairing ? "bg-black" : "bg-gray-300"}`}
              style={{
                animation: pairing ? `pulse 1s ease-in-out ${i * 0.1}s infinite` : "none",
              }}
            ></div>
          ))}
        </div>

        {/* Camera icon */}
        <div className="flex flex-col items-center gap-2">
          <svg width="60" height="60" viewBox="0 0 100 100" fill="none" className="stroke-black">
            <circle cx="50" cy="45" r="8" strokeWidth="2" />
            <circle cx="50" cy="45" r="18" strokeWidth="2" fill="none" />
            <path d="M70 25L80 15L80 65L70 55V25Z" strokeWidth="2" />
          </svg>
          <p className="text-sm text-gray-600">Camera</p>
        </div>
      </div>

      {/* Pairing Button */}
      <button
        onClick={handleStartPairing}
        disabled={paired}
        className="mb-12 px-8 py-3 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition disabled:opacity-50"
      >
        {paired ? "Paired Successfully" : pairing ? "Pairing..." : "Start Pairing"}
      </button>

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
          disabled={!paired}
          className="px-12 py-3 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition disabled:opacity-50"
        >
          Continue
        </button>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}

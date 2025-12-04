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
      <p className="text-center text-gray-600 mb-16 max-w-md">Hold the button on your camera to begin pairing</p>

      {/* Hardware Pairing Visualization - Enhanced */}
      <div className="mb-6 relative w-full max-w-2xl">
        <div className="flex items-center justify-between px-12">
          {/* Greenhouse icon - Enhanced */}
          <div className="flex flex-col items-center gap-4">
            <div className={`relative transition-all duration-500 ${pairing || paired ? "scale-110" : "scale-100"}`}>
              <div className={`absolute inset-0 rounded-3xl ${pairing ? "bg-[#113B07]/20 animate-ping" : paired ? "bg-[#113B07]/10" : ""}`}></div>
              <div className="relative bg-white p-8 rounded-3xl border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <div className="absolute inset-0 bg-gradient-to-br from-[#113B07]/5 via-transparent to-[#113B07]/10 rounded-3xl"></div>
                <div className="relative">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" className="stroke-[#113B07]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                    <path d="M7 13l5 5 5-5"></path>
                  </svg>
                </div>
                {(pairing || paired) && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#113B07] rounded-full border-2 border-white animate-pulse"></div>
                )}
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-900">Greenhouse</p>
            {paired && <p className="text-xs text-[#113B07] font-medium">✓ Connected</p>}
          </div>

          {/* Connection animation - Enhanced */}
          <div className="flex-1 mx-8 relative">
            {/* Connection line */}
            <div
              className={`absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 transition-all duration-500 z-0 ${
                pairing || paired
                  ? "bg-gradient-to-r from-[#113B07] via-[#113B07]/60 to-[#113B07]"
                  : "bg-gray-200"
              }`}
              style={{
                background: pairing
                  ? "linear-gradient(to right, #113B07, #113B07 50%, #113B07)"
                  : paired
                    ? "linear-gradient(to right, #113B07, #113B07)"
                    : "#e5e7eb",
              }}
            ></div>
            <div className="flex items-center justify-between relative z-10">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="relative">
                  <div
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      pairing || paired
                        ? "bg-[#113B07] scale-125"
                        : "bg-gray-300 scale-100"
                    }`}
                    style={{
                      animation: pairing
                        ? `pulseWave 1.2s ease-in-out ${i * 0.15}s infinite`
                        : paired
                          ? "none"
                          : "none",
                    }}
                  ></div>
                  {pairing && (
                    <div
                      className="absolute inset-0 w-3 h-3 rounded-full bg-[#113B07] opacity-0"
                      style={{
                        animation: `ripple 1.2s ease-out ${i * 0.15}s infinite`,
                      }}
                    ></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Camera icon - Enhanced */}
          <div className="flex flex-col items-center gap-4">
            <div className={`relative transition-all duration-500 ${pairing || paired ? "scale-110" : "scale-100"}`}>
              <div className={`absolute inset-0 rounded-3xl ${pairing ? "bg-[#113B07]/20 animate-ping" : paired ? "bg-[#113B07]/10" : ""}`}></div>
              <div className="relative bg-white p-8 rounded-3xl border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <div className="absolute inset-0 bg-gradient-to-br from-[#113B07]/5 via-transparent to-[#113B07]/10 rounded-3xl"></div>
                <div className="relative">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" className="stroke-[#113B07]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                    <circle cx="12" cy="13" r="4"></circle>
                  </svg>
                </div>
                {(pairing || paired) && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#113B07] rounded-full border-2 border-white animate-pulse"></div>
                )}
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-900">Camera</p>
            {paired && <p className="text-xs text-[#113B07] font-medium">✓ Connected</p>}
          </div>
        </div>
      </div>

      {/* Pairing Status */}
      {pairing && (
        <div className="mb-8 text-center">
          <p className="text-sm text-[#113B07] font-medium animate-pulse">Establishing connection...</p>
        </div>
      )}

      {paired && (
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#113B07]/10 rounded-full">
            <svg className="w-5 h-5 text-[#113B07]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-sm text-[#113B07] font-semibold">Hardware paired successfully!</p>
          </div>
        </div>
      )}

      {/* Pairing Button */}
      {!paired && (
        <button
          onClick={handleStartPairing}
          disabled={pairing}
          className="mb-12 px-12 py-4 rounded-full border-2 border-gray-800 bg-white text-gray-800 font-semibold hover:bg-gray-50 hover:border-gray-900 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
        >
          {pairing ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Pairing...
            </span>
          ) : (
            "Start Pairing"
          )}
        </button>
      )}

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
          disabled={!paired}
          className="flex-[3] py-3 rounded-full bg-[#113B07] text-white font-semibold hover:bg-[#0e3006] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>

      <style>{`
        @keyframes pulseWave {
          0%, 100% { 
            opacity: 0.4;
            transform: scale(1);
          }
          50% { 
            opacity: 1;
            transform: scale(1.3);
          }
        }
        @keyframes ripple {
          0% {
            transform: scale(1);
            opacity: 0.6;
          }
          100% {
            transform: scale(3);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

"use client"

interface WelcomeStepProps {
  onNext: () => void
  onBack: () => void
  isFirstStep: boolean
  isLastStep: boolean
  stepNumber: number
  totalSteps: number
  zoneCount: number | null
}

export default function WelcomeStep({ onNext, isFirstStep }: WelcomeStepProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[600px]">
      {/* Greenhouse Icon */}
      <div className="mb-8">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" className="mx-auto">
          <path
            d="M50 15C40 15 35 20 35 30L35 50C35 60 40 65 50 65C60 65 65 60 65 50L65 30C65 20 60 15 50 15Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <path d="M35 65L30 75L70 75L65 65" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M45 35L55 35" stroke="currentColor" strokeWidth="2" />
          <path d="M50 25L50 55" stroke="currentColor" strokeWidth="2" />
          <circle cx="45" cy="55" r="3" fill="currentColor" />
          <circle cx="55" cy="55" r="3" fill="currentColor" />
        </svg>
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-4">Welcome to BumbleBot</h1>

      {/* Subheading */}
      <p className="text-center text-lg text-gray-600 mb-12 max-w-md">
        Your all in one solution for Greenhouse Pollination Tracking
      </p>

      {/* Button */}
      <button
        onClick={onNext}
        className="bg-[#113B07] text-white px-12 py-3 rounded-full font-semibold hover:bg-[#0e3006] transition"
      >
        Get Started
      </button>
    </div>
  )
}

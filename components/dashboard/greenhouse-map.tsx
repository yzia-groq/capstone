"use client"

import { useState } from "react"
import React from "react"
import { useRouter } from "next/navigation"

interface GreenhouseMapProps {
  zoneCount: number
  zones: string[]
  highlightedZone?: string | null
}

interface ZoneData {
  name: string
  pollinationRate: number
  row: number
  col: number
  flowers: number
  activeWindows: number
  modelConfidenceMin: number
  modelConfidenceMax: number
  lastCalibrationDate: string
  imagesRejectedPercent: number
  timeRemainingInAnthesis: string
  expectedTomorrowIncrease: number
  pollinationOpportunityScore: number
  anthesisRatio: number
  missedWindows: number
  newAnthesisRate: number
  beeActivity?: number
  trend: number[]
  recommendation: string
}

export default function GreenhouseMap({ zoneCount, zones, highlightedZone }: GreenhouseMapProps) {
  const router = useRouter()
  const [hoveredZone, setHoveredZone] = useState<string | null>(null)

  // Mock pollination data for each zone
  const pollinationRates = [85, 45, 72, 92, 38, 88, 65, 95, 50]
  const flowerCounts = [480, 480, 450, 520, 520, 450, 390, 500, 470]
  const activeWindows = [42, 18, 28, 35, 4, 0, 12, 30, 25]
  const modelConfidences = [
    [0.82, 0.95], [0.75, 0.88], [0.78, 0.92], [0.85, 0.96], [0.70, 0.85],
    [0.80, 0.93], [0.77, 0.90], [0.88, 0.97], [0.72, 0.87]
  ]
  const calibrationDates = [
    "2 days ago", "5 days ago", "1 day ago", "3 days ago", "7 days ago",
    "1 day ago", "4 days ago", "2 days ago", "6 days ago"
  ]
  const rejectedImages = [2.5, 8.3, 4.1, 1.8, 12.5, 3.2, 5.7, 2.1, 7.4]
  const timeRemaining = ["~4 hours", "~2 hours", "~6 hours", "~8 hours", "~1 hour", "~5 hours", "~3 hours", "~7 hours", "~2 hours"]
  const tomorrowIncreases = [12, 5, 18, 15, 3, 20, 8, 22, 6]
  const anthesisRatios = [0.35, 0.15, 0.28, 0.42, 0.08, 0.38, 0.25, 0.45, 0.20]
  const missedWindowsCounts = [3, 12, 7, 2, 15, 1, 9, 1, 10]
  const newAnthesisRates = [8.5, 3.2, 6.8, 10.2, 1.5, 9.8, 5.2, 11.5, 4.1]
  const beeActivities = [0.75, 0.45, 0.65, 0.85, 0.30, 0.80, 0.55, 0.90, 0.50]
  
  // Mock trend data for sparklines (7 data points representing trend)
  const trendData = [
    [72, 75, 78, 82, 85, 83, 85], // Zone 1 - upward trend
    [52, 48, 45, 47, 45, 44, 45], // Zone 2 - downward trend
    [68, 70, 72, 71, 72, 71, 72], // Zone 3 - stable
    [88, 90, 92, 91, 92, 91, 92], // Zone 4 - upward
    [42, 40, 38, 39, 38, 37, 38], // Zone 5 - downward
    [85, 87, 88, 87, 88, 88, 88], // Zone 6 - stable
    [62, 64, 65, 65, 65, 64, 65], // Zone 7 - stable
    [92, 94, 95, 94, 95, 95, 95], // Zone 8 - upward
    [55, 52, 50, 51, 50, 49, 50], // Zone 9 - downward
  ]
  
  // Mock recommendations for each zone
  const recommendations = [
    "Prioritize pollination in the next 4 hours.",
    "Monitor hive access — missed windows trending upward.",
    "No action needed — strong Pollination Success Rate.",
    "Optimal window open — increase manual pollination.",
    "Action needed: adjust hive placement or increase manual activity.",
    "No action needed — stable performance.",
    "Monitor anthesis levels — slight decline detected.",
    "Excellent performance — maintain current strategy.",
    "Action recommended: review pollination timing.",
  ]

  // Calculate Pollination Opportunity Score (0-100)
  const calculateOpportunityScore = (
    anthesisRatio: number,
    missedWindows: number,
    newAnthesisRate: number,
    beeActivity: number,
    pollinationRate: number
  ): number => {
    // Weighted factors
    const anthesisScore = anthesisRatio * 30 // 30 points max
    const missedPenalty = Math.max(0, 20 - (missedWindows * 1.5)) // Penalty for missed windows
    const newAnthesisScore = (newAnthesisRate / 12) * 25 // 25 points max
    const beeScore = beeActivity * 15 // 15 points max
    const rateScore = (pollinationRate / 100) * 10 // 10 points max
    return Math.round(anthesisScore + missedPenalty + newAnthesisScore + beeScore + rateScore)
  }

  // Arrange zones in column layout (each zone is a column)
  const zoneData: ZoneData[] = zones.map((zone, idx) => {
    const pollinationRate = pollinationRates[idx] || 70
    const anthesisRatio = anthesisRatios[idx] || 0.25
    const missedWindows = missedWindowsCounts[idx] || 5
    const newAnthesisRate = newAnthesisRates[idx] || 5
    const beeActivity = beeActivities[idx] || 0.5
    
    return {
      name: zone,
      pollinationRate,
      row: 0, // All zones in same row for column layout
      col: idx, // Each zone is a column
      flowers: flowerCounts[idx] || 450,
      activeWindows: activeWindows[idx] || 20,
      modelConfidenceMin: modelConfidences[idx]?.[0] || 0.75,
      modelConfidenceMax: modelConfidences[idx]?.[1] || 0.90,
      lastCalibrationDate: calibrationDates[idx] || "3 days ago",
      imagesRejectedPercent: rejectedImages[idx] || 5.0,
      timeRemainingInAnthesis: timeRemaining[idx] || "~4 hours",
      expectedTomorrowIncrease: tomorrowIncreases[idx] || 10,
      pollinationOpportunityScore: calculateOpportunityScore(
        anthesisRatio,
        missedWindows,
        newAnthesisRate,
        beeActivity,
        pollinationRate
      ),
      anthesisRatio,
      missedWindows,
      newAnthesisRate,
      beeActivity,
      trend: trendData[idx] || [70, 72, 74, 73, 75, 74, 75],
      recommendation: recommendations[idx] || "No action needed.",
    }
  })

  // Determine color based on pollination rate
  const getZoneColor = (rate: number) => {
    if (rate >= 75) return "bg-primary"
    if (rate >= 50) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getStatusLabel = (rate: number) => {
    if (rate >= 75) return "Excellent"
    if (rate >= 50) return "Moderate"
    return "Needs Attention"
  }

  const getOpportunityLabel = (score: number) => {
    if (score >= 75) return "Excellent"
    if (score >= 60) return "Good"
    if (score >= 45) return "Fair"
    return "Poor"
  }

  const getOpportunityColor = (score: number) => {
    if (score >= 75) return "bg-primary text-white"
    if (score >= 60) return "bg-green-100 text-green-800"
    if (score >= 45) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  const handleZoneClick = (zoneName: string) => {
    router.push(`/zone/${zoneName.toLowerCase().replace(/\s+/g, "-")}`)
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200" style={{ overflow: 'visible' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-1">Greenhouse Zone Map</h2>
          <p className="text-sm text-gray-600">Spatial layout with pollination performance by zone</p>
        </div>
      </div>

      {/* Column layout - zones arranged vertically in columns */}
      <div className="relative" style={{ overflow: 'visible' }}>
        {/* Zones in column layout with aisles */}
        <div className="flex gap-2 items-stretch w-full">
          {zoneData.map((zone, idx) => (
            <React.Fragment key={idx}>
              {/* Zone column */}
              <div
                onClick={() => handleZoneClick(zone.name)}
                onMouseEnter={() => setHoveredZone(zone.name)}
                onMouseLeave={() => setHoveredZone(null)}
                className={`flex-1 min-h-[300px] ${getZoneColor(
                  zone.pollinationRate,
                )} rounded-lg p-2 cursor-pointer transition-all relative group ${
                  hoveredZone === zone.name || highlightedZone === zone.name
                    ? "ring-4 ring-gray-900 ring-offset-2 z-50 shadow-2xl"
                    : "hover:shadow-xl hover:ring-2 hover:ring-white/30"
                }`}
                style={{ minWidth: 0, transform: hoveredZone === zone.name || highlightedZone === zone.name ? 'scale(1.03)' : 'scale(1)' }}
              >
                {/* Zone label directly on tile */}
                <div className="text-white">
                  <div className="font-bold text-sm mb-0.5 truncate">{zone.name}</div>
                  <div className="text-[10px] opacity-90 truncate">{getStatusLabel(zone.pollinationRate)}</div>
                </div>

                {/* Pollination Opportunity Score Badge */}
                <div className="absolute top-2 right-2">
                  <div className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${getOpportunityColor(zone.pollinationOpportunityScore)}`}>
                    {zone.pollinationOpportunityScore}/100
                  </div>
                </div>

                {/* Stats on tile - simplified, no overlay boxes */}
                <div className="absolute bottom-2 left-2 right-2">
                  <div className="text-white text-xs font-semibold truncate">{zone.pollinationRate}%</div>
                  <div className="text-white/80 text-[10px] truncate">{zone.flowers}</div>
                  <div className="text-white/80 text-[10px] truncate">⏱ {zone.timeRemainingInAnthesis}</div>
                </div>

                {/* Simplified hover overlay - minimal info, not scrollable */}
                <div
                  className={`absolute inset-0 bg-black/85 rounded-lg p-4 flex flex-col justify-center items-center text-white transition-opacity ${
                    hoveredZone === zone.name ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <p className="font-bold text-lg mb-2">{zone.name}</p>
                  <p className="text-sm mb-1">Opportunity: {zone.pollinationOpportunityScore}/100</p>
                  <p className="text-xs text-white/80 mb-2">{zone.pollinationRate}% • {zone.flowers} flowers</p>
                  <p className="text-xs text-primary/80 font-medium">Click for full details →</p>
                </div>
              </div>

              {/* Aisle between zones (walkway) - only between zones, not after last */}
              {idx < zoneData.length - 1 && (
                <div className="w-6 bg-gray-300 rounded flex-shrink-0"></div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* View Zone buttons */}
        <div className="flex gap-2 mt-3 w-full">
          {zoneData.map((zone, idx) => (
            <React.Fragment key={idx}>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleZoneClick(zone.name)
                }}
                className="flex-1 h-8 bg-gray-200 hover:bg-gray-300 rounded text-center flex items-center justify-center transition-colors" 
                style={{ minWidth: 0 }}
              >
                <span className="text-[10px] text-gray-700 font-medium truncate px-1">View Zone</span>
              </button>
              {idx < zoneData.length - 1 && (
                <div className="w-6 flex-shrink-0"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Legend and summary */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary rounded"></div>
              <span className="text-gray-700">75%+ (Excellent)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-gray-700">50-74% (Moderate)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-gray-700">&lt;50% (Needs Attention)</span>
            </div>
          </div>
          <div className="text-xs text-gray-500">
            Hover over zones for details • Click to drill down
          </div>
        </div>
      </div>
    </div>
  )
}

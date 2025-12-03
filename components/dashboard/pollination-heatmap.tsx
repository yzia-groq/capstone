"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

interface PollinationHeatmapProps {
  zones: string[]
}

export default function PollinationHeatmap({ zones }: PollinationHeatmapProps) {
  const router = useRouter()
  const [hoveredCell, setHoveredCell] = useState<string | null>(null)
  const [selectedMetric, setSelectedMetric] = useState<"activity" | "success">("activity")

  // Generate mock data for heatmap - activity levels by zone and time period
  const timePeriods = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const hours = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, "0")}:00`)

  // Mock data: activity levels (0-100) for each zone and time period
  const generateHeatmapData = () => {
    const data: Record<string, Record<string, number>> = {}
    zones.forEach((zone) => {
      data[zone] = {}
      timePeriods.forEach((day) => {
        // Generate realistic activity patterns (higher during day, lower at night)
        const baseActivity = Math.floor(Math.random() * 40) + 40 // 40-80 base
        const dayIndex = timePeriods.indexOf(day)
        const dayVariation = dayIndex < 5 ? 10 : -5 // Weekdays higher
        data[zone][day] = Math.min(100, Math.max(0, baseActivity + dayVariation + Math.floor(Math.random() * 20)))
      })
    })
    return data
  }

  const [heatmapData] = useState(generateHeatmapData())

  // Calculate success rates for each zone
  const successRates: Record<string, number> = {}
  zones.forEach((zone) => {
    const rates = [85, 45, 72, 92, 38, 88, 65, 95, 50]
    successRates[zone] = rates[zones.indexOf(zone)] || 70
  })

  const getIntensity = (value: number): string => {
    if (value >= 80) return "bg-primary"
    if (value >= 60) return "bg-primary/80"
    if (value >= 40) return "bg-primary/60"
    if (value >= 20) return "bg-primary/40"
    return "bg-primary/20"
  }

  const getIntensityForSuccess = (value: number): string => {
    if (value >= 75) return "bg-primary"
    if (value >= 50) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getValue = (zone: string, day: string): number => {
    if (selectedMetric === "activity") {
      return heatmapData[zone]?.[day] || 0
    } else {
      return successRates[zone] || 0
    }
  }

  const getTooltipText = (zone: string, day: string): string => {
    if (selectedMetric === "activity") {
      const value = getValue(zone, day)
      return `${zone} - ${day}: ${value}% activity`
    } else {
      const value = getValue(zone, day)
      return `${zone}: ${value}% success rate`
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-1">Pollination Activity Heatmap</h2>
          <p className="text-sm text-gray-600">Visual overview of pollination activity across zones</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedMetric("activity")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              selectedMetric === "activity"
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Activity
          </button>
          <button
            onClick={() => setSelectedMetric("success")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              selectedMetric === "success"
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Success Rate
          </button>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="w-full">
        {/* Header Row - Days */}
        <div className="flex mb-2">
          <div className="w-24 flex-shrink-0"></div>
          <div className="flex-1 flex gap-1">
            {timePeriods.map((day) => (
              <div key={day} className="flex-1 text-center text-xs font-medium text-gray-600 py-1">
                {day}
              </div>
            ))}
          </div>
        </div>

        {/* Zone Rows */}
        <div className="space-y-1">
          {zones.map((zone) => (
            <div key={zone} className="flex items-center">
              {/* Zone Label */}
              <div className="w-24 flex-shrink-0 pr-3">
                <button
                  onClick={() => router.push(`/zone/${zone.toLowerCase().replace(/\s+/g, "-")}`)}
                  className="text-xs font-medium text-gray-900 hover:text-primary text-left w-full"
                >
                  {zone}
                </button>
              </div>

              {/* Heatmap Cells */}
              <div className="flex-1 flex gap-1">
                {timePeriods.map((day) => {
                  const value = getValue(zone, day)
                  const cellId = `${zone}-${day}`
                  const isHovered = hoveredCell === cellId

                  return (
                    <div
                      key={day}
                      className={`flex-1 h-10 rounded transition-all cursor-pointer relative group ${
                        selectedMetric === "activity"
                          ? getIntensity(value)
                          : getIntensityForSuccess(value)
                      } ${isHovered ? "ring-2 ring-gray-900 ring-offset-1 scale-105" : ""}`}
                      onMouseEnter={() => setHoveredCell(cellId)}
                      onMouseLeave={() => setHoveredCell(null)}
                      onClick={() => router.push(`/zone/${zone.toLowerCase().replace(/\s+/g, "-")}`)}
                    >
                      {/* Tooltip */}
                      <div
                        className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 ${
                          isHovered ? "opacity-100" : ""
                        }`}
                      >
                        {getTooltipText(zone, day)}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                          <div className="border-4 border-transparent border-t-gray-900"></div>
                        </div>
                      </div>

                      {/* Value overlay on hover */}
                      {isHovered && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-bold text-white drop-shadow-lg">{value}%</span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend and Summary - Compact Layout */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-xs text-gray-600 font-medium">Intensity:</span>
            {selectedMetric === "activity" ? (
              <>
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-3 bg-primary/20 rounded"></div>
                  <span className="text-xs text-gray-600">Low</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-3 bg-primary/40 rounded"></div>
                  <span className="text-xs text-gray-600">Medium</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-3 bg-primary/60 rounded"></div>
                  <span className="text-xs text-gray-600">High</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-3 bg-primary rounded"></div>
                  <span className="text-xs text-gray-600">Very High</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-3 bg-red-500 rounded"></div>
                  <span className="text-xs text-gray-600">&lt;50%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-3 bg-yellow-500 rounded"></div>
                  <span className="text-xs text-gray-600">50-74%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-3 bg-primary rounded"></div>
                  <span className="text-xs text-gray-600">75%+</span>
                </div>
              </>
            )}
          </div>
          <div className="text-xs text-gray-500">
            Click cells to view zone details
          </div>
        </div>

        {/* Summary Stats - Inline */}
        <div className="mt-4 flex items-center gap-6 pt-4 border-t border-gray-200">
          <div>
            <p className="text-xs text-gray-600 mb-0.5">Avg Activity</p>
            <p className="text-xl font-bold text-gray-900">
              {Math.round(
                zones.reduce((sum, zone) => {
                  const values = Object.values(heatmapData[zone] || {})
                  return sum + (values.reduce((a, b) => a + b, 0) / values.length || 0)
                }, 0) / zones.length
              )}
              %
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-0.5">Top Zone</p>
            <p className="text-base font-semibold text-primary">
              {zones.reduce((top, zone) => {
                const topAvg = Object.values(heatmapData[top] || {}).reduce((a, b) => a + b, 0) / timePeriods.length
                const zoneAvg = Object.values(heatmapData[zone] || {}).reduce((a, b) => a + b, 0) / timePeriods.length
                return zoneAvg > topAvg ? zone : top
              }, zones[0])}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-0.5">Peak Day</p>
            <p className="text-base font-semibold text-primary">
              {timePeriods.reduce((peak, day) => {
                const peakTotal = zones.reduce((sum, zone) => sum + (heatmapData[zone]?.[peak] || 0), 0)
                const dayTotal = zones.reduce((sum, zone) => sum + (heatmapData[zone]?.[day] || 0), 0)
                return dayTotal > peakTotal ? day : peak
              }, timePeriods[0])}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}


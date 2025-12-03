"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react"

interface PerformanceChartProps {
  zones: string[]
}

export default function PerformanceChart({ zones }: PerformanceChartProps) {
  const router = useRouter()
  const [timePeriod, setTimePeriod] = useState("day")

  // Zone colors for the chart
  const zoneColors = [
    "#458C34", // green (primary)
    "#f59e0b", // amber
    "#3b82f6", // blue
    "#8b5cf6", // purple
    "#ef4444", // red
    "#06b6d4", // cyan
    "#ec4899", // pink
    "#84cc16", // lime
    "#f97316", // orange
  ]

  const weeks = ["wk 4", "wk 5", "wk 6", "wk 7"]

  const data = zones.reduce(
    (acc, zone, idx) => {
      acc[zone] = Array.from({ length: 4 }, () => Math.floor(Math.random() * 40) + 40)
      return acc
    },
    {} as Record<string, number[]>,
  )

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation()
  }

  const handleChartClick = () => {
    router.push("/performance")
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Pollination Success Rate</h2>
          <p className="text-sm text-gray-600">By zone over time</p>
        </div>
        <div className="flex items-center gap-2" onClick={handleButtonClick}>
          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-gray-600" />
            <span className="text-gray-700">1 Feb 2021 9:30 - 18 Feb 2021 20:30</span>
          </div>
          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Time Period Tabs */}
      <div className="flex gap-2 mb-6" onClick={handleButtonClick}>
        {["Day", "Week", "Month", "Year"].map((period) => (
          <button
            key={period}
            onClick={(e) => {
              e.stopPropagation()
              setTimePeriod(period.toLowerCase())
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              timePeriod === period.toLowerCase()
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Chart - Clickable area */}
      <div
        onClick={handleChartClick}
        className="relative h-64 cursor-pointer hover:bg-gray-50/50 rounded-lg transition-colors"
      >
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2">
          <span>100</span>
          <span>50</span>
          <span>0</span>
        </div>

        {/* Chart area */}
        <div className="ml-8 h-full relative">
          <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
            {/* Grid lines */}
            <line x1="0" y1="0" x2="400" y2="0" stroke="#e5e7eb" strokeWidth="1" />
            <line x1="0" y1="100" x2="400" y2="100" stroke="#e5e7eb" strokeWidth="1" />
            <line x1="0" y1="200" x2="400" y2="200" stroke="#e5e7eb" strokeWidth="1" />

            {zones.map((zone, zoneIdx) => (
              <polyline
                key={zone}
                points={data[zone]
                  .map((val, idx) => `${(idx / (data[zone].length - 1)) * 400},${200 - (val / 100) * 200}`)
                  .join(" ")}
                fill="none"
                stroke={zoneColors[zoneIdx]}
                strokeWidth="2"
              />
            ))}
          </svg>

          {/* X-axis labels */}
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            {weeks.map((week) => (
              <span key={week}>{week}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mt-6 justify-center" onClick={handleButtonClick}>
        {zones.map((zone, idx) => (
          <div key={zone} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: zoneColors[idx] }} />
            <span className="text-sm text-gray-700">{zone}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

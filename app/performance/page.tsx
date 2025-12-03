"use client"

import DetailPageLayout from "@/components/detail-page-layout"
import { useState } from "react"

export default function PerformancePage() {
  const [timePeriod, setTimePeriod] = useState("week")

  console.log("[v0] PerformancePage rendering")

  const zones = ["Zone 1", "Zone 2", "Zone 3", "Zone 4", "Zone 5"]
  const zoneColors = ["#458C34", "#f59e0b", "#3b82f6", "#8b5cf6", "#ef4444"]

  // Generate mock data based on time period
  const getDataPoints = () => {
    const points = timePeriod === "day" ? 24 : timePeriod === "week" ? 7 : timePeriod === "month" ? 30 : 12
    return Array.from({ length: points }, (_, i) => i)
  }

  const dataPoints = getDataPoints()
  const chartWidth = 800
  const chartHeight = 300
  const padding = { top: 20, right: 40, bottom: 40, left: 0 }

  // Mock success rate data for each zone
  const zoneData = {
    "Zone 1": dataPoints.map((i) => 75 + Math.sin(i * 0.3) * 10 + Math.random() * 5),
    "Zone 2": dataPoints.map((i) => 40 + Math.sin(i * 0.2) * 8 + Math.random() * 6),
    "Zone 3": dataPoints.map((i) => 65 + Math.sin(i * 0.25) * 12 + Math.random() * 4),
    "Zone 4": dataPoints.map((i) => 88 + Math.sin(i * 0.15) * 6 + Math.random() * 3),
    "Zone 5": dataPoints.map((i) => 35 + Math.sin(i * 0.35) * 10 + Math.random() * 8),
  }

  const getX = (index: number) => {
    return ((index / (dataPoints.length - 1)) * (chartWidth - padding.left - padding.right)) + padding.left
  }

  const getY = (value: number) => {
    return chartHeight - padding.bottom - ((value / 100) * (chartHeight - padding.top - padding.bottom))
  }

  const createPath = (values: number[]) => {
    return values
      .map((val, idx) => {
        const x = getX(idx)
        const y = getY(val)
        return idx === 0 ? `M ${x} ${y}` : `L ${x} ${y}`
      })
      .join(" ")
  }

  return (
    <DetailPageLayout 
      title="Pollination Success Rate Performance" 
      dateRange="06 May 2024 — 12 May 2024 (Week 19)"
      breadcrumbs={[
        { label: "Dashboard", href: "/" },
        { label: "Performance" },
      ]}
    >
      <div className="space-y-8">
        {/* Time Period Filter */}
        <div className="flex gap-2">
          {["Day", "Week", "Month", "Year"].map((period) => (
            <button
              key={period}
              onClick={() => setTimePeriod(period.toLowerCase())}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition ${
                timePeriod === period.toLowerCase()
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {period}
            </button>
          ))}
        </div>

        {/* Large Chart */}
        <div className="border border-gray-200 rounded-lg p-8">
          <div className="relative h-96">
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-sm text-gray-500 pr-4">
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>
            <div className="ml-12 h-full border-l border-b border-gray-200 relative overflow-hidden">
              {/* Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between">
                {[0, 25, 50, 75, 100].map((val) => (
                  <div key={val} className="border-t border-gray-100" />
                ))}
              </div>
              
              {/* Chart SVG */}
              <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                preserveAspectRatio="none"
                className="absolute inset-0"
              >
                {/* Zone lines */}
                {zones.map((zone, zoneIdx) => {
                  const values = zoneData[zone as keyof typeof zoneData]
                  return (
                    <g key={zone}>
                      <path
                        d={createPath(values)}
                        fill="none"
                        stroke={zoneColors[zoneIdx]}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="hover:opacity-80 transition-opacity"
                      />
                      {/* Data points */}
                      {values.map((val, idx) => (
                        <circle
                          key={idx}
                          cx={getX(idx)}
                          cy={getY(val)}
                          r="3"
                          fill={zoneColors[zoneIdx]}
                          className="hover:r-4 transition-all"
                        />
                      ))}
                    </g>
                  )
                })}
              </svg>
            </div>
          </div>

          {/* X-axis labels */}
          <div className="ml-12 mt-4 flex justify-between text-xs text-gray-500 px-2">
            {dataPoints.map((_, idx) => {
              if (timePeriod === "day") {
                return <span key={idx}>{idx % 6 === 0 ? `${idx}:00` : ""}</span>
              } else if (timePeriod === "week") {
                return <span key={idx}>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][idx] || ""}</span>
              } else if (timePeriod === "month") {
                return <span key={idx}>{idx % 5 === 0 ? `Day ${idx + 1}` : ""}</span>
              } else {
                return <span key={idx}>{idx % 2 === 0 ? `M${idx + 1}` : ""}</span>
              }
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-6 mt-6 justify-center">
            {zones.map((zone, idx) => (
              <div key={zone} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: zoneColors[idx] }} />
                <span className="text-sm text-gray-700 font-medium">{zone}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Top Performing Zones</h3>
            <div className="space-y-3">
              {[
                { zone: "Zone 4", rate: 92, trend: "+18%" },
                { zone: "Zone 1", rate: 85, trend: "+15%" },
                { zone: "Zone 3", rate: 72, trend: "+10%" },
              ].map((item) => (
                <div key={item.zone} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{item.zone}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">{item.rate}%</span>
                    <span className="text-sm text-primary">{item.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Zones Needing Improvement</h3>
            <div className="space-y-3">
              {[
                { zone: "Zone 5", rate: 38, trend: "-12%" },
                { zone: "Zone 2", rate: 45, trend: "-8%" },
              ].map((item) => (
                <div key={item.zone} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{item.zone}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">{item.rate}%</span>
                    <span className="text-sm text-red-600">{item.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DetailPageLayout>
  )
}

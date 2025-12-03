"use client"

import { useState } from "react"

interface ZoneData {
  id: string
  name: string
  pollinationRate: number // 0-100%
  plantCount: number
  lastUpdate: string
}

interface HeatmapProps {
  zoneCount: number
  zones: string[]
}

export default function Heatmap({ zoneCount, zones }: HeatmapProps) {
  // Mock data for pollination rates
  const [zoneData] = useState<ZoneData[]>(
    zones.map((name, i) => ({
      id: `zone-${i + 1}`,
      name,
      pollinationRate: Math.floor(Math.random() * 100),
      plantCount: Math.floor(Math.random() * 150) + 50,
      lastUpdate: new Date(Date.now() - Math.random() * 3600000).toLocaleTimeString(),
    })),
  )

  const [selectedZone, setSelectedZone] = useState<string | null>(null)

  const getPollinationColor = (rate: number): string => {
    if (rate < 25) return "bg-red-500"
    if (rate < 50) return "bg-orange-500"
    if (rate < 75) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getPollinationLabel = (rate: number): string => {
    if (rate < 25) return "Unpollinated"
    if (rate < 50) return "Early Stage"
    if (rate < 75) return "Mid Stage"
    return "Fully Pollinated"
  }

  const getPollinationBgClass = (rate: number): string => {
    if (rate < 25) return "bg-red-50"
    if (rate < 50) return "bg-orange-50"
    if (rate < 75) return "bg-yellow-50"
    return "bg-green-50"
  }

  return (
    <div className="space-y-6">
      {/* Heatmap Grid */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-bold mb-6">Zone Pollination Heatmap</h2>

        <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(200px, 1fr))` }}>
          {zoneData.map((zone) => (
            <div
              key={zone.id}
              onClick={() => setSelectedZone(selectedZone === zone.id ? null : zone.id)}
              className={`cursor-pointer rounded-lg p-4 border-2 transition-all ${
                selectedZone === zone.id ? "border-black shadow-lg" : "border-gray-200 hover:border-gray-400"
              } ${getPollinationBgClass(zone.pollinationRate)}`}
            >
              {/* Zone Header */}
              <div className="mb-4">
                <h3 className="font-bold text-gray-900">{zone.name}</h3>
                <p className="text-sm text-gray-600">{getPollinationLabel(zone.pollinationRate)}</p>
              </div>

              {/* Visual Bar */}
              <div className="mb-4 w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full ${getPollinationColor(zone.pollinationRate)} transition-all`}
                  style={{ width: `${zone.pollinationRate}%` }}
                ></div>
              </div>

              {/* Stats */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Pollination Rate</span>
                  <span className="font-semibold text-gray-900">{zone.pollinationRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Plants Tracked</span>
                  <span className="font-semibold text-gray-900">{zone.plantCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Update</span>
                  <span className="font-semibold text-gray-900 text-xs">{zone.lastUpdate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="font-bold mb-4">Pollination Stages</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-sm text-gray-700">0-25% (Unpollinated)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span className="text-sm text-gray-700">25-50% (Early)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className="text-sm text-gray-700">50-75% (Mid)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-700">75-100% (Full)</span>
          </div>
        </div>
      </div>

      {/* Selected Zone Details */}
      {selectedZone && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold mb-4">{zoneData.find((z) => z.id === selectedZone)?.name} - Details</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-gray-600 text-sm">Pollination Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {zoneData.find((z) => z.id === selectedZone)?.pollinationRate}%
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Plants in Zone</p>
              <p className="text-2xl font-bold text-gray-900">
                {zoneData.find((z) => z.id === selectedZone)?.plantCount}
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Status</p>
              <p className="text-lg font-bold text-green-600">Active</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Last Camera Scan</p>
              <p className="text-sm font-semibold text-gray-900">
                {zoneData.find((z) => z.id === selectedZone)?.lastUpdate}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

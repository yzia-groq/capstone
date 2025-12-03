"use client"

import { useRouter } from "next/navigation"

interface ZonesAttentionProps {
  zones: string[]
}

export default function ZonesAttention({ zones }: ZonesAttentionProps) {
  const router = useRouter()

  const zoneData = [
    {
      name: "Zone 2",
      missedWindows: 12,
      activeWindows: 18,
      status: "Critical",
      trend: "+4 missed this week",
      trendPositive: false,
    },
    {
      name: "Zone 5",
      missedWindows: 15,
      activeWindows: 22,
      status: "Critical",
      trend: "+7 missed this week",
      trendPositive: false,
    },
    {
      name: "Zone 7",
      missedWindows: 7,
      activeWindows: 28,
      status: "Moderate",
      trend: "-2 missed this week",
      trendPositive: true,
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <h2 className="text-lg font-bold text-gray-900 mb-1">Zones that need attention</h2>
      <p className="text-sm text-gray-600 mb-6">Missed pollination windows</p>

      <div className="space-y-6">
        {zoneData.map((zone, idx) => (
          <div
            key={idx}
            onClick={() => router.push(`/zone/${zone.name.toLowerCase().replace(/\s+/g, "-")}`)}
            className="cursor-pointer hover:bg-gray-50 p-3 -mx-3 rounded-lg transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-gray-900">{zone.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  {zone.trendPositive ? (
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                  <span className="text-sm text-gray-600">Status: {zone.status}</span>
                </div>
                <p className={`text-xs mt-1 ${zone.trendPositive ? "text-primary" : "text-red-600"}`}>{zone.trend}</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-red-600">{zone.missedWindows}</span>
                <p className="text-xs text-gray-500">missed</p>
              </div>
            </div>

            {/* Progress showing active vs missed */}
            <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
              <span>{zone.activeWindows} active windows</span>
              <span>•</span>
              <span>{zone.missedWindows} missed</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 flex">
              <div
                className="bg-primary h-2 rounded-l-full"
                style={{
                  width: `${(zone.activeWindows / (zone.activeWindows + zone.missedWindows)) * 100}%`,
                }}
              />
              <div
                className="bg-red-500 h-2 rounded-r-full"
                style={{
                  width: `${(zone.missedWindows / (zone.activeWindows + zone.missedWindows)) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

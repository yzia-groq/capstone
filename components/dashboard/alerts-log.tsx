"use client"

import { useState } from "react"

interface Alert {
  id: string
  zoneId: string
  zoneName: string
  severity: "critical" | "warning" | "info"
  message: string
  timestamp: string
}

interface AlertsLogProps {
  zoneCount: number
  zones: string[]
}

export default function AlertsLog({ zones }: AlertsLogProps) {
  const [alerts] = useState<Alert[]>([
    {
      id: "1",
      zoneId: "zone-1",
      zoneName: zones[0],
      severity: "critical",
      message: "Low pollination rate detected - below 20% threshold",
      timestamp: new Date(Date.now() - 300000).toLocaleString(),
    },
    {
      id: "2",
      zoneId: "zone-3",
      zoneName: zones[2],
      severity: "warning",
      message: "Camera connectivity intermittent",
      timestamp: new Date(Date.now() - 900000).toLocaleString(),
    },
    {
      id: "3",
      zoneId: "zone-2",
      zoneName: zones[1],
      severity: "info",
      message: "Pollination rate reached 75% - progressing well",
      timestamp: new Date(Date.now() - 1800000).toLocaleString(),
    },
  ])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "border-l-4 border-red-500 bg-red-50"
      case "warning":
        return "border-l-4 border-yellow-500 bg-yellow-50"
      case "info":
        return "border-l-4 border-green-500 bg-green-50"
      default:
        return "border-l-4 border-gray-500 bg-gray-50"
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-200 text-red-800"
      case "warning":
        return "bg-yellow-200 text-yellow-800"
      case "info":
        return "bg-green-200 text-green-800"
      default:
        return "bg-gray-200 text-gray-800"
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-bold mb-6">Zone Alerts & Notifications</h2>

      <div className="space-y-4">
        {alerts.length > 0 ? (
          alerts.map((alert) => (
            <div key={alert.id} className={`p-4 rounded-lg ${getSeverityColor(alert.severity)}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getSeverityBadge(
                        alert.severity,
                      )}`}
                    >
                      {alert.severity}
                    </span>
                    <span className="font-semibold text-gray-900">{alert.zoneName}</span>
                  </div>
                  <p className="text-gray-700 text-sm">{alert.message}</p>
                  <p className="text-gray-500 text-xs mt-2">{alert.timestamp}</p>
                </div>
                <button className="text-gray-400 hover:text-gray-600">✕</button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-8">No alerts at this time</p>
        )}
      </div>
    </div>
  )
}

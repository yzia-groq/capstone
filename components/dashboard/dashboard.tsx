"use client"

import { useState } from "react"
import { Leaf } from "lucide-react"
import Sidebar from "./sidebar"
import KPICards from "./kpi-cards"
import GreenhouseMap from "./greenhouse-map"
import ZonesAttention from "./zones-attention"
import PerformanceChart from "./performance-chart"
import PollinationHeatmap from "./pollination-heatmap"

interface DashboardConfig {
  zoneCount: number
  zones: string[]
}

interface DashboardProps {
  config: DashboardConfig | null
}

export default function Dashboard({ config }: DashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (!config) {
    return <div>Loading...</div>
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-background px-6 py-4 border-b border-gray-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Leaf className="w-6 h-6 text-primary" />
              <h1 className="text-2xl font-bold text-gray-900">BumbleBot Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-200 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
              <button className="p-2 hover:bg-gray-200 rounded-lg relative">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
              </button>
              <button className="p-2 hover:bg-gray-200 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
              </button>
              <div className="flex items-center gap-2 bg-primary/10 rounded-full px-3 py-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  GH
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Greenhouse Manager</p>
                  <p className="text-gray-600 text-xs">Tomato Production</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6 max-w-[1600px]">
            {/* KPI Cards */}
            <KPICards zoneCount={config.zoneCount} zones={config.zones} />

            {/* Greenhouse Map - Full Width */}
            <GreenhouseMap zoneCount={config.zoneCount} zones={config.zones} />

            {/* Pollination Heatmap and Zones Attention */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PollinationHeatmap zones={config.zones} />
              <ZonesAttention zones={config.zones} />
            </div>

            {/* Performance Chart */}
            <PerformanceChart zones={config.zones} />
          </div>
        </main>
      </div>
    </div>
  )
}

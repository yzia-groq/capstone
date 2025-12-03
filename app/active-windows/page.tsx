import DetailPageLayout from "@/components/detail-page-layout"
import { Flower2, TrendingUp, AlertCircle, Clock } from "lucide-react"

export default function ActiveWindowsPage() {
  const activeWindowsData = [
    {
      zone: "Zone 1",
      activeCount: 42,
      totalFlowers: 480,
      stage: "Anthesis",
      lastUpdated: "15 minutes ago",
      trend: "+5 from yesterday",
      trendPositive: true,
    },
    {
      zone: "Zone 2",
      activeCount: 18,
      totalFlowers: 480,
      stage: "Anthesis",
      lastUpdated: "20 minutes ago",
      trend: "+2 from yesterday",
      trendPositive: true,
    },
    {
      zone: "Zone 3",
      activeCount: 28,
      totalFlowers: 450,
      stage: "Anthesis",
      lastUpdated: "10 minutes ago",
      trend: "+8 from yesterday",
      trendPositive: true,
    },
    {
      zone: "Zone 4",
      activeCount: 35,
      totalFlowers: 520,
      stage: "Anthesis",
      lastUpdated: "5 minutes ago",
      trend: "+12 from yesterday",
      trendPositive: true,
    },
    {
      zone: "Zone 5",
      activeCount: 4,
      totalFlowers: 520,
      stage: "Anthesis",
      lastUpdated: "25 minutes ago",
      trend: "-1 from yesterday",
      trendPositive: false,
    },
  ]

  const totalActive = activeWindowsData.reduce((sum, zone) => sum + zone.activeCount, 0)

  return (
    <DetailPageLayout 
      title="Active Pollination Windows" 
      dateRange="06 May 2024 — 12 May 2024 (Week 19)"
      breadcrumbs={[
        { label: "Dashboard", href: "/" },
        { label: "Active Windows" },
      ]}
    >
      <div className="space-y-12">
        {/* Key Metrics - Enhanced */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 space-y-2">
            <div className="flex items-center gap-2 mb-1">
              <Flower2 className="w-4 h-4 text-primary" />
              <p className="text-xs text-gray-600 uppercase tracking-wide">Total Active</p>
            </div>
            <p className="text-4xl font-bold text-primary">{totalActive}</p>
            <p className="text-xs text-gray-600">Flowers in Anthesis stage</p>
          </div>
          <div className="relative p-6 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100/50 border border-gray-200 space-y-2">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-gray-600" />
              <p className="text-xs text-gray-600 uppercase tracking-wide">Zones Active</p>
            </div>
            <p className="text-4xl font-bold text-gray-900">{activeWindowsData.length}</p>
            <p className="text-xs text-gray-600">Currently tracking</p>
          </div>
          <div className="relative p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 space-y-2">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-primary" />
              <p className="text-xs text-gray-600 uppercase tracking-wide">Avg per Zone</p>
            </div>
            <p className="text-4xl font-bold text-gray-900">{Math.round(totalActive / activeWindowsData.length)}</p>
            <p className="text-xs text-gray-600">Active windows</p>
          </div>
        </div>

        {/* Zone Breakdown - Enhanced */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Active Windows by Zone</h3>
          <div className="space-y-3">
            {activeWindowsData.map((zone, idx) => {
              const percent = Math.round((zone.activeCount / zone.totalFlowers) * 100)
              return (
                <div
                  key={idx}
                  className="group relative p-5 rounded-lg border border-gray-200 hover:border-primary/30 hover:bg-primary/5 transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{zone.zone}</h3>
                      <p className="text-xs text-gray-600">Last updated: {zone.lastUpdated}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-primary">{zone.activeCount}</p>
                      <p className="text-xs text-gray-600">active windows</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-700">
                      {zone.activeCount} of {zone.totalFlowers} flowers ({percent}%)
                    </span>
                    <span className={`text-sm font-semibold ${zone.trendPositive ? "text-primary" : "text-red-600"}`}>
                      {zone.trend}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden shadow-inner">
                    <div
                      className="bg-gradient-to-r from-primary to-primary/80 h-3 rounded-full transition-all shadow-sm"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Stage Distribution */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Stage Distribution</h3>
            <div className="space-y-3">
              <div className="relative p-5 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600 mb-1 uppercase tracking-wide">Anthesis</p>
                    <p className="text-3xl font-bold text-primary">{totalActive}</p>
                    <p className="text-xs text-gray-600 mt-2">Optimal pollination window</p>
                  </div>
                  <Flower2 className="w-8 h-8 text-primary/30" />
                </div>
              </div>
              <div className="relative p-5 rounded-lg bg-gradient-to-br from-yellow-50 to-yellow-100/50 border border-yellow-200/50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600 mb-1 uppercase tracking-wide">Pre-Anthesis</p>
                    <p className="text-3xl font-bold text-yellow-700">89</p>
                    <p className="text-xs text-gray-600 mt-2">Approaching window</p>
                  </div>
                  <Clock className="w-8 h-8 text-yellow-400/50" />
                </div>
              </div>
              <div className="relative p-5 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100/50 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600 mb-1 uppercase tracking-wide">Post-Anthesis</p>
                    <p className="text-3xl font-bold text-gray-700">34</p>
                    <p className="text-xs text-gray-600 mt-2">Window closed</p>
                  </div>
                  <AlertCircle className="w-8 h-8 text-gray-400/50" />
                </div>
              </div>
            </div>
          </div>

          {/* Insights */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Insights</h3>
            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-start gap-3">
                  <span className="text-primary mt-0.5">✓</span>
                  <p className="text-sm text-gray-700">
                    Zone 4 shows strong activity with 35 active windows, up 12 from yesterday.
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-start gap-3">
                  <span className="text-primary mt-0.5">✓</span>
                  <p className="text-sm text-gray-700">
                    Overall trend is positive with most zones showing increased activity.
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200/50">
                <div className="flex items-start gap-3">
                  <span className="text-yellow-600 mt-0.5">⚠</span>
                  <p className="text-sm text-gray-700">
                    Zone 5 has only 4 active windows. Monitor closely for pollination opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DetailPageLayout>
  )
}


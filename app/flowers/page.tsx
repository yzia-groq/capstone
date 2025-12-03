import DetailPageLayout from "@/components/detail-page-layout"

export default function FlowersPage() {
  const flowersData = [
    {
      zone: "Zone 1",
      totalFlowers: 480,
      activeFlowers: 420,
      pollinated: 408,
      inWindow: 42,
      lastWeek: 418,
      trend: "+2 flowers",
      trendPositive: true,
    },
    {
      zone: "Zone 2",
      totalFlowers: 480,
      activeFlowers: 432,
      pollinated: 216,
      inWindow: 18,
      lastWeek: 425,
      trend: "+7 flowers",
      trendPositive: true,
    },
    {
      zone: "Zone 3",
      totalFlowers: 450,
      activeFlowers: 405,
      pollinated: 324,
      inWindow: 28,
      lastWeek: 395,
      trend: "+10 flowers",
      trendPositive: true,
    },
    {
      zone: "Zone 4",
      totalFlowers: 520,
      activeFlowers: 495,
      pollinated: 478,
      inWindow: 35,
      lastWeek: 485,
      trend: "+10 flowers",
      trendPositive: true,
    },
    {
      zone: "Zone 5",
      totalFlowers: 520,
      activeFlowers: 468,
      pollinated: 198,
      inWindow: 4,
      lastWeek: 475,
      trend: "-7 flowers",
      trendPositive: false,
    },
    {
      zone: "Zone 6",
      totalFlowers: 450,
      activeFlowers: 420,
      pollinated: 396,
      inWindow: 0,
      lastWeek: 410,
      trend: "+10 flowers",
      trendPositive: true,
    },
  ]

  const totalFlowers = flowersData.reduce((sum, zone) => sum + zone.totalFlowers, 0)
  const totalActive = flowersData.reduce((sum, zone) => sum + zone.activeFlowers, 0)
  const totalPollinated = flowersData.reduce((sum, zone) => sum + zone.pollinated, 0)

  return (
    <DetailPageLayout 
      title="Total Flowers Tracked" 
      dateRange="06 May 2024 — 12 May 2024 (Week 19)"
      breadcrumbs={[
        { label: "Dashboard", href: "/" },
        { label: "Total Flowers Tracked" },
      ]}
    >
      <div className="space-y-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Total Flowers</p>
            <p className="text-4xl font-bold text-gray-900">{totalFlowers.toLocaleString()}</p>
            <p className="text-sm text-gray-600 mt-2">All tracked flowers</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Active Flowers</p>
            <p className="text-4xl font-bold text-primary">{totalActive.toLocaleString()}</p>
            <p className="text-sm text-gray-600 mt-2">Currently active</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Pollinated</p>
            <p className="text-4xl font-bold text-primary">{totalPollinated.toLocaleString()}</p>
            <p className="text-sm text-gray-600 mt-2">Successfully pollinated</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Growth Rate</p>
            <p className="text-4xl font-bold text-primary">+15%</p>
            <p className="text-sm text-gray-600 mt-2">This week</p>
          </div>
        </div>

        {/* Insights */}
        <div className="border border-gray-200 rounded-lg p-6 bg-primary/5">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Insights</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">✓</span>
              <span>Total flower count has increased by 15% this week, showing healthy growth.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">✓</span>
              <span>Zone 4 leads with 520 total flowers and strong pollination rates.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">⚠</span>
              <span>Zone 5 shows a slight decline. Monitor for potential issues.</span>
            </li>
          </ul>
        </div>

        {/* Zone Breakdown */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Flowers by Zone</h2>
          <div className="space-y-8">
            {flowersData.map((zone, idx) => (
              <div key={idx} className="border-b border-gray-200 last:border-0 pb-6 last:pb-0">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{zone.zone}</h3>
                    <p className="text-sm text-gray-600">
                      {zone.activeFlowers} active • {zone.pollinated} pollinated • {zone.inWindow} in window
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-gray-900">{zone.totalFlowers}</p>
                    <p className="text-sm text-gray-600">total flowers</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Last week: {zone.lastWeek} flowers</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${zone.trendPositive ? "text-primary" : "text-red-600"}`}>
                      {zone.trend} from yesterday
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className={`text-xs font-medium ${
                      zone.trendPositive 
                        ? zone.totalFlowers - zone.lastWeek > 5 
                          ? "text-primary" 
                          : "text-gray-600"
                        : "text-red-600"
                    }`}>
                      {zone.trendPositive 
                        ? zone.totalFlowers - zone.lastWeek > 5 
                          ? "Growing activity" 
                          : "Steady performance"
                        : "Pollination slowing"}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="bg-primary/10 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Active</p>
                    <p className="text-xl font-bold text-primary">{zone.activeFlowers}</p>
                  </div>
                  <div className="bg-green-100 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Pollinated</p>
                    <p className="text-xl font-bold text-green-700">{zone.pollinated}</p>
                  </div>
                  <div className="bg-yellow-100 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">In Window</p>
                    <p className="text-xl font-bold text-yellow-700">{zone.inWindow}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Growth Chart */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Flower Growth Trend</h2>
          <div className="h-80 flex items-end justify-between gap-4 px-4">
            {[2800, 2900, 3000, 3100, 3150, 3200, 3240].map((value, idx) => {
              const maxValue = 3240
              const minValue = 2800
              const range = maxValue - minValue
              const normalizedValue = ((value - minValue) / range) * 100
              const barHeight = Math.max(normalizedValue * 0.8 + 20, 30) // Scale to 80% + 20% base, min 30px
              
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 max-w-[120px]">
                  <div className="w-full flex flex-col items-center justify-end" style={{ height: '240px' }}>
                    <div
                      className="w-full bg-primary rounded-t hover:bg-primary/90 transition-all hover:shadow-md"
                      style={{ 
                        height: `${barHeight}px`,
                        minHeight: '30px'
                      }}
                      title={`Week ${idx + 1}: ${value.toLocaleString()} flowers`}
                    />
                  </div>
                  <div className="text-center">
                    <span className="text-xs text-gray-600 font-medium block">Wk {idx + 1}</span>
                    <span className="text-xs text-gray-500">{value.toLocaleString()}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Status Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Flower Status</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Active</span>
                  <span className="text-sm font-medium text-primary">{totalActive}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${(totalActive / totalFlowers) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Pollinated</span>
                  <span className="text-sm font-medium text-green-600">{totalPollinated}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${(totalPollinated / totalFlowers) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Inactive</span>
                  <span className="text-sm font-medium text-gray-600">{totalFlowers - totalActive}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gray-400 h-2 rounded-full"
                    style={{ width: `${((totalFlowers - totalActive) / totalFlowers) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Top Zones</h3>
            <div className="space-y-3">
              {flowersData
                .sort((a, b) => b.totalFlowers - a.totalFlowers)
                .slice(0, 3)
                .map((zone) => (
                  <div key={zone.zone} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{zone.zone}</span>
                    <span className="text-sm font-medium text-gray-900">{zone.totalFlowers}</span>
                  </div>
                ))}
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Growth Leaders</h3>
            <div className="space-y-3">
              {flowersData
                .filter((zone) => zone.trendPositive)
                .sort((a, b) => {
                  const aNum = parseInt(a.trend.replace(/\D/g, ""))
                  const bNum = parseInt(b.trend.replace(/\D/g, ""))
                  return bNum - aNum
                })
                .slice(0, 3)
                .map((zone) => (
                  <div key={zone.zone} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{zone.zone}</span>
                    <span className="text-sm font-medium text-primary">{zone.trend}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </DetailPageLayout>
  )
}


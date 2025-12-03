import DetailPageLayout from "@/components/detail-page-layout"

export default function SuccessRatePage() {
  const successRateData = [
    {
      zone: "Zone 1",
      successRate: 85,
      pollinated: 408,
      total: 480,
      lastWeek: 82,
      trend: "+3%",
      trendPositive: true,
    },
    {
      zone: "Zone 2",
      successRate: 45,
      pollinated: 216,
      total: 480,
      lastWeek: 41,
      trend: "+4%",
      trendPositive: true,
    },
    {
      zone: "Zone 3",
      successRate: 72,
      pollinated: 324,
      total: 450,
      lastWeek: 68,
      trend: "+4%",
      trendPositive: true,
    },
    {
      zone: "Zone 4",
      successRate: 92,
      pollinated: 478,
      total: 520,
      lastWeek: 88,
      trend: "+4%",
      trendPositive: true,
    },
    {
      zone: "Zone 5",
      successRate: 38,
      pollinated: 198,
      total: 520,
      lastWeek: 42,
      trend: "-4%",
      trendPositive: false,
    },
    {
      zone: "Zone 6",
      successRate: 88,
      pollinated: 396,
      total: 450,
      lastWeek: 85,
      trend: "+3%",
      trendPositive: true,
    },
  ]

  const overallSuccessRate = Math.round(
    (successRateData.reduce((sum, zone) => sum + zone.pollinated, 0) /
      successRateData.reduce((sum, zone) => sum + zone.total, 0)) *
      100,
  )

  return (
    <DetailPageLayout 
      title="Window Success Rate" 
      dateRange="06 May 2024 — 12 May 2024 (Week 19)"
      breadcrumbs={[
        { label: "Dashboard", href: "/" },
        { label: "Window Success Rate" },
      ]}
    >
      <div className="space-y-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Overall Success Rate</p>
            <p className="text-4xl font-bold text-primary">{overallSuccessRate}%</p>
            <p className="text-sm text-gray-600 mt-2">Flowers pollinated in window</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Total Pollinated</p>
            <p className="text-4xl font-bold text-gray-900">
              {successRateData.reduce((sum, zone) => sum + zone.pollinated, 0).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600 mt-2">Flowers successfully pollinated</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Zones Above Target</p>
            <p className="text-4xl font-bold text-gray-900">
              {successRateData.filter((zone) => zone.successRate >= 75).length}
            </p>
            <p className="text-sm text-gray-600 mt-2">Zones meeting 75%+ target</p>
          </div>
        </div>

        {/* Recommendations */}
        <div className="border border-gray-200 rounded-lg p-6 bg-primary/5">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recommendations</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">✓</span>
              <span>Zone 4 and Zone 6 are performing excellently with success rates above 88%.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">⚠</span>
              <span>Zone 2 and Zone 5 need immediate attention. Review pollination timing and frequency.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">✓</span>
              <span>Overall trend is positive with most zones showing improvement this week.</span>
            </li>
          </ul>
        </div>

        {/* Zone Breakdown */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Success Rate by Zone</h2>
          <div className="space-y-6">
            {successRateData.map((zone, idx) => (
              <div key={idx} className="border-b border-gray-200 last:border-0 pb-6 last:pb-0">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{zone.zone}</h3>
                    <p className="text-sm text-gray-600">
                      {zone.pollinated} of {zone.total} flowers pollinated
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-primary">{zone.successRate}%</p>
                    <p className="text-sm text-gray-600">success rate</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Last week: {zone.lastWeek}%</span>
                  <span className={`text-sm font-medium ${zone.trendPositive ? "text-primary" : "text-red-600"}`}>
                    {zone.trend} this week
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div
                    className={`h-4 rounded-full ${
                      zone.successRate >= 75 ? "bg-primary" : zone.successRate >= 50 ? "bg-yellow-500" : "bg-red-500"
                    }`}
                    style={{ width: `${zone.successRate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Excellent (75%+)</h3>
            <div className="space-y-3">
              {successRateData
                .filter((zone) => zone.successRate >= 75)
                .map((zone) => (
                  <div key={zone.zone} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{zone.zone}</span>
                    <span className="text-sm font-medium text-primary">{zone.successRate}%</span>
                  </div>
                ))}
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Moderate (50-74%)</h3>
            <div className="space-y-3">
              {successRateData
                .filter((zone) => zone.successRate >= 50 && zone.successRate < 75)
                .map((zone) => (
                  <div key={zone.zone} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{zone.zone}</span>
                    <span className="text-sm font-medium text-yellow-600">{zone.successRate}%</span>
                  </div>
                ))}
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Needs Attention (&lt;50%)</h3>
            <div className="space-y-3">
              {successRateData
                .filter((zone) => zone.successRate < 50)
                .map((zone) => (
                  <div key={zone.zone} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{zone.zone}</span>
                    <span className="text-sm font-medium text-red-600">{zone.successRate}%</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </DetailPageLayout>
  )
}


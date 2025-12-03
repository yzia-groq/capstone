import DetailPageLayout from "@/components/detail-page-layout"

export default function MissedWindowsPage() {
  const missedWindowsData = [
    {
      zone: "Zone 2",
      missedCount: 12,
      totalFlowers: 480,
      lastUpdated: "2 hours ago",
      trend: "+4 from yesterday",
    },
    {
      zone: "Zone 5",
      missedCount: 15,
      totalFlowers: 520,
      lastUpdated: "2 hours ago",
      trend: "+7 from yesterday",
    },
    {
      zone: "Zone 7",
      missedCount: 7,
      totalFlowers: 390,
      lastUpdated: "2 hours ago",
      trend: "-2 from yesterday",
    },
  ]

  const totalMissed = missedWindowsData.reduce((sum, zone) => sum + zone.missedCount, 0)

  return (
    <DetailPageLayout title="Missed Pollination Windows" dateRange="06 May 2024 — 12 May 2024 (Week 19)">
      <div className="space-y-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Total Missed Windows</p>
            <p className="text-4xl font-bold text-red-600">{totalMissed}</p>
            <p className="text-sm text-gray-600 mt-2">Flowers past optimal stage</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Zones Affected</p>
            <p className="text-4xl font-bold text-gray-900">{missedWindowsData.length}</p>
            <p className="text-sm text-gray-600 mt-2">Require attention</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Avg per Zone</p>
            <p className="text-4xl font-bold text-gray-900">{Math.round(totalMissed / missedWindowsData.length)}</p>
            <p className="text-sm text-gray-600 mt-2">Missed windows</p>
          </div>
        </div>

        {/* Recommendations */}
        <div className="border border-gray-200 rounded-lg p-6 bg-yellow-50">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recommendations</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">⚠</span>
              <span>Zone 5 has the highest missed windows. Increase pollination frequency in this area.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 mt-1">⚠</span>
              <span>Review camera scan timing to ensure flowers are detected during Anthesis stage.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Zone 7 showing improvement with reduced missed windows this week.</span>
            </li>
          </ul>
        </div>

        {/* Zone Breakdown */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Missed Windows by Zone</h2>
          <div className="space-y-6">
            {missedWindowsData.map((zone, idx) => (
              <div key={idx} className="border-b border-gray-200 last:border-0 pb-6 last:pb-0">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{zone.zone}</h3>
                    <p className="text-sm text-gray-600">Last updated: {zone.lastUpdated}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-red-600">{zone.missedCount}</p>
                    <p className="text-sm text-gray-600">flowers</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">
                    {zone.missedCount} of {zone.totalFlowers} flowers (
                    {Math.round((zone.missedCount / zone.totalFlowers) * 100)}%)
                  </span>
                  <span className="text-sm text-red-600 font-medium">{zone.trend}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-red-500 h-3 rounded-full"
                    style={{ width: `${(zone.missedCount / zone.totalFlowers) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DetailPageLayout>
  )
}

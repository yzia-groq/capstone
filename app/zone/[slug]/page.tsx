import DetailPageLayout from "@/components/detail-page-layout"
import FlowerMapViewer from "@/components/flower-map-viewer"
import { TrendingUp, Flower2, AlertCircle, Camera } from "lucide-react"

export default async function ZoneDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const zoneName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  const zoneData = {
    anthesisFlowers: 52, // Ready for pollination
    postAnthesisFlowers: 18, // Past optimal stage
    totalFlowers: 480,
    activeWindows: 52,
    missedWindows: 12,
    lastScan: "2 hours ago",
    weeklyWindowSuccess: [85, 87, 86, 89, 88, 91, 89],
    cameraScans: 156,
  }

  const successRate = Math.round((zoneData.anthesisFlowers / (zoneData.anthesisFlowers + zoneData.missedWindows)) * 100)
  const anthesisPercent = Math.round((zoneData.anthesisFlowers / zoneData.totalFlowers) * 100)
  const postAnthesisPercent = Math.round((zoneData.postAnthesisFlowers / zoneData.totalFlowers) * 100)
  const otherPercent = 100 - anthesisPercent - postAnthesisPercent

  // Get recommendation based on zone performance
  const getRecommendation = (zoneName: string, successRate: number, missedWindows: number) => {
    const zoneNum = parseInt(zoneName.replace("Zone ", "")) || 1
    const recommendations = [
      "Prioritize pollination in the next 4 hours.",
      "Monitor hive access — missed windows trending upward.",
      "No action needed — strong Pollination Success Rate.",
      "Optimal window open — increase manual pollination.",
      "Action needed: adjust hive placement or increase manual activity.",
    ]
    
    if (successRate >= 80 && missedWindows < 5) {
      return "No action needed — strong pollination rate."
    } else if (successRate < 50 || missedWindows > 10) {
      return "Action needed: adjust hive placement or increase manual activity."
    } else if (missedWindows > 5) {
      return "Monitor hive access — missed windows trending upward."
    } else {
      return recommendations[zoneNum - 1] || "Prioritize pollination activity in the next 4 hours."
    }
  }

  const recommendation = getRecommendation(zoneName, successRate, zoneData.missedWindows)

  // Generate one-sentence narrative
  const getNarrative = (zoneName: string, successRate: number, missedWindows: number) => {
    if (successRate >= 80 && missedWindows < 5) {
      return `${zoneName} is performing well overall with ${successRate}% Pollination Success Rate and low missed windows. Active Anthesis Windows are stable.`
    } else if (successRate < 50 || missedWindows > 10) {
      return `${zoneName} is underperforming, with ${successRate}% success rate and ${missedWindows} missed windows. Action recommended: adjust hive placement or increase manual activity.`
    } else if (missedWindows > 5) {
      return `${zoneName} is performing well overall, but has rising missed windows (${missedWindows}). Prioritize hive placement this week.`
    } else {
      return `${zoneName} is performing well with ${successRate}% Pollination Success Rate this week, ${zoneData.activeWindows} Active Anthesis Windows, and low missed windows. Performance is stable.`
    }
  }

  const narrative = getNarrative(zoneName, successRate, zoneData.missedWindows)

  return (
    <DetailPageLayout 
      title={zoneName} 
      dateRange="06 May 2024 — 12 May 2024 (Week 19)"
      breadcrumbs={[
        { label: "Dashboard", href: "/" },
        { label: zoneName },
      ]}
    >
      <div className="space-y-8">
        {/* One-sentence narrative */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-700 leading-relaxed">{narrative}</p>
        </div>

        {/* Recommendation Section */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 mb-1">Recommended Action</p>
              <p className="text-sm text-gray-700">{recommendation}</p>
            </div>
          </div>
        </div>

        {/* Key Metrics - Enhanced with Visual Interest */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <a href="/performance" className="relative p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 space-y-2 hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer group">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-primary" />
              <p className="text-xs text-gray-600 uppercase tracking-wide">Success Rate</p>
            </div>
            <p className="text-4xl font-bold text-gray-900 group-hover:text-primary transition-colors">{successRate}%</p>
            <p className="text-xs text-gray-600">This week <span className="text-primary font-medium">(+5% vs last week)</span></p>
          </a>
          <a href={`/zone/${slug}`} className="relative p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 space-y-2 hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer group">
            <div className="flex items-center gap-2 mb-1">
              <Flower2 className="w-4 h-4 text-primary" />
              <p className="text-xs text-gray-600 uppercase tracking-wide">Active Windows</p>
            </div>
            <p className="text-4xl font-bold text-primary group-hover:text-primary/80 transition-colors">{zoneData.activeWindows}</p>
            <p className="text-xs text-gray-600">Ready for pollination <span className="text-primary font-medium">(+3 from yesterday)</span></p>
          </a>
          <a href="/active-windows" className="relative p-6 rounded-xl bg-gradient-to-br from-red-50 to-red-100/50 border border-red-200/50 space-y-2 hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer group">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <p className="text-xs text-gray-600 uppercase tracking-wide">Missed Windows</p>
            </div>
            <p className="text-4xl font-bold text-red-600 group-hover:text-red-700 transition-colors">{zoneData.missedWindows}</p>
            <p className="text-xs text-gray-600">Post-anthesis <span className="text-red-600 font-medium">(+2 from yesterday)</span></p>
          </a>
          <div className="relative p-6 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100/50 border border-gray-200 space-y-2 hover:shadow-lg hover:scale-[1.02] transition-all">
            <div className="flex items-center gap-2 mb-1">
              <Camera className="w-4 h-4 text-gray-600" />
              <p className="text-xs text-gray-600 uppercase tracking-wide">Total Flowers</p>
            </div>
            <p className="text-4xl font-bold text-gray-900">{zoneData.totalFlowers}</p>
            <p className="text-xs text-gray-600">Last scan: {zoneData.lastScan} <span className="text-gray-500">(~stable)</span></p>
          </div>
        </div>

        {/* Flower Map - Primary Visual */}
        <FlowerMapViewer zoneName={zoneName} />

        {/* Two Column Layout for Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Stage Distribution - Simplified */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4" style={{ fontWeight: 600 }}>Stage Distribution</h3>
              <div className="space-y-4">
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-sm font-medium text-gray-900">Anthesis</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">
                        {zoneData.anthesisFlowers} ({anthesisPercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden shadow-inner">
                      <div
                        className="bg-gradient-to-r from-primary to-primary/80 h-3 rounded-full transition-all shadow-sm"
                        style={{ width: `${anthesisPercent}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <span className="text-sm font-medium text-gray-900">Post-Anthesis</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">
                        {zoneData.postAnthesisFlowers} ({postAnthesisPercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden shadow-inner">
                      <div
                        className="bg-gradient-to-r from-red-500 to-red-400 h-3 rounded-full transition-all shadow-sm"
                        style={{ width: `${postAnthesisPercent}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        <span className="text-sm font-medium text-gray-900">Pre-Anthesis & Pollinated</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">
                        {zoneData.totalFlowers - zoneData.anthesisFlowers - zoneData.postAnthesisFlowers} ({otherPercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden shadow-inner">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-400 h-3 rounded-full transition-all shadow-sm"
                        style={{ width: `${otherPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Performance - Enhanced Visual */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide" style={{ fontWeight: 600 }}>Weekly Performance</h3>
                <a
                  href="/performance"
                  className="text-xs font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
                >
                  View Trends →
                </a>
              </div>
              <div className="grid grid-cols-7 gap-3">
                {zoneData.weeklyWindowSuccess.map((value, idx) => {
                  const isHigh = value >= 88
                  const isLow = value < 86
                  const prevValue = idx > 0 ? zoneData.weeklyWindowSuccess[idx - 1] : value
                  const delta = value - prevValue
                  const deltaPercent = idx > 0 ? Math.round((delta / prevValue) * 100) : 0
                  
                  return (
                    <div
                      key={idx}
                      className={`relative p-4 rounded-lg text-center transition-all hover:scale-105 hover:shadow-md ${
                        isHigh
                          ? "bg-primary/10 border border-primary/20"
                          : isLow
                            ? "bg-red-50 border border-red-100"
                            : "bg-gray-50 border border-gray-200"
                      }`}
                    >
                      <p className={`text-xl font-bold mb-1 ${isHigh ? "text-primary" : isLow ? "text-red-600" : "text-gray-900"}`}>
                        {value}%
                      </p>
                      {idx > 0 && (
                        <p className={`text-xs font-medium mb-1 ${delta >= 0 ? "text-primary" : "text-red-600"}`}>
                          {delta >= 0 ? "↑" : "↓"} {Math.abs(delta)}% ({deltaPercent >= 0 ? "+" : ""}{deltaPercent}%)
                        </p>
                      )}
                      <p className="text-xs text-gray-500">Day {idx + 1}</p>
                      {/* Mini visual indicator */}
                      <div className="mt-2 h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            isHigh ? "bg-primary" : isLow ? "bg-red-500" : "bg-gray-400"
                          }`}
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity - Enhanced Visual */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4" style={{ fontWeight: 600 }}>Recent Scans</h3>
          <div className="space-y-3">
            {[
              { time: "2 hours ago", flowers: 480, anthesis: 52, postAnthesis: 18, anthesisDelta: 3, postDelta: 2 },
              { time: "8 hours ago", flowers: 478, anthesis: 49, postAnthesis: 16, anthesisDelta: -2, postDelta: 2 },
              { time: "14 hours ago", flowers: 475, anthesis: 51, postAnthesis: 14, anthesisDelta: 2, postDelta: -1 },
              { time: "20 hours ago", flowers: 473, anthesis: 48, postAnthesis: 15, anthesisDelta: -1, postDelta: 1 },
            ].map((scan, idx) => (
              <div
                key={idx}
                className="group relative p-4 rounded-lg border border-gray-200 hover:border-primary/30 hover:bg-primary/5 transition-all hover:shadow-md hover:scale-[1.01]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <span className="text-sm font-semibold text-gray-900 w-28 flex items-center gap-1">
                      🕒 {scan.time}
                    </span>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">
                        <span className="font-bold text-gray-900">{scan.flowers}</span> total →
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="text-lg">🌼</span>
                        <span className="text-green-700 font-semibold">{scan.anthesis}</span>
                        <span className="text-xs text-green-700 font-medium">anthesis</span>
                        {scan.anthesisDelta !== 0 && (
                          <span className={`text-xs font-medium ${scan.anthesisDelta > 0 ? "text-green-700" : "text-red-600"}`}>
                            ({scan.anthesisDelta > 0 ? "↑" : "↓"}{Math.abs(scan.anthesisDelta)})
                          </span>
                        )}
                      </div>
                      <span className="text-gray-400">•</span>
                      <div className="flex items-center gap-1">
                        <span className="text-lg">🚫</span>
                        <span className="text-red-600 font-semibold">{scan.postAnthesis}</span>
                        <span className="text-xs text-red-600">post</span>
                        {scan.postDelta !== 0 && (
                          <span className={`text-xs font-medium ${scan.postDelta > 0 ? "text-red-600" : "text-primary"}`}>
                            ({scan.postDelta > 0 ? "↑" : "↓"}{Math.abs(scan.postDelta)})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DetailPageLayout>
  )
}

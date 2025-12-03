"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Flame, Flower2, Clock, Info, TrendingUp, TrendingDown, Minus, Camera, X, ChevronDown, ChevronUp } from "lucide-react"

interface Insight {
  id: string
  type: "missed-window" | "peak-anthesis" | "window-closing" | "camera-issue" | "timing-efficiency" | "positive-trend" | "stable"
  severity: "critical" | "warning" | "opportunity" | "info"
  zone: string
  title: string
  description: string
  whyItMatters: string
  recommendation: string
  metric?: string
  timeRemaining?: string
  trend?: string
  trendDirection?: "up" | "down" | "stable"
  trendValue?: string
  generatedAt: string
  imageEvidence?: string
  forecast?: Array<"good" | "poor" | "uncertain">
  confidence?: "high" | "medium" | "low"
}

interface EnhancedInsightsDashboardProps {
  zones: string[]
  onZoneHighlight?: (zone: string | null) => void
}

export default function EnhancedInsightsDashboard({ zones, onZoneHighlight }: EnhancedInsightsDashboardProps) {
  const router = useRouter()
  const [selectedFilter, setSelectedFilter] = useState<"all" | "critical" | "warning" | "opportunity" | "info">("all")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [expandedInsights, setExpandedInsights] = useState<Set<string>>(new Set())
  const insightsRef = useRef<HTMLDivElement>(null)

  const insights: Insight[] = [
    {
      id: "1",
      type: "missed-window",
      severity: "critical",
      zone: "Zone 2",
      title: "Missed Windows (Critical)",
      description: "12 flowers transitioned to post-anthesis in the last 4 hours.",
      whyItMatters: "This indicates bees may not be visiting this zone frequently enough.",
      recommendation: "Move hive closer to aisle 2 or increase manual pollination.",
      metric: "12 flowers",
      trendDirection: "down",
      trendValue: "-8%",
      generatedAt: "15 minutes ago",
      imageEvidence: "/images/screenshot-202025-12-03-20at-205.png",
      forecast: ["poor", "poor", "uncertain", "uncertain", "uncertain", "uncertain"],
      confidence: "high",
    },
    {
      id: "2",
      type: "peak-anthesis",
      severity: "opportunity",
      zone: "Zone 4",
      title: "Peak Anthesis",
      description: "Anthesis up 32% vs morning baseline.",
      whyItMatters: "Optimal pollination window is now open with high flower availability.",
      recommendation: "Increase bee access or schedule manual pollination over the next 6 hours.",
      trendDirection: "up",
      trendValue: "+32%",
      generatedAt: "8 minutes ago",
      imageEvidence: "/images/screenshot-202025-12-03-20at-205.png",
      forecast: ["good", "good", "good", "uncertain", "uncertain", "uncertain"],
      confidence: "high",
    },
    {
      id: "3",
      type: "window-closing",
      severity: "warning",
      zone: "Zone 3",
      title: "Window Closing",
      description: "Anthesis trending down faster than usual.",
      whyItMatters: "Flowers are transitioning to post-anthesis faster than the typical 6-hour window.",
      recommendation: "Prioritize pollination in this zone immediately.",
      timeRemaining: "~3 hrs left",
      trendDirection: "down",
      trendValue: "-12%",
      generatedAt: "22 minutes ago",
      imageEvidence: "/images/screenshot-202025-12-03-20at-205.png",
      forecast: ["uncertain", "poor", "poor", "poor", "poor", "poor"],
      confidence: "medium",
    },
    {
      id: "4",
      type: "camera-issue",
      severity: "warning",
      zone: "Zone 5",
      title: "Camera Issue",
      description: "Detected flowers dropped by 70% since yesterday.",
      whyItMatters: "Sudden detection drop suggests camera misalignment or obstruction blocking view.",
      recommendation: "Inspect camera alignment or check for obstructions.",
      metric: "-70%",
      trendDirection: "down",
      trendValue: "-70%",
      generatedAt: "1 hour ago",
      imageEvidence: "/images/screenshot-202025-12-03-20at-205.png",
      forecast: ["uncertain", "uncertain", "uncertain", "uncertain", "uncertain", "uncertain"],
      confidence: "low",
    },
    {
      id: "5",
      type: "timing-efficiency",
      severity: "warning",
      zone: "Zone 1",
      title: "Low Pollination Efficiency",
      description: "High anthesis → high post-anthesis with low success rate.",
      whyItMatters: "Flowers are entering and leaving anthesis without sufficient pollination.",
      recommendation: "Review pollination timing and frequency for this zone.",
      trendDirection: "down",
      trendValue: "-12%",
      generatedAt: "35 minutes ago",
      imageEvidence: "/images/screenshot-202025-12-03-20at-205.png",
      forecast: ["uncertain", "poor", "poor", "uncertain", "uncertain", "uncertain"],
      confidence: "medium",
    },
    {
      id: "6",
      type: "positive-trend",
      severity: "info",
      zone: "Zone 6",
      title: "Stable Pollination Efficiency in Zone 6",
      description: "Anthesis levels consistent with last week's baseline.",
      whyItMatters: "Zone is performing within expected parameters with no immediate action needed.",
      recommendation: "Maintain current pollination strategy.",
      trendDirection: "stable",
      trendValue: "stable",
      generatedAt: "2 hours ago",
      forecast: ["good", "good", "good", "good", "uncertain", "uncertain"],
      confidence: "high",
    },
  ]

  const getInsightIcon = (type: Insight["type"], severity: Insight["severity"]) => {
    if (severity === "critical") return <Flame className="w-4 h-4" />
    if (type === "peak-anthesis" || severity === "opportunity") return <Flower2 className="w-4 h-4" />
    if (type === "window-closing" || severity === "warning") return <Clock className="w-4 h-4" />
    return <Info className="w-4 h-4" />
  }

  const getTrendIcon = (direction?: "up" | "down" | "stable") => {
    switch (direction) {
      case "up":
        return <TrendingUp className="w-3 h-3" />
      case "down":
        return <TrendingDown className="w-3 h-3" />
      case "stable":
        return <Minus className="w-3 h-3" />
      default:
        return null
    }
  }

  const getSeverityColor = (severity: Insight["severity"]) => {
    switch (severity) {
      case "critical":
        return "border-l-red-500"
      case "warning":
        return "border-l-yellow-500"
      case "opportunity":
        return "border-l-primary"
      case "info":
        return "border-l-gray-400"
    }
  }

  const getSeverityBarColor = (severity: Insight["severity"]) => {
    switch (severity) {
      case "critical":
        return "bg-red-500"
      case "warning":
        return "bg-yellow-500"
      case "opportunity":
        return "bg-primary"
      case "info":
        return "bg-gray-400"
    }
  }

  const toggleExpand = (id: string) => {
    setExpandedInsights((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const collapseAll = () => {
    setExpandedInsights(new Set())
  }

  const expandAll = () => {
    setExpandedInsights(new Set(filteredInsights.map(i => i.id)))
  }

  // Get current time for "Last updated" timestamp
  const [lastUpdated, setLastUpdated] = useState(new Date())
  
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date())
    }, 5 * 60 * 1000) // Update every 5 minutes
    
    return () => clearInterval(interval)
  }, [])
  
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  }

  const handleZoneClick = (zone: string) => {
    if (onZoneHighlight) {
      onZoneHighlight(zone)
      setTimeout(() => {
        const zoneMapElement = document.getElementById("zone-map")
        if (zoneMapElement) {
          zoneMapElement.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }, 100)
    }
    router.push(`/zone/${zone.toLowerCase().replace(/\s+/g, "-")}`)
  }

  const handleFilterClick = (filter: "all" | "critical" | "warning" | "opportunity" | "info") => {
    setSelectedFilter(filter)
  }

  const filteredInsights = selectedFilter === "all" 
    ? insights 
    : insights.filter((i) => i.severity === selectedFilter)

  const criticalCount = insights.filter((i) => i.severity === "critical").length
  const warningCount = insights.filter((i) => i.severity === "warning").length
  const opportunityCount = insights.filter((i) => i.severity === "opportunity").length
  const infoCount = insights.filter((i) => i.severity === "info").length

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        {/* Last Updated Timestamp */}
        <div className="mb-4 pb-3 border-b border-gray-200">
          <p className="text-xs text-gray-500">
            Last updated: <span className="font-medium text-gray-700">{formatTime(lastUpdated)}</span> · Auto-refreshing every 5 minutes
          </p>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Insights & Recommendations</h2>
            <p className="text-sm text-gray-600">Actionable insights for your greenhouse</p>
          </div>
        </div>

        {/* Filter Pills and Collapse All */}
        <div className="flex items-center justify-between gap-2 mb-6 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handleFilterClick("all")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              selectedFilter === "all"
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All ({insights.length})
          </button>
          <button
            onClick={() => handleFilterClick("critical")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
              selectedFilter === "critical"
                ? "bg-red-100 text-red-700 border border-red-300"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Critical
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
              selectedFilter === "critical"
                ? "bg-red-200 text-red-800"
                : "bg-gray-200 text-gray-700"
            }`}>
              {criticalCount}
            </span>
          </button>
          <button
            onClick={() => handleFilterClick("warning")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
              selectedFilter === "warning"
                ? "bg-yellow-100 text-yellow-700 border border-yellow-300"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Warnings
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
              selectedFilter === "warning"
                ? "bg-yellow-200 text-yellow-800"
                : "bg-gray-200 text-gray-700"
            }`}>
              {warningCount}
            </span>
          </button>
          <button
            onClick={() => handleFilterClick("opportunity")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
              selectedFilter === "opportunity"
                ? "bg-primary/10 text-primary border border-primary/30"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Opportunities
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
              selectedFilter === "opportunity"
                ? "bg-primary/20 text-primary"
                : "bg-gray-200 text-gray-700"
            }`}>
              {opportunityCount}
            </span>
          </button>
          <button
            onClick={() => handleFilterClick("info")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
              selectedFilter === "info"
                ? "bg-gray-200 text-gray-800 border border-gray-300"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Info
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
              selectedFilter === "info"
                ? "bg-gray-300 text-gray-900"
                : "bg-gray-200 text-gray-700"
            }`}>
              {infoCount}
            </span>
          </button>
          </div>
          <button
            onClick={expandedInsights.size === 0 ? expandAll : collapseAll}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
          >
            {expandedInsights.size === 0 ? "Expand All" : "Collapse All"}
          </button>
        </div>


        {/* Insights Cards - Simplified */}
        <div ref={insightsRef} className="space-y-3">
          {filteredInsights.map((insight) => {
            const isExpanded = expandedInsights.has(insight.id)
            const severityColor = getSeverityColor(insight.severity)
            
            return (
              <div
                key={insight.id}
                className={`border-l-4 ${severityColor} border-r border-t border-b border-gray-200 bg-white rounded-lg hover:shadow-lg hover:scale-[1.01] hover:border-primary/30 transition-all relative`}
              >
                {/* 4px Severity Bar */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${getSeverityBarColor(insight.severity)} rounded-l-lg`} />
                {/* Compact Header - Always Visible */}
                <div
                  className="p-4 cursor-pointer"
                  onClick={() => toggleExpand(insight.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="text-gray-600 flex-shrink-0">
                        {getInsightIcon(insight.type, insight.severity)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="font-semibold text-gray-900">{insight.zone}</span>
                          <span className="text-sm text-gray-600">—</span>
                          <span className="text-sm text-gray-700">{insight.title}</span>
                          {insight.confidence && (
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                              insight.confidence === "high"
                                ? "bg-green-100 text-green-700"
                                : insight.confidence === "medium"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-red-100 text-red-700"
                            }`}>
                              Insight Reliability: {insight.confidence.charAt(0).toUpperCase() + insight.confidence.slice(1)}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 ml-4 flex-shrink-0">
                      {/* Trend/Metric */}
                      {insight.trendDirection && insight.trendValue && (
                        <div className="flex items-center gap-1 text-sm">
                          {getTrendIcon(insight.trendDirection)}
                          <span className="text-gray-700 font-medium">{insight.trendValue}</span>
                        </div>
                      )}
                      {insight.metric && !insight.trendValue && (
                        <span className="text-sm font-semibold text-gray-900">{insight.metric}</span>
                      )}
                      {insight.timeRemaining && (
                        <span className="text-sm font-semibold text-gray-700">{insight.timeRemaining}</span>
                      )}
                      {/* Expand Icon */}
                      <div className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}>
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Details - Hidden by Default */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-4 border-t border-gray-100 animate-[fadeIn_0.3s_ease-in]">
                    <div className="space-y-4">
                      {/* Why It Matters */}
                      <div className="animate-[fadeIn_0.3s_ease-in_0.1s_both]">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                          Why it matters
                        </p>
                        <p className="text-sm text-gray-700 leading-relaxed">{insight.whyItMatters}</p>
                      </div>

                      {/* Recommendation */}
                      <div className="animate-[fadeIn_0.3s_ease-in_0.15s_both]">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                          Recommendation
                        </p>
                        <p className="text-sm text-gray-900 font-medium leading-relaxed">{insight.recommendation}</p>
                      </div>

                      {/* Forecast Bar */}
                      {insight.forecast && (
                        <div className="animate-[fadeIn_0.3s_ease-in_0.2s_both]">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                            Next 6 hours forecast
                          </p>
                          <div className="flex gap-1 mb-2">
                            {insight.forecast.map((status, idx) => (
                              <div
                                key={idx}
                                className={`flex-1 h-2 rounded transition-all duration-500 ${
                                  status === "good"
                                    ? "bg-primary"
                                    : status === "poor"
                                      ? "bg-red-500"
                                      : "bg-gray-300"
                                }`}
                                style={{ 
                                  animation: `fadeIn 0.3s ease-in ${idx * 0.05}s both`
                                }}
                                title={`Hour ${idx + 1}: ${status === "good" ? "Good" : status === "poor" ? "Poor" : "Uncertain"}`}
                              />
                            ))}
                          </div>
                          {/* Forecast Legend */}
                          <div className="flex items-center gap-4 text-[10px] text-gray-500">
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full bg-primary" />
                              <span>Strong opportunity</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full bg-red-500" />
                              <span>Likelihood of missed windows</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full bg-gray-300" />
                              <span>Uncertain window</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-xs text-gray-500">Generated {insight.generatedAt}</span>
                          <div className="flex items-center gap-2">
                            {insight.imageEvidence && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setSelectedImage(insight.imageEvidence || null)
                                }}
                                className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 rounded-md text-sm font-medium transition-colors"
                              >
                                <Camera className="w-4 h-4" />
                                View Snapshot
                              </button>
                            )}
                            <a
                              href="/performance"
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 rounded-md text-sm font-medium transition-colors"
                            >
                              See {insight.zone} Trend →
                            </a>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                handleZoneClick(insight.zone)
                              }}
                              className="flex items-center gap-2 px-3 py-1.5 bg-primary hover:bg-primary/90 text-white rounded-md text-sm font-medium transition-colors"
                            >
                              View Zone
                              <span>→</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Image Evidence Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full shadow-2xl">
            <div className="border-b border-gray-200 p-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Camera Snapshot Evidence</h3>
              <button
                onClick={() => setSelectedImage(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <img
                src={selectedImage || "/placeholder.svg"}
                alt="Camera snapshot evidence"
                className="w-full h-auto rounded-lg border border-gray-200"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

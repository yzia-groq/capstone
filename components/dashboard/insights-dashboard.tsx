"use client"

import { useRouter } from "next/navigation"
import { AlertTriangle, Flower2, Clock, Camera, TrendingDown, CheckCircle2, Lightbulb } from "lucide-react"

interface Insight {
  id: string
  type: "missed-window" | "peak-anthesis" | "window-closing" | "camera-issue" | "timing-efficiency" | "positive-trend"
  severity: "critical" | "warning" | "opportunity" | "info"
  zone: string
  title: string
  description: string
  recommendation: string
  metric?: string
  timeRemaining?: string
  trend?: string
}

export default function InsightsDashboard() {
  const router = useRouter()

  // Get top 3 most important insights
  const insights: Insight[] = [
    {
      id: "1",
      type: "missed-window",
      severity: "critical",
      zone: "Zone 2",
      title: "Critical Missed Windows",
      description: "12 flowers transitioned to post-anthesis in the last 4 hours.",
      recommendation: "Move hive closer to aisle 2 or increase pollination activity.",
      metric: "12 flowers",
    },
    {
      id: "2",
      type: "peak-anthesis",
      severity: "opportunity",
      zone: "Zone 4",
      title: "High Opportunity — Peak Anthesis",
      description: "Anthesis up 32% vs morning baseline.",
      recommendation: "Increase bee access or schedule manual pollination over the next 6 hours.",
      trend: "+32%",
    },
    {
      id: "3",
      type: "window-closing",
      severity: "warning",
      zone: "Zone 3",
      title: "Window Closing Soon",
      description: "Anthesis trending down faster than usual.",
      recommendation: "Prioritize pollination in this zone immediately.",
      timeRemaining: "~3 hrs left",
    },
  ]

  const getInsightIcon = (type: Insight["type"]) => {
    switch (type) {
      case "missed-window":
        return <AlertTriangle className="w-4 h-4" />
      case "peak-anthesis":
        return <Flower2 className="w-4 h-4" />
      case "window-closing":
        return <Clock className="w-4 h-4" />
      case "camera-issue":
        return <Camera className="w-4 h-4" />
      case "timing-efficiency":
        return <TrendingDown className="w-4 h-4" />
      case "positive-trend":
        return <CheckCircle2 className="w-4 h-4" />
    }
  }

  const getSeverityStyles = (severity: Insight["severity"]) => {
    switch (severity) {
      case "critical":
        return {
          border: "border-red-500/50",
          bg: "bg-red-50",
          icon: "text-red-600",
          badge: "bg-red-100 text-red-800",
        }
      case "warning":
        return {
          border: "border-yellow-500/50",
          bg: "bg-yellow-50",
          icon: "text-yellow-600",
          badge: "bg-yellow-100 text-yellow-800",
        }
      case "opportunity":
        return {
          border: "border-primary/50",
          bg: "bg-primary/5",
          icon: "text-primary",
          badge: "bg-primary/10 text-primary",
        }
      case "info":
        return {
          border: "border-blue-500/50",
          bg: "bg-blue-50",
          icon: "text-blue-600",
          badge: "bg-blue-100 text-blue-800",
        }
    }
  }

  const handleZoneClick = (zone: string) => {
    router.push(`/zone/${zone.toLowerCase().replace(/\s+/g, "-")}`)
  }

  const handleViewAll = () => {
    router.push("/insights")
  }

  const criticalCount = insights.filter((i) => i.severity === "critical").length
  const warningCount = insights.filter((i) => i.severity === "warning").length
  const opportunityCount = insights.filter((i) => i.severity === "opportunity").length

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-primary" />
          <div>
            <h2 className="text-lg font-bold text-gray-900">Insights & Recommendations</h2>
            <p className="text-sm text-gray-600">Actionable insights for your greenhouse</p>
          </div>
        </div>
        <button
          onClick={handleViewAll}
          className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          View All →
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
          <p className="text-2xl font-bold text-red-600">{criticalCount}</p>
          <p className="text-xs text-gray-600 mt-1">Critical</p>
        </div>
        <div className="text-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-2xl font-bold text-yellow-600">{warningCount}</p>
          <p className="text-xs text-gray-600 mt-1">Warnings</p>
        </div>
        <div className="text-center p-3 bg-primary/10 rounded-lg border border-primary/20">
          <p className="text-2xl font-bold text-primary">{opportunityCount}</p>
          <p className="text-xs text-gray-600 mt-1">Opportunities</p>
        </div>
      </div>

      {/* Top Insights Cards */}
      <div className="space-y-3">
        {insights.map((insight) => {
          const styles = getSeverityStyles(insight.severity)
          return (
            <div
              key={insight.id}
              className={`border-2 ${styles.border} ${styles.bg} rounded-lg p-4 hover:shadow-md transition-all cursor-pointer`}
              onClick={() => handleZoneClick(insight.zone)}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`${styles.icon} flex-shrink-0 mt-0.5`}>{getInsightIcon(insight.type)}</div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${styles.badge}`}>
                        {insight.severity === "critical"
                          ? "Critical"
                          : insight.severity === "warning"
                            ? "Warning"
                            : insight.severity === "opportunity"
                              ? "Opportunity"
                              : "Info"}
                      </span>
                      <span className="font-bold text-sm text-gray-900">{insight.zone}</span>
                    </div>
                    {insight.metric && (
                      <span className="text-sm font-bold text-gray-900 whitespace-nowrap">{insight.metric}</span>
                    )}
                    {insight.trend && (
                      <span className="text-sm font-bold text-primary whitespace-nowrap">{insight.trend}</span>
                    )}
                    {insight.timeRemaining && (
                      <span className="text-sm font-bold text-yellow-600 whitespace-nowrap">{insight.timeRemaining}</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-sm text-gray-900 mb-1">{insight.title}</h3>
                  <p className="text-xs text-gray-700 mb-2">{insight.description}</p>
                  <p className="text-xs font-medium text-gray-900 bg-white/60 rounded px-2 py-1">
                    {insight.recommendation}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}


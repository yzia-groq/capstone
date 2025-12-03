"use client"

import { useRouter } from "next/navigation"

interface KPICardsProps {
  zoneCount: number
  zones: string[]
}

export default function KPICards({ zoneCount }: KPICardsProps) {
  const router = useRouter()

  const kpis = [
    {
      label: "Active Pollination Windows",
      value: "127",
      unit: "flowers",
      subtext: "Currently in Anthesis stage",
      trend: "+23 from yesterday",
      trendPositive: true,
      sparkline: [85, 92, 98, 105, 110, 115, 118, 120, 124, 127],
      route: "/active-windows",
    },
    {
      label: "Window Success Rate",
      value: "89",
      unit: "%",
      subtext: "Flowers pollinated in window",
      trend: "+4% this week",
      trendPositive: true,
      sparkline: [82, 83, 85, 86, 87, 87, 88, 88, 89, 89],
      route: "/success-rate",
    },
    {
      label: "Missed Windows",
      value: "34",
      unit: "flowers",
      subtext: "Past optimal stage",
      trend: "-8 from last week",
      trendPositive: true,
      sparkline: [48, 46, 44, 42, 40, 38, 36, 36, 35, 34],
      route: "/missed-windows",
    },
    {
      label: "Total Flowers Tracked",
      value: "3,240",
      unit: "",
      subtext: "Active tomato flowers",
      trend: "+15% this week",
      trendPositive: true,
      sparkline: [2000, 2200, 2400, 2600, 2750, 2850, 2950, 3050, 3150, 3240],
      showBars: true,
      route: "/flowers",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, i) => (
        <div
          key={i}
          onClick={() => router.push(kpi.route)}
          className="bg-white rounded-lg shadow p-4 border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
        >
          <p className="text-gray-600 text-xs mb-3">{kpi.label}</p>
          <div className="flex items-baseline gap-1 mb-1">
            <p className="text-3xl font-bold text-gray-900">{kpi.value}</p>
            <span className="text-gray-600 text-sm">{kpi.unit}</span>
          </div>
          <p className="text-gray-500 text-xs mb-3">{kpi.subtext}</p>

          {/* Sparkline/Bar Chart */}
          <div className="h-12 mb-2 flex items-end gap-[2px]">
            {kpi.showBars ? (
              kpi.sparkline.map((value, idx) => (
                <div
                  key={idx}
                  className="flex-1 bg-primary rounded-t"
                  style={{ height: `${(value / Math.max(...kpi.sparkline)) * 100}%` }}
                />
              ))
            ) : (
              <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                <polyline
                  points={kpi.sparkline
                    .map(
                      (val, idx) =>
                        `${(idx / (kpi.sparkline.length - 1)) * 100},${40 - (val / Math.max(...kpi.sparkline)) * 40}`,
                    )
                    .join(" ")}
                  fill="none"
                  stroke={kpi.trendPositive ? "#458C34" : "#ef4444"}
                  strokeWidth="2"
                />
              </svg>
            )}
          </div>

          {/* Trend */}
          <p className={`text-xs font-semibold ${kpi.trendPositive ? "text-primary" : "text-red-600"}`}>
            {kpi.trend}
          </p>
        </div>
      ))}
    </div>
  )
}

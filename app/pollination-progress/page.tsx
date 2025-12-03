"use client"

import DetailPageLayout from "@/components/detail-page-layout"

export default function PollinationProgressPage() {
  console.log("[v0] PollinationProgressPage rendering")

  const zones = ["Zone 1", "Zone 2", "Zone 3", "Zone 4", "Zone 5"]

  return (
    <DetailPageLayout title="Overall Pollination Progress" dateRange="06 May 2024 — 12 May 2024 (Week 19)">
      <div className="space-y-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Average Progress</p>
            <p className="text-4xl font-bold text-gray-900">68%</p>
            <p className="text-sm text-green-600 mt-2">↑ +12% this week</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Best Performing Zone</p>
            <p className="text-4xl font-bold text-gray-900">Zone 4</p>
            <p className="text-sm text-gray-600 mt-2">92% pollination rate</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">Total Zones Tracked</p>
            <p className="text-4xl font-bold text-gray-900">{zones.length}</p>
            <p className="text-sm text-gray-600 mt-2">Across greenhouse</p>
          </div>
        </div>

        {/* Zone Progress Table */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Progress by Zone</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200">
                <tr className="text-left">
                  <th className="pb-3 text-sm font-semibold text-gray-700">Zone</th>
                  <th className="pb-3 text-sm font-semibold text-gray-700">Current Rate</th>
                  <th className="pb-3 text-sm font-semibold text-gray-700">Week Change</th>
                  <th className="pb-3 text-sm font-semibold text-gray-700">Flower Count</th>
                  <th className="pb-3 text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { zone: "Zone 1", rate: 85, change: "+15%", flowers: 620, status: "Excellent" },
                  { zone: "Zone 2", rate: 45, change: "-8%", flowers: 580, status: "Needs Attention" },
                  { zone: "Zone 3", rate: 72, change: "+10%", flowers: 650, status: "Good" },
                  { zone: "Zone 4", rate: 92, change: "+18%", flowers: 720, status: "Excellent" },
                  { zone: "Zone 5", rate: 38, change: "-12%", flowers: 520, status: "Critical" },
                ].map((item, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="py-3 text-sm font-medium text-gray-900">{item.zone}</td>
                    <td className="py-3 text-sm text-gray-900">{item.rate}%</td>
                    <td
                      className={`py-3 text-sm font-medium ${item.change.startsWith("+") ? "text-green-600" : "text-red-600"}`}
                    >
                      {item.change}
                    </td>
                    <td className="py-3 text-sm text-gray-900">{item.flowers}</td>
                    <td className="py-3">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          item.status === "Excellent"
                            ? "bg-green-100 text-green-800"
                            : item.status === "Good"
                              ? "bg-blue-100 text-blue-800"
                              : item.status === "Needs Attention"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DetailPageLayout>
  )
}

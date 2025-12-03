"use client"

interface CropsAttentionProps {
  zones: string[]
}

export default function CropsAttention({ zones }: CropsAttentionProps) {
  const crops = [
    {
      name: "Lansor B1",
      yieldStatus: "Not on track",
      trend: "-2% this month",
      trendPositive: false,
      progress: 20,
    },
    {
      name: "Barosor B8",
      yieldStatus: "On track",
      trend: "+25% this month",
      trendPositive: true,
      progress: 56,
    },
    {
      name: "Rebelski B19",
      yieldStatus: "On track",
      trend: "+11% this month",
      trendPositive: true,
      progress: 58,
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <h2 className="text-lg font-bold text-gray-900 mb-1">Crops that need attention</h2>
      <p className="text-sm text-gray-600 mb-6">Performance</p>

      <div className="space-y-6">
        {crops.map((crop, idx) => (
          <div key={idx}>
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-gray-900">{crop.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  {crop.trendPositive ? (
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                  <span className="text-sm text-gray-600">Yield: {crop.yieldStatus}</span>
                </div>
                <p className={`text-xs mt-1 ${crop.trendPositive ? "text-green-600" : "text-red-600"}`}>{crop.trend}</p>
              </div>
              <span className="text-lg font-bold text-gray-900">{crop.progress}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gray-900 h-2 rounded-full" style={{ width: `${crop.progress}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

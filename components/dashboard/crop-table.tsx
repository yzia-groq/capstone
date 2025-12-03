"use client"

interface CropTableProps {
  zones: string[]
}

export default function CropTable({ zones }: CropTableProps) {
  const crops = [
    {
      id: "10",
      performance: 85,
      plantLead: "Zone A",
      totalArea: "250m²",
      rtr: 92,
      brix: 7.2,
      yield: 86,
      stemDiameter: 12.5,
      avgTemp: 22.3,
      week: 7,
      steering: "Auto",
    },
    {
      id: "11",
      performance: 78,
      plantLead: "Zone B",
      totalArea: "300m²",
      rtr: 88,
      brix: 6.8,
      yield: 82,
      stemDiameter: 11.8,
      avgTemp: 21.8,
      week: 7,
      steering: "Manual",
    },
    {
      id: "12",
      performance: 92,
      plantLead: "Zone C",
      totalArea: "275m²",
      rtr: 95,
      brix: 7.5,
      yield: 90,
      stemDiameter: 13.2,
      avgTemp: 22.7,
      week: 7,
      steering: "Auto",
    },
    {
      id: "13",
      performance: 65,
      plantLead: "Zone D",
      totalArea: "220m²",
      rtr: 75,
      brix: 6.2,
      yield: 70,
      stemDiameter: 10.5,
      avgTemp: 21.2,
      week: 7,
      steering: "Manual",
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-900">Crop KPIs</h2>
        <p className="text-sm text-gray-600">Weekly Score</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Crop (ID)</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Performance</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Plant Lead</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Total Area</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">RTR</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">BRIX</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Yield</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Stem Diameter</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">24h Avg temp</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Week</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Steering</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {crops.map((crop) => (
              <tr key={crop.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{crop.id}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`font-semibold ${crop.performance >= 80 ? "text-green-600" : "text-orange-600"}`}>
                    {crop.performance}%
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{crop.plantLead}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{crop.totalArea}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{crop.rtr}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{crop.brix}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{crop.yield}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{crop.stemDiameter}mm</td>
                <td className="px-6 py-4 text-sm text-gray-700">{crop.avgTemp}°C</td>
                <td className="px-6 py-4 text-sm text-gray-700">{crop.week}</td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${crop.steering === "Auto" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}
                  >
                    {crop.steering}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

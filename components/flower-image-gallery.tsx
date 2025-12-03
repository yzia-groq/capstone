"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

interface FlowerImageGalleryProps {
  zoneName: string
}

export default function FlowerImageGallery({ zoneName }: FlowerImageGalleryProps) {
  const [selectedFlower, setSelectedFlower] = useState<number | null>(null)

  // Mock flower data with ML detections
  const flowers = [
    {
      id: 1,
      image: "/images/screenshot-202025-12-03-20at-205.png",
      timestamp: "2 hours ago",
      detections: [
        { stage: "Anthesis", confidence: 0.87, status: "ready" },
        { stage: "Post-Anthesis", confidence: 0.37, status: "missed" },
        { stage: "Anthesis", confidence: 0.36, status: "ready" },
        { stage: "Post-Anthesis", confidence: 0.31, status: "missed" },
      ],
    },
    {
      id: 2,
      image: "/images/screenshot-202025-12-03-20at-205.png",
      timestamp: "8 hours ago",
      detections: [
        { stage: "Anthesis", confidence: 0.92, status: "ready" },
        { stage: "Anthesis", confidence: 0.88, status: "ready" },
        { stage: "Post-Anthesis", confidence: 0.45, status: "missed" },
      ],
    },
    {
      id: 3,
      image: "/images/screenshot-202025-12-03-20at-205.png",
      timestamp: "14 hours ago",
      detections: [
        { stage: "Anthesis", confidence: 0.91, status: "ready" },
        { stage: "Anthesis", confidence: 0.84, status: "ready" },
        { stage: "Anthesis", confidence: 0.79, status: "ready" },
      ],
    },
    {
      id: 4,
      image: "/images/screenshot-202025-12-03-20at-205.png",
      timestamp: "20 hours ago",
      detections: [
        { stage: "Post-Anthesis", confidence: 0.42, status: "missed" },
        { stage: "Anthesis", confidence: 0.86, status: "ready" },
      ],
    },
  ]

  const handlePrevious = () => {
    if (selectedFlower !== null && selectedFlower > 0) {
      setSelectedFlower(selectedFlower - 1)
    }
  }

  const handleNext = () => {
    if (selectedFlower !== null && selectedFlower < flowers.length - 1) {
      setSelectedFlower(selectedFlower + 1)
    }
  }

  return (
    <div className="border border-gray-200 rounded-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-2">Flower Images with ML Detection</h2>
      <p className="text-sm text-gray-600 mb-6">Click any image to view individual flower detections and stages</p>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {flowers.map((flower, idx) => (
          <div
            key={flower.id}
            onClick={() => setSelectedFlower(idx)}
            className="relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 border-gray-200 hover:border-green-500 transition-all group"
          >
            <img
              src={flower.image || "/placeholder.svg"}
              alt={`Flower scan ${flower.id}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
              <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100">View Details</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
              <p className="text-white text-xs">{flower.timestamp}</p>
              <div className="flex gap-1 mt-1">
                <span className="text-xs text-green-400">
                  {flower.detections.filter((d) => d.status === "ready").length} Anthesis
                </span>
                <span className="text-xs text-red-400">
                  {flower.detections.filter((d) => d.status === "missed").length} Post
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for detailed view */}
      {selectedFlower !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {zoneName} - Scan {flowers[selectedFlower].id}
                </h3>
                <p className="text-sm text-gray-600">{flowers[selectedFlower].timestamp}</p>
              </div>
              <button
                onClick={() => setSelectedFlower(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="relative mb-6">
                <img
                  src={flowers[selectedFlower].image || "/placeholder.svg"}
                  alt={`Flower scan ${flowers[selectedFlower].id}`}
                  className="w-full rounded-lg"
                />
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900">ML Detections</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {flowers[selectedFlower].detections.map((detection, idx) => (
                    <div
                      key={idx}
                      className={`border-2 rounded-lg p-4 ${
                        detection.status === "ready" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900">{detection.stage}</span>
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded ${
                            detection.status === "ready" ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"
                          }`}
                        >
                          {detection.status === "ready" ? "Ready" : "Missed Window"}
                        </span>
                      </div>
                      <div className="text-sm text-gray-700">
                        <p>
                          Confidence: <span className="font-medium">{(detection.confidence * 100).toFixed(0)}%</span>
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          {detection.status === "ready"
                            ? "Optimal pollination window (2-3 weeks)"
                            : "Past optimal window"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={handlePrevious}
                  disabled={selectedFlower === 0}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <span className="text-sm text-gray-600">
                  {selectedFlower + 1} of {flowers.length}
                </span>
                <button
                  onClick={handleNext}
                  disabled={selectedFlower === flowers.length - 1}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

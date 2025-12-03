"use client"

import { useState, useEffect } from "react"
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react"

interface CameraSnapshot {
  id: number
  image: string
  timestamp: string
  modelVersion: string
  zoneInsights: {
    totalDetections: number
    anthesisCount: number
    postAnthesisCount: number
    preAnthesisCount: number
    avgConfidence: number
  }
  detections: Array<{
    stage: string
    confidence: number
    status: "ready" | "missed"
  }>
}

interface FlowerMapViewerProps {
  zoneName: string
}

export default function FlowerMapViewer({ zoneName }: FlowerMapViewerProps) {
  const [selectedSnapshot, setSelectedSnapshot] = useState<number | null>(null)

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedSnapshot !== null) {
        setSelectedSnapshot(null)
      }
    }

    if (selectedSnapshot !== null) {
      document.addEventListener("keydown", handleEscape)
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
    }
  }, [selectedSnapshot])

  // Generate camera snapshots with zone-level insights
  const snapshots: CameraSnapshot[] = Array.from({ length: 12 }, (_, idx) => {
    const hoursAgo = idx * 2
    const anthesisCount = Math.floor(Math.random() * 8) + 3
    const postAnthesisCount = Math.floor(Math.random() * 4) + 1
    const preAnthesisCount = Math.floor(Math.random() * 3)
    const totalDetections = anthesisCount + postAnthesisCount + preAnthesisCount
    const avgConfidence = 0.75 + Math.random() * 0.2

    const detections = [
      ...Array.from({ length: anthesisCount }, () => ({
        stage: "Anthesis",
        confidence: 0.8 + Math.random() * 0.15,
        status: "ready" as const,
      })),
      ...Array.from({ length: postAnthesisCount }, () => ({
        stage: "Post-Anthesis",
        confidence: 0.3 + Math.random() * 0.2,
        status: "missed" as const,
      })),
      ...Array.from({ length: preAnthesisCount }, () => ({
        stage: "Pre-Anthesis",
        confidence: 0.5 + Math.random() * 0.3,
        status: "ready" as const,
      })),
    ]

    return {
      id: idx + 1,
      image: "/images/screenshot-202025-12-03-20at-205.png",
      timestamp: hoursAgo === 0 ? "Just now" : `${hoursAgo} hours ago`,
      modelVersion: "v2.3.1",
      zoneInsights: {
        totalDetections,
        anthesisCount,
        postAnthesisCount,
        preAnthesisCount,
        avgConfidence,
      },
      detections,
    }
  })

  const handlePrevious = () => {
    if (selectedSnapshot !== null && selectedSnapshot > 0) {
      setSelectedSnapshot(selectedSnapshot - 1)
    }
  }

  const handleNext = () => {
    if (selectedSnapshot !== null && selectedSnapshot < snapshots.length - 1) {
      setSelectedSnapshot(selectedSnapshot + 1)
    }
  }

  return (
      <div className="border border-gray-200 rounded-lg p-6">
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-gray-600" />
                <h2 className="text-lg font-bold text-gray-900">Camera Snapshots</h2>
              </div>
              <button
                className="px-2 py-1 text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 rounded border border-gray-300 transition-colors"
                title="Model version information"
              >
                Model v2.3.1
              </button>
            </div>
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <span>{snapshots.length} snapshots</span>
            <span>•</span>
            <span>
              Avg {Math.round(
                snapshots.reduce((sum, s) => sum + s.zoneInsights.totalDetections, 0) / snapshots.length,
              )} detections
            </span>
          </div>
        </div>
      </div>

      {/* Camera Snapshot Grid - More Compact */}
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {snapshots.map((snapshot, idx) => (
          <button
            key={snapshot.id}
            onClick={() => setSelectedSnapshot(idx)}
            className="group relative aspect-square rounded-md overflow-hidden border border-gray-200 hover:border-primary hover:shadow-md transition-all cursor-pointer bg-gray-50"
          >
            <img
              src={snapshot.image || "/placeholder.svg"}
              alt={`Camera snapshot ${snapshot.id}`}
              className="w-full h-full object-cover"
            />
            {/* Simplified overlay - only on hover */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="text-center text-white">
                <p className="text-xs font-semibold mb-1">{snapshot.zoneInsights.totalDetections} detections</p>
                <p className="text-[10px] opacity-90">{snapshot.timestamp}</p>
              </div>
            </div>
            {/* Compact badge - always visible */}
            <div className="absolute top-1 right-1 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] font-bold text-gray-900 shadow-sm">
              {snapshot.zoneInsights.totalDetections}
            </div>
          </button>
        ))}
      </div>

      {/* Compact Modal - No Scrolling */}
      {selectedSnapshot !== null && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-5xl w-full shadow-2xl">
            {/* Header */}
            <div className="border-b border-gray-200 p-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{zoneName}</h3>
                <p className="text-sm text-gray-600">Snapshot {snapshots[selectedSnapshot].id}</p>
              </div>
              <button
                onClick={() => setSelectedSnapshot(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Compact Layout - Side by Side */}
            <div className="p-6 grid grid-cols-2 gap-6">
              {/* Left: Smaller Image */}
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden border-2 border-gray-200 bg-gray-50 aspect-square">
                  <img
                    src={snapshots[selectedSnapshot].image || "/placeholder.svg"}
                    alt={`Snapshot ${snapshots[selectedSnapshot].id}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>
                    <span className="font-medium">Captured:</span> {snapshots[selectedSnapshot].timestamp}
                  </p>
                  <p>
                    <span className="font-medium">Model:</span> {snapshots[selectedSnapshot].modelVersion}
                  </p>
                </div>
              </div>

              {/* Right: Zone Insights */}
              <div className="space-y-4">
                {/* Zone Summary */}
                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Zone Detection Summary</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Total Detections</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {snapshots[selectedSnapshot].zoneInsights.totalDetections}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Avg Confidence</p>
                      <p className="text-2xl font-bold text-primary">
                        {(snapshots[selectedSnapshot].zoneInsights.avgConfidence * 100).toFixed(0)}%
                      </p>
                      <p className="text-[10px] text-gray-500 mt-1 italic">
                        Model confidence accounts for lighting, clarity, and detection stability.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stage Breakdown */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Stage Breakdown</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                        <span className="text-sm text-gray-700">Anthesis (Ready)</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {snapshots[selectedSnapshot].zoneInsights.anthesisCount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <span className="text-sm text-gray-700">Post-Anthesis (Missed)</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {snapshots[selectedSnapshot].zoneInsights.postAnthesisCount}
                      </span>
                    </div>
                    {snapshots[selectedSnapshot].zoneInsights.preAnthesisCount > 0 && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-blue-500" />
                          <span className="text-sm text-gray-700">Pre-Anthesis</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          {snapshots[selectedSnapshot].zoneInsights.preAnthesisCount}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Highest Confidence Flowers */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Highest Confidence Flowers</h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {snapshots[selectedSnapshot].detections
                      .slice(0, 5)
                      .map((detection, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2 bg-gray-50 rounded text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-900">{detection.stage}</span>
                            <span className="text-gray-600">
                              {(detection.confidence * 100).toFixed(0)}%
                            </span>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded font-medium ${
                              detection.status === "ready"
                                ? "bg-primary/10 text-primary"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {detection.status === "ready" ? "Ready" : "Missed"}
                          </span>
                        </div>
        ))}
      </div>
      
      {/* Camera Coverage Metric */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-600 mb-1">Camera Coverage</p>
            <p className="text-sm font-semibold text-gray-900">Good (consistent scan density)</p>
            <p className="text-xs text-gray-500 mt-1">
              {snapshots.length} scans this week · {Math.round((snapshots.reduce((sum, s) => sum + s.zoneInsights.totalDetections, 0) / snapshots.length))} avg detections
            </p>
          </div>
        </div>
      </div>
    </div>

                {/* Navigation */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                  <button
                    onClick={handlePrevious}
                    disabled={selectedSnapshot === 0}
                    className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors text-sm"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </button>
                  <span className="text-xs text-gray-600">
                    {selectedSnapshot + 1} of {snapshots.length}
                  </span>
                  <button
                    onClick={handleNext}
                    disabled={selectedSnapshot === snapshots.length - 1}
                    className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors text-sm"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

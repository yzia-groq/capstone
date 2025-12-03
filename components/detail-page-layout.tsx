"use client"

import React from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, HelpCircle, Leaf, ChevronRight } from "lucide-react"

interface DetailPageLayoutProps {
  title: string
  dateRange?: string
  children: React.ReactNode
  breadcrumbs?: Array<{ label: string; href?: string }>
}

export default function DetailPageLayout({ title, dateRange, children, breadcrumbs }: DetailPageLayoutProps) {
  const router = useRouter()

  const handleBack = () => {
    router.push("/")
  }

  const defaultBreadcrumbs = breadcrumbs || [
    { label: "Dashboard", href: "/" },
    { label: title },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background px-6 py-4 border-b border-gray-300">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <div className="flex items-center gap-4">
            <button onClick={handleBack} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-primary" />
              <span className="font-bold text-lg">BumbleBot</span>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2">
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm">Need help?</span>
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-[1600px] mx-auto p-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          {/* Breadcrumbs */}
          <nav className="mb-6 flex items-center gap-2 text-sm">
            {defaultBreadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <ChevronRight className="w-4 h-4 text-gray-400" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="text-gray-600 hover:text-gray-900 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gray-900 font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {dateRange && (
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-1">You're viewing data for:</p>
              <p className="text-base font-medium text-gray-900">{dateRange}</p>
            </div>
          )}

          <h1 className="text-3xl font-bold text-gray-900 mb-8">{title}</h1>

          {children}
        </div>
      </main>
    </div>
  )
}

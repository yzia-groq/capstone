"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { BarChart3, PanelLeftClose, ChevronLeft, ChevronRight as ChevronRightIcon, Lightbulb } from "lucide-react"

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  // Initialize state from localStorage immediately (with fallback for SSR)
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window !== "undefined") {
      const savedState = localStorage.getItem("sidebarCollapsed")
      if (savedState !== null) {
        return JSON.parse(savedState)
      }
    }
    return false
  })
  const pathname = usePathname()

  // Load collapsed state from localStorage on mount (backup)
  useEffect(() => {
    const savedState = localStorage.getItem("sidebarCollapsed")
    if (savedState !== null) {
      const parsed = JSON.parse(savedState)
      if (parsed !== collapsed) {
        setCollapsed(parsed)
      }
    }
  }, []) // Only run on mount, not on pathname change

  // Save collapsed state to localStorage when it changes
  useEffect(() => {
    localStorage.setItem("sidebarCollapsed", JSON.stringify(collapsed))
  }, [collapsed])

  const toggleCollapse = () => {
    setCollapsed(!collapsed)
  }

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/"
    }
    return pathname?.startsWith(path)
  }

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden" onClick={onToggle} />}

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } fixed lg:static inset-y-0 left-0 z-30 ${collapsed ? "w-16" : "w-64"} bg-[#113B07] text-white transition-all duration-300 ease-in-out flex flex-col`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-white/20 flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="bg-white text-[#113B07] px-2 py-1 font-bold text-sm rounded">BUMBLE</div>
              <span className="font-semibold">Bot</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleCollapse} 
              className="p-1 hover:bg-white/20 rounded lg:block hidden"
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? <ChevronRightIcon className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <button onClick={onToggle} className="p-1 hover:bg-white/20 rounded lg:hidden">
              <PanelLeftClose className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <div className="space-y-1">
            <Link
              href="/"
              className={`flex items-center ${collapsed ? "justify-center" : "gap-2"} w-full p-2 rounded transition-colors ${
                isActive("/") && pathname !== "/insights"
                  ? "bg-white/20 text-white font-semibold"
                  : "hover:bg-white/20 text-white/80 hover:text-white"
              }`}
              title={collapsed ? "Dashboard" : ""}
            >
              <BarChart3 className="w-4 h-4" />
              {!collapsed && <span>Dashboard</span>}
            </Link>
            <Link
              href="/insights"
              className={`flex items-center ${collapsed ? "justify-center" : "gap-2"} w-full p-2 rounded transition-colors ${
                isActive("/insights")
                  ? "bg-white/20 text-white font-semibold"
                  : "hover:bg-white/20 text-white/80 hover:text-white"
              }`}
              title={collapsed ? "Insights" : ""}
            >
              <Lightbulb className="w-4 h-4" />
              {!collapsed && <span>Insights</span>}
            </Link>
          </div>
        </nav>
      </aside>
    </>
  )
}

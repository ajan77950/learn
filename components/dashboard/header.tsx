"use client"

import { Search, Bell, Moon, Sun } from "lucide-react"
import { useState } from "react"

export function DashboardHeader() {
  const [isDark, setIsDark] = useState(true)

  return (
    <header className="sticky top-0 z-30 bg-[#070B14]/80 backdrop-blur-xl border-b border-white/5">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B6C2D9]" />
            <input
              type="text"
              placeholder="Search courses, lessons, or ask Nova AI..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#B6C2D9]/50 focus:outline-none focus:border-[#4F8CFF]/50 transition-colors"
            />
            <kbd className="absolute right-4 top-1/2 -translate-y-1/2 px-2 py-1 rounded-lg bg-white/5 text-[#B6C2D9] text-xs">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 ml-6">
          {/* Theme Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#B6C2D9] hover:text-white hover:bg-white/10 transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Notifications */}
          <button className="relative w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#B6C2D9] hover:text-white hover:bg-white/10 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EF4444]" />
          </button>

          {/* Streak */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#F59E0B]/10 to-[#EF4444]/10 border border-[#F59E0B]/20">
            <span className="text-xl">🔥</span>
            <div>
              <div className="text-sm font-semibold text-white">23 Day Streak</div>
              <div className="text-xs text-[#B6C2D9]">Keep it going!</div>
            </div>
          </div>

          {/* XP */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F8CFF]/10 to-[#8B5CF6]/10 border border-[#4F8CFF]/20">
            <span className="text-xl">⚡</span>
            <div>
              <div className="text-sm font-semibold text-white">12,450 XP</div>
              <div className="text-xs text-[#B6C2D9]">Level 24</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

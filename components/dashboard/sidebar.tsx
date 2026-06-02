"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, BookOpen, Bot, Award, ClipboardList, 
  Calendar, MessageSquare, StickyNote, Users, BarChart3,
  Trophy, Settings, LogOut, ChevronLeft, ChevronRight, Sparkles
} from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const sidebarLinks = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: BookOpen, label: "My Courses", href: "/dashboard/courses" },
  { icon: Bot, label: "AI Assistant", href: "/dashboard/ai", badge: "NEW" },
  { icon: Award, label: "Certificates", href: "/dashboard/certificates" },
  { icon: ClipboardList, label: "Assignments", href: "/dashboard/assignments" },
  { icon: Calendar, label: "Calendar", href: "/dashboard/calendar" },
  { icon: MessageSquare, label: "Messages", href: "/dashboard/messages", badge: "3" },
  { icon: StickyNote, label: "Notes", href: "/dashboard/notes" },
  { icon: Users, label: "Community", href: "/dashboard/community" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Trophy, label: "Leaderboards", href: "/dashboard/leaderboards" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3 }}
      className="fixed left-0 top-0 bottom-0 z-40 bg-[#0F172A] border-r border-white/5 flex flex-col"
    >
      {/* Logo */}
      <div className="p-4 flex items-center justify-between border-b border-white/5">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="text-lg font-bold text-white whitespace-nowrap overflow-hidden"
              >
                NOVALEARN
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#B6C2D9] hover:text-white hover:bg-white/10 transition-colors"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {sidebarLinks.map(link => {
          const isActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                isActive 
                  ? 'bg-gradient-to-r from-[#4F8CFF]/20 to-[#8B5CF6]/20 text-white' 
                  : 'text-[#B6C2D9] hover:text-white hover:bg-white/5'
              }`}
            >
              <link.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-[#4F8CFF]' : ''}`} />
              <AnimatePresence>
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 text-sm font-medium whitespace-nowrap"
                  >
                    {link.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {link.badge && !isCollapsed && (
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  link.badge === 'NEW' 
                    ? 'bg-[#4F8CFF]/20 text-[#4F8CFF]' 
                    : 'bg-[#EF4444]/20 text-[#EF4444]'
                }`}>
                  {link.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* AI Quick Access */}
      {!isCollapsed && (
        <div className="p-3">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#4F8CFF]/10 to-[#8B5CF6]/10 border border-[#4F8CFF]/20">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-[#4F8CFF]" />
              <span className="font-medium text-white text-sm">Nova AI</span>
            </div>
            <p className="text-xs text-[#B6C2D9] mb-3">Ask anything about your courses</p>
            <button className="w-full py-2 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white text-sm font-medium hover:opacity-90 transition-opacity">
              Start Chat
            </button>
          </div>
        </div>
      )}

      {/* User */}
      <div className="p-3 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center text-white font-bold flex-shrink-0">
            JD
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 overflow-hidden"
              >
                <div className="text-sm font-medium text-white truncate">John Doe</div>
                <div className="text-xs text-[#B6C2D9] truncate">Pro Member</div>
              </motion.div>
            )}
          </AnimatePresence>
          {!isCollapsed && (
            <button className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-[#B6C2D9] hover:text-white transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  )
}

"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X, Search, Bell, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { 
    label: "Courses", 
    href: "#courses",
    submenu: ["All Courses", "AI & ML", "Web Development", "Data Science", "Design"]
  },
  { 
    label: "Categories", 
    href: "#categories",
    submenu: ["Technology", "Business", "Creative", "Personal Development"]
  },
  { label: "Instructors", href: "#instructors" },
  { label: "Pricing", href: "#pricing" },
  { label: "AI Features", href: "#ai-features" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-3' : 'py-4'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className={`flex items-center justify-between rounded-2xl px-6 py-3 transition-all duration-300 ${
            isScrolled ? 'glass-strong' : 'bg-transparent'
          }`}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="text-xl font-bold text-white hidden sm:block">NOVALEARN</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <div key={link.label} className="relative group">
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 px-4 py-2 text-[#B6C2D9] hover:text-white transition-colors text-sm font-medium"
                  >
                    {link.label}
                    {link.submenu && <ChevronDown className="w-4 h-4" />}
                  </Link>
                  {link.submenu && (
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="glass-strong rounded-xl p-2 min-w-[180px]">
                        {link.submenu.map(item => (
                          <Link
                            key={item}
                            href="#"
                            className="block px-4 py-2 text-sm text-[#B6C2D9] hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <button className="hidden md:flex w-10 h-10 rounded-xl glass items-center justify-center text-[#B6C2D9] hover:text-white hover:bg-white/10 transition-colors">
                <Search className="w-5 h-5" />
              </button>

              {/* Sign In */}
              <Link
                href="/dashboard"
                className="hidden sm:block px-4 py-2 text-[#B6C2D9] hover:text-white transition-colors text-sm font-medium"
              >
                Sign In
              </Link>

              {/* CTA */}
              <Button 
                asChild
                className="bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] hover:opacity-90 text-white text-sm rounded-xl"
              >
                <Link href="/dashboard">Start Free</Link>
              </Button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-10 h-10 rounded-xl glass flex items-center justify-center text-[#B6C2D9] hover:text-white transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ 
          opacity: isMobileMenuOpen ? 1 : 0,
          y: isMobileMenuOpen ? 0 : -20,
          pointerEvents: isMobileMenuOpen ? 'auto' : 'none'
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-20 left-4 right-4 z-40 lg:hidden"
      >
        <div className="glass-strong rounded-2xl p-4">
          <div className="space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-[#B6C2D9] hover:text-white hover:bg-white/5 rounded-xl transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-2">
            <Link href="/dashboard" className="block px-4 py-3 text-center text-[#B6C2D9] hover:text-white transition-colors">
              Sign In
            </Link>
            <Button asChild className="w-full bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white rounded-xl">
              <Link href="/dashboard">Start Free Trial</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </>
  )
}

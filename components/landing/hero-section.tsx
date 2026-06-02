"use client"

import { motion } from "framer-motion"
import { Play, Sparkles, Users, BookOpen, Award, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import Link from "next/link"

function AnimatedCounter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    let startTime: number
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [end, duration])
  
  return <span>{count.toLocaleString()}{suffix}</span>
}

function FloatingParticle({ delay, x, y }: { delay: number; x: number; y: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-[#4F8CFF]/30"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
        y: [y, y - 100],
      }}
      transition={{ 
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeOut"
      }}
      style={{ left: `${x}%`, top: `${y}%` }}
    />
  )
}

export function HeroSection() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 4
  }))

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Aurora Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="aurora-bg absolute -top-1/2 -left-1/2 w-full h-full rounded-full bg-gradient-to-r from-[#4F8CFF]/20 via-[#8B5CF6]/20 to-[#00D4FF]/20 blur-3xl" />
        <div className="aurora-bg absolute -bottom-1/2 -right-1/2 w-full h-full rounded-full bg-gradient-to-r from-[#00D4FF]/20 via-[#4F8CFF]/20 to-[#8B5CF6]/20 blur-3xl" style={{ animationDelay: '-10s' }} />
      </div>

      {/* Floating Particles */}
      {particles.map(p => (
        <FloatingParticle key={p.id} x={p.x} y={p.y} delay={p.delay} />
      ))}

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#4F8CFF]" />
            <span className="text-sm text-[#B6C2D9]">AI-Powered Learning Platform</span>
            <ChevronRight className="w-4 h-4 text-[#B6C2D9]" />
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-4 sm:mb-6"
          >
            <span className="text-white">Master The Skills</span>
            <br />
            <span className="gradient-text">Of Tomorrow</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#B6C2D9] max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2"
          >
            AI-powered education for creators, developers, entrepreneurs, and future innovators.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 md:mb-16"
          >
            <Button 
              asChild
              size="lg" 
              className="w-full sm:w-auto bg-[#4F8CFF] hover:bg-[#4F8CFF]/90 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-xl glow-blue transition-all hover:scale-105"
            >
              <Link href="/dashboard">
                Start Learning Free
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="w-full sm:w-auto border-white/10 bg-white/5 hover:bg-white/10 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-xl backdrop-blur-sm transition-all hover:scale-105"
            >
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
          >
            {[
              { icon: Users, value: 250000, suffix: "+", label: "Active Learners" },
              { icon: BookOpen, value: 1500, suffix: "+", label: "Expert Courses" },
              { icon: Award, value: 50000, suffix: "+", label: "Certifications" },
              { icon: Sparkles, value: 98, suffix: "%", label: "Success Rate" },
            ].map((stat, i) => (
              <div key={i} className="glass rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 hover:bg-white/[0.08] transition-colors">
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#4F8CFF] mx-auto mb-2 sm:mb-3" />
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-0.5 sm:mb-1 truncate">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs sm:text-sm text-[#B6C2D9] truncate">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
          <div className="glass-strong rounded-3xl p-2 mx-auto max-w-5xl">
            <div className="bg-[#0F172A] rounded-2xl overflow-hidden">
              {/* Mock Dashboard Header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
                <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                <div className="w-3 h-3 rounded-full bg-[#22C55E]" />
                <span className="ml-4 text-xs text-[#B6C2D9]">novalearn.ai/dashboard</span>
              </div>
              {/* Mock Dashboard Content */}
              <div className="p-6 grid grid-cols-3 gap-4">
                <div className="col-span-2 space-y-4">
                  <div className="h-8 w-48 bg-white/5 rounded-lg" />
                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="glass rounded-xl p-4">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] mb-3" />
                        <div className="h-4 w-20 bg-white/10 rounded mb-2" />
                        <div className="h-3 w-16 bg-white/5 rounded" />
                      </div>
                    ))}
                  </div>
                  <div className="h-32 bg-white/5 rounded-xl" />
                </div>
                <div className="space-y-4">
                  <div className="glass rounded-xl p-4">
                    <div className="h-4 w-24 bg-white/10 rounded mb-4" />
                    <div className="space-y-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#4F8CFF]" />
                          <div className="flex-1">
                            <div className="h-3 w-full bg-white/10 rounded" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="glass rounded-xl p-4">
                    <div className="w-full h-24 rounded-lg bg-gradient-to-br from-[#8B5CF6]/20 to-[#4F8CFF]/20" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

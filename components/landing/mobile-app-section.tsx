"use client"

import { motion } from "framer-motion"
import { Smartphone, Download, Wifi, Bell, Moon, Zap } from "lucide-react"

const features = [
  { icon: Download, label: "Offline Mode" },
  { icon: Wifi, label: "Progress Sync" },
  { icon: Bell, label: "Smart Notifications" },
  { icon: Moon, label: "Dark Mode" },
  { icon: Zap, label: "AI on the Go" },
]

export function MobileAppSection() {
  return (
    <section id="mobile-app" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#4F8CFF]/5 via-transparent to-[#8B5CF6]/5 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#00D4FF] mb-4">
              <Smartphone className="w-4 h-4" />
              Mobile Apps
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Learn Anywhere, Anytime
            </h2>
            <p className="text-xl text-[#B6C2D9] mb-8">
              Download our app and continue your learning journey on the go. Full course access, offline mode, and AI features in your pocket.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="glass rounded-xl p-4 flex items-center gap-3"
                >
                  <feature.icon className="w-5 h-5 text-[#4F8CFF]" />
                  <span className="text-sm text-white">{feature.label}</span>
                </motion.div>
              ))}
            </div>

            {/* App Store Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white text-black hover:bg-white/90 transition-colors">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-lg font-semibold">App Store</div>
                </div>
              </button>
              <button className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white text-black hover:bg-white/90 transition-colors">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5h11c.83 0 1.5.67 1.5 1.5v17c0 .83-.67 1.5-1.5 1.5h-11c-.83 0-1.5-.67-1.5-1.5zm3.5-14c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1zm7.5 0l-4 6 4 6h-2l-3-4.5-3 4.5h-2l4-6-4-6h2l3 4.5 3-4.5h2z"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="text-lg font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </motion.div>

          {/* Right: Phone Mockups */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#4F8CFF]/20 to-[#8B5CF6]/20 blur-3xl rounded-full" />
            
            {/* Phone 1 */}
            <div className="relative z-10 w-64 transform -rotate-6">
              <div className="glass-strong rounded-[3rem] p-2">
                <div className="bg-[#0F172A] rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                  {/* Phone Header */}
                  <div className="h-8 flex items-center justify-center">
                    <div className="w-20 h-5 bg-black rounded-full" />
                  </div>
                  {/* App Content */}
                  <div className="p-4 space-y-4">
                    <div className="glass rounded-xl p-4">
                      <div className="w-full h-24 rounded-lg bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] mb-3" />
                      <div className="h-3 w-3/4 bg-white/10 rounded" />
                      <div className="h-2 w-1/2 bg-white/5 rounded mt-2" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="glass rounded-lg p-3">
                        <div className="w-8 h-8 rounded-lg bg-[#22C55E]/20 mb-2" />
                        <div className="h-2 w-full bg-white/10 rounded" />
                      </div>
                      <div className="glass rounded-lg p-3">
                        <div className="w-8 h-8 rounded-lg bg-[#F59E0B]/20 mb-2" />
                        <div className="h-2 w-full bg-white/10 rounded" />
                      </div>
                    </div>
                    <div className="glass rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#4F8CFF]" />
                        <div className="flex-1">
                          <div className="h-2 w-full bg-white/10 rounded" />
                          <div className="h-2 w-2/3 bg-white/5 rounded mt-1" />
                        </div>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full">
                        <div className="h-full w-2/3 bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone 2 */}
            <div className="absolute right-0 top-8 z-20 w-64 transform rotate-6">
              <div className="glass-strong rounded-[3rem] p-2">
                <div className="bg-[#0F172A] rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                  {/* Phone Header */}
                  <div className="h-8 flex items-center justify-center">
                    <div className="w-20 h-5 bg-black rounded-full" />
                  </div>
                  {/* App Content - AI Chat */}
                  <div className="p-4 space-y-3">
                    <div className="text-center text-sm text-white font-medium mb-4">Nova AI</div>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex-shrink-0" />
                      <div className="glass rounded-xl rounded-tl-none p-3 flex-1">
                        <div className="h-2 w-full bg-white/10 rounded" />
                        <div className="h-2 w-3/4 bg-white/10 rounded mt-1" />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <div className="bg-[#4F8CFF]/20 rounded-xl rounded-tr-none p-3 max-w-[80%]">
                        <div className="h-2 w-full bg-white/20 rounded" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex-shrink-0" />
                      <div className="glass rounded-xl rounded-tl-none p-3 flex-1">
                        <div className="h-2 w-full bg-white/10 rounded" />
                        <div className="h-2 w-full bg-white/10 rounded mt-1" />
                        <div className="h-2 w-1/2 bg-white/10 rounded mt-1" />
                      </div>
                    </div>
                    <div className="mt-4 glass rounded-xl p-3 flex items-center gap-2">
                      <div className="flex-1 h-8 bg-white/5 rounded-lg" />
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

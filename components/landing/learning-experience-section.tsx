"use client"

import { motion } from "framer-motion"
import { 
  Code, Trophy, Flame, Target, Users, MessageSquare,
  Video, Monitor, Brain, FileText, Zap, Award
} from "lucide-react"

const features = [
  {
    icon: Code,
    title: "Interactive Coding Playground",
    description: "Write, run, and debug code directly in your browser with 40+ programming languages",
    color: "text-[#4F8CFF]",
    gradient: "from-[#4F8CFF]/20 to-transparent",
  },
  {
    icon: Trophy,
    title: "Gamified Learning",
    description: "Earn XP, unlock achievements, and compete on global leaderboards",
    color: "text-[#F59E0B]",
    gradient: "from-[#F59E0B]/20 to-transparent",
  },
  {
    icon: Flame,
    title: "Daily Streaks",
    description: "Build consistent learning habits with streak tracking and rewards",
    color: "text-[#EF4444]",
    gradient: "from-[#EF4444]/20 to-transparent",
  },
  {
    icon: Target,
    title: "Skill Challenges",
    description: "Test your knowledge with real-world projects and coding challenges",
    color: "text-[#22C55E]",
    gradient: "from-[#22C55E]/20 to-transparent",
  },
  {
    icon: Users,
    title: "Team Learning",
    description: "Collaborate with peers in study groups and team projects",
    color: "text-[#8B5CF6]",
    gradient: "from-[#8B5CF6]/20 to-transparent",
  },
  {
    icon: Video,
    title: "Live Classrooms",
    description: "Join live sessions with instructors and interact in real-time",
    color: "text-[#00D4FF]",
    gradient: "from-[#00D4FF]/20 to-transparent",
  },
]

const gamificationStats = [
  { icon: Trophy, label: "Achievements", value: "500+", color: "text-[#F59E0B]" },
  { icon: Flame, label: "Max Streak", value: "365", color: "text-[#EF4444]" },
  { icon: Zap, label: "XP Levels", value: "100", color: "text-[#4F8CFF]" },
  { icon: Award, label: "Certificates", value: "50+", color: "text-[#22C55E]" },
]

export function LearningExperienceSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/50 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#22C55E] mb-4">
            <Zap className="w-4 h-4" />
            Learning Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Learn By Doing, Not Just Watching
          </h2>
          <p className="text-xl text-[#B6C2D9] max-w-3xl mx-auto">
            Interactive, gamified learning that keeps you engaged and motivated
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left: Features List */}
          <div className="space-y-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ x: 10 }}
                className="group"
              >
                <div className={`glass rounded-2xl p-5 flex items-start gap-4 hover:bg-white/[0.08] transition-all duration-300 bg-gradient-to-r ${feature.gradient}`}>
                  <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1 group-hover:text-[#4F8CFF] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#B6C2D9]">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Interactive Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-strong rounded-3xl p-6 relative overflow-hidden">
              {/* Code Editor Preview */}
              <div className="bg-[#0F172A] rounded-2xl overflow-hidden mb-6">
                {/* Editor Header */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                  <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
                  <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                  <div className="w-3 h-3 rounded-full bg-[#22C55E]" />
                  <span className="ml-4 text-xs text-[#B6C2D9]">main.py</span>
                  <div className="ml-auto flex items-center gap-2">
                    <span className="px-2 py-1 rounded-md bg-[#22C55E]/20 text-[#22C55E] text-xs font-medium">
                      Python 3.11
                    </span>
                  </div>
                </div>
                
                {/* Code Content */}
                <div className="p-4 font-mono text-sm">
                  <div className="flex gap-4">
                    <div className="text-[#B6C2D9]/50 select-none">
                      {[1, 2, 3, 4, 5, 6, 7].map(n => (
                        <div key={n}>{n}</div>
                      ))}
                    </div>
                    <div className="flex-1">
                      <div><span className="text-[#8B5CF6]">def</span> <span className="text-[#4F8CFF]">hello_world</span><span className="text-white">():</span></div>
                      <div className="pl-4"><span className="text-[#F59E0B]">{`"""A simple greeting function"""`}</span></div>
                      <div className="pl-4"><span className="text-[#8B5CF6]">return</span> <span className="text-[#22C55E]">{`"Hello, NOVALEARN!"`}</span></div>
                      <div></div>
                      <div><span className="text-[#8B5CF6]">if</span> <span className="text-white">__name__</span> <span className="text-[#8B5CF6]">==</span> <span className="text-[#22C55E]">{`"__main__"`}</span><span className="text-white">:</span></div>
                      <div className="pl-4"><span className="text-[#4F8CFF]">print</span><span className="text-white">(</span><span className="text-[#4F8CFF]">hello_world</span><span className="text-white">())</span></div>
                      <div className="pl-4 animate-pulse">|</div>
                    </div>
                  </div>
                </div>

                {/* Output */}
                <div className="border-t border-white/5 p-4">
                  <div className="text-xs text-[#B6C2D9] mb-2">Output:</div>
                  <div className="text-[#22C55E] font-mono text-sm">Hello, NOVALEARN!</div>
                </div>
              </div>

              {/* Gamification Stats */}
              <div className="grid grid-cols-4 gap-3">
                {gamificationStats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
                    className="glass rounded-xl p-3 text-center"
                  >
                    <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-1`} />
                    <div className="text-lg font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-[#B6C2D9]">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom: Achievement Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-strong rounded-3xl p-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#EF4444] flex items-center justify-center">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Achievement Unlocked!</h3>
                <p className="text-[#B6C2D9]">Complete your first coding challenge to unlock exclusive badges</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#070B14] bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6]" />
                ))}
              </div>
              <span className="text-sm text-[#B6C2D9]">+12,453 earned this week</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"
import { 
  Bot, BrainCircuit, Sparkles, FileCode, FileText, 
  Briefcase, MessageSquare, Route, StickyNote, Lightbulb,
  Zap, GraduationCap, BookOpen, ClipboardCheck
} from "lucide-react"
import Link from "next/link"

const aiFeatures = [
  {
    icon: Bot,
    name: "AI Tutor",
    description: "24/7 personalized tutoring that adapts to your learning style",
    gradient: "from-[#4F8CFF] to-[#8B5CF6]",
  },
  {
    icon: BrainCircuit,
    name: "AI Study Assistant",
    description: "Smart study sessions with spaced repetition algorithms",
    gradient: "from-[#00D4FF] to-[#4F8CFF]",
  },
  {
    icon: ClipboardCheck,
    name: "AI Quiz Generator",
    description: "Auto-generated quizzes based on your progress",
    gradient: "from-[#8B5CF6] to-[#EC4899]",
  },
  {
    icon: FileCode,
    name: "AI Coding Mentor",
    description: "Real-time code reviews and debugging assistance",
    gradient: "from-[#22C55E] to-[#00D4FF]",
  },
  {
    icon: FileText,
    name: "AI Resume Builder",
    description: "Create ATS-optimized resumes with AI",
    gradient: "from-[#F59E0B] to-[#EF4444]",
  },
  {
    icon: Briefcase,
    name: "AI Career Coach",
    description: "Personalized career advice and job matching",
    gradient: "from-[#EF4444] to-[#8B5CF6]",
  },
  {
    icon: MessageSquare,
    name: "AI Interview Prep",
    description: "Practice interviews with AI-powered feedback",
    gradient: "from-[#4F8CFF] to-[#00D4FF]",
  },
  {
    icon: Route,
    name: "AI Roadmap Generator",
    description: "Custom learning paths for any career goal",
    gradient: "from-[#8B5CF6] to-[#4F8CFF]",
  },
  {
    icon: StickyNote,
    name: "AI Notes Summarizer",
    description: "Instant summaries of lectures and materials",
    gradient: "from-[#00D4FF] to-[#22C55E]",
  },
  {
    icon: Lightbulb,
    name: "AI Flashcards",
    description: "Smart flashcards that optimize retention",
    gradient: "from-[#F59E0B] to-[#4F8CFF]",
  },
  {
    icon: Zap,
    name: "AI Productivity Coach",
    description: "Optimize your study habits and focus time",
    gradient: "from-[#EF4444] to-[#F59E0B]",
  },
  {
    icon: GraduationCap,
    name: "AI Recommendations",
    description: "Personalized course suggestions based on goals",
    gradient: "from-[#8B5CF6] to-[#00D4FF]",
  },
  {
    icon: BookOpen,
    name: "AI Curriculum Builder",
    description: "Custom learning curricula for any skill",
    gradient: "from-[#4F8CFF] to-[#8B5CF6]",
  },
  {
    icon: Sparkles,
    name: "AI Homework Helper",
    description: "Get instant help with assignments and projects",
    gradient: "from-[#22C55E] to-[#4F8CFF]",
  },
]

function AIFeatureCard({ feature, index }: { feature: typeof aiFeatures[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="group cursor-pointer"
    >
      <div className="glass rounded-2xl p-6 h-full relative overflow-hidden hover:bg-white/[0.08] transition-all duration-300">
        {/* Holographic Glow Effect */}
        <div className={`absolute -inset-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
        
        {/* Animated Border */}
        <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} style={{ padding: '1px' }}>
          <div className="w-full h-full bg-[#070B14] rounded-2xl" />
        </div>
        
        <div className="relative z-10">
          {/* Icon */}
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
            <feature.icon className="w-7 h-7 text-white" />
          </div>
          
          {/* Name */}
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#4F8CFF] transition-colors">
            {feature.name}
          </h3>
          
          {/* Description */}
          <p className="text-sm text-[#B6C2D9] leading-relaxed">
            {feature.description}
          </p>

          {/* Learn More Link */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileHover={{ opacity: 1, x: 0 }}
            className="mt-4 flex items-center gap-2 text-sm text-[#4F8CFF] opacity-0 group-hover:opacity-100 transition-opacity"
          >
            Learn more
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export function AIFeaturesSection() {
  return (
    <section id="ai-features" className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#4F8CFF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#8B5CF6]/10 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#00D4FF] mb-4">
            <Sparkles className="w-4 h-4" />
            AI-Powered Features
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Personal AI Learning
            <span className="gradient-text"> Ecosystem</span>
          </h2>
          <p className="text-xl text-[#B6C2D9] max-w-3xl mx-auto">
            Experience the future of education with 14+ AI-powered tools designed to supercharge your learning journey
          </p>
        </motion.div>

        {/* AI Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {aiFeatures.map((feature, i) => (
            <AIFeatureCard key={feature.name} feature={feature} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="glass-strong rounded-3xl p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Meet Nova, Your AI Tutor</h3>
            </div>
            <p className="text-[#B6C2D9] mb-6">
              Available 24/7 to answer questions, explain concepts, and guide your learning journey
            </p>
            <Link 
              href="/dashboard"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white font-medium hover:opacity-90 transition-opacity"
            >
              Try Nova for Free
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

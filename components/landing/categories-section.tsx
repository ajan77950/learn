"use client"

import { motion } from "framer-motion"
import { 
  Brain, Code, Shield, Database, Palette, Megaphone, 
  Smartphone, Gamepad2, Briefcase, DollarSign, Zap, Video,
  Cpu, Cloud, Link as LinkIcon
} from "lucide-react"
import Link from "next/link"

const categories = [
  { icon: Brain, name: "Artificial Intelligence", courses: 245, color: "from-[#4F8CFF] to-[#8B5CF6]" },
  { icon: Code, name: "Web Development", courses: 380, color: "from-[#00D4FF] to-[#4F8CFF]" },
  { icon: Shield, name: "Cybersecurity", courses: 156, color: "from-[#EF4444] to-[#F59E0B]" },
  { icon: Database, name: "Data Science", courses: 289, color: "from-[#8B5CF6] to-[#EC4899]" },
  { icon: Palette, name: "UI/UX Design", courses: 198, color: "from-[#F59E0B] to-[#EF4444]" },
  { icon: Megaphone, name: "Marketing", courses: 167, color: "from-[#22C55E] to-[#00D4FF]" },
  { icon: Smartphone, name: "Mobile Development", courses: 234, color: "from-[#4F8CFF] to-[#00D4FF]" },
  { icon: Gamepad2, name: "Game Development", courses: 145, color: "from-[#8B5CF6] to-[#4F8CFF]" },
  { icon: Briefcase, name: "Business", courses: 312, color: "from-[#F59E0B] to-[#22C55E]" },
  { icon: DollarSign, name: "Finance", courses: 187, color: "from-[#22C55E] to-[#4F8CFF]" },
  { icon: Zap, name: "Productivity", courses: 134, color: "from-[#00D4FF] to-[#8B5CF6]" },
  { icon: Video, name: "Video Editing", courses: 98, color: "from-[#EF4444] to-[#8B5CF6]" },
  { icon: Cpu, name: "Machine Learning", courses: 276, color: "from-[#4F8CFF] to-[#22C55E]" },
  { icon: Cloud, name: "Cloud Computing", courses: 189, color: "from-[#00D4FF] to-[#4F8CFF]" },
  { icon: LinkIcon, name: "Blockchain", courses: 87, color: "from-[#8B5CF6] to-[#00D4FF]" },
]

export function CategoriesSection() {
  return (
    <section id="categories" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#4F8CFF]/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#4F8CFF] mb-4">
            Explore Categories
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Find Your Learning Path
          </h2>
          <p className="text-xl text-[#B6C2D9] max-w-2xl mx-auto">
            Discover 1,500+ courses across 15 categories, curated by industry experts
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group cursor-pointer"
            >
              <div className="glass rounded-2xl p-6 h-full relative overflow-hidden hover:bg-white/[0.08] transition-all duration-300">
                {/* Gradient Border on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} style={{ padding: '1px' }}>
                  <div className="w-full h-full bg-[#070B14] rounded-2xl" />
                </div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Name */}
                  <h3 className="font-semibold text-white mb-2 group-hover:text-[#4F8CFF] transition-colors">
                    {category.name}
                  </h3>
                  
                  {/* Course Count */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#B6C2D9]">{category.courses} courses</span>
                    <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.min((category.courses / 400) * 100, 100)}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.05 }}
                        className={`h-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link 
            href="#courses"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/10 text-white font-medium transition-all"
          >
            View All Categories
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

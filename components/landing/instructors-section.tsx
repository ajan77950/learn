"use client"

import { motion } from "framer-motion"
import { Star, Users, BookOpen, Play, Award, Twitter, Linkedin, Youtube } from "lucide-react"
import Link from "next/link"

const instructors = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    expertise: "AI & Machine Learning",
    avatar: "SC",
    courses: 12,
    students: 89420,
    rating: 4.9,
    reviews: 12453,
    achievements: ["Google AI Research", "Stanford PhD", "Published 50+ papers"],
    gradient: "from-[#4F8CFF] to-[#8B5CF6]",
    isLive: true,
  },
  {
    id: 2,
    name: "Alex Thompson",
    expertise: "Full Stack Development",
    avatar: "AT",
    courses: 8,
    students: 67234,
    rating: 4.8,
    reviews: 8932,
    achievements: ["Ex-Meta Engineer", "15 years experience", "Open source contributor"],
    gradient: "from-[#00D4FF] to-[#4F8CFF]",
    isLive: false,
  },
  {
    id: 3,
    name: "Jessica Liu",
    expertise: "UI/UX Design",
    avatar: "JL",
    courses: 6,
    students: 38920,
    rating: 4.9,
    reviews: 5432,
    achievements: ["Design Lead at Apple", "IDEO veteran", "Design award winner"],
    gradient: "from-[#8B5CF6] to-[#EC4899]",
    isLive: false,
  },
  {
    id: 4,
    name: "Michael Ross",
    expertise: "Cybersecurity",
    avatar: "MR",
    courses: 10,
    students: 45230,
    rating: 4.9,
    reviews: 6721,
    achievements: ["NSA certified", "White hat hacker", "Security consultant"],
    gradient: "from-[#EF4444] to-[#F59E0B]",
    isLive: true,
  },
  {
    id: 5,
    name: "Emily Watson",
    expertise: "Data Science",
    avatar: "EW",
    courses: 9,
    students: 72340,
    rating: 4.7,
    reviews: 9876,
    achievements: ["Netflix data team", "Kaggle Grandmaster", "Python expert"],
    gradient: "from-[#22C55E] to-[#00D4FF]",
    isLive: false,
  },
  {
    id: 6,
    name: "David Kim",
    expertise: "Blockchain & Web3",
    avatar: "DK",
    courses: 5,
    students: 21340,
    rating: 4.8,
    reviews: 3245,
    achievements: ["Ethereum contributor", "DeFi pioneer", "Web3 advisor"],
    gradient: "from-[#F59E0B] to-[#EF4444]",
    isLive: false,
  },
]

function InstructorCard({ instructor, index }: { instructor: typeof instructors[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
    >
      <div className="glass rounded-3xl p-6 h-full relative overflow-hidden hover:bg-white/[0.08] transition-all duration-300">
        {/* Gradient Border on Hover */}
        <div className={`absolute inset-0 bg-gradient-to-r ${instructor.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl`} style={{ padding: '1px' }}>
          <div className="w-full h-full bg-[#070B14] rounded-3xl" />
        </div>
        
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            {/* Avatar */}
            <div className="relative">
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${instructor.gradient} flex items-center justify-center text-white font-bold text-2xl`}>
                {instructor.avatar}
              </div>
              {/* Live Indicator */}
              {instructor.isLive && (
                <div className="absolute -top-1 -right-1 flex items-center gap-1 px-2 py-1 rounded-full bg-[#EF4444] text-xs text-white font-medium">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  LIVE
                </div>
              )}
            </div>
            
            {/* Social Links */}
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:bg-white/10 transition-colors">
                <Twitter className="w-4 h-4 text-[#B6C2D9]" />
              </button>
              <button className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:bg-white/10 transition-colors">
                <Linkedin className="w-4 h-4 text-[#B6C2D9]" />
              </button>
              <button className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:bg-white/10 transition-colors">
                <Youtube className="w-4 h-4 text-[#B6C2D9]" />
              </button>
            </div>
          </div>
          
          {/* Name & Expertise */}
          <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-[#4F8CFF] transition-colors">
            {instructor.name}
          </h3>
          <p className="text-sm text-[#4F8CFF] mb-4">{instructor.expertise}</p>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                <span className="font-semibold text-white">{instructor.rating}</span>
              </div>
              <span className="text-xs text-[#B6C2D9]">{instructor.reviews.toLocaleString()} reviews</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <BookOpen className="w-4 h-4 text-[#4F8CFF]" />
                <span className="font-semibold text-white">{instructor.courses}</span>
              </div>
              <span className="text-xs text-[#B6C2D9]">Courses</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Users className="w-4 h-4 text-[#22C55E]" />
                <span className="font-semibold text-white">{(instructor.students / 1000).toFixed(0)}K</span>
              </div>
              <span className="text-xs text-[#B6C2D9]">Students</span>
            </div>
          </div>
          
          {/* Achievements */}
          <div className="space-y-2 mb-6">
            {instructor.achievements.map((achievement, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-[#B6C2D9]">
                <Award className="w-4 h-4 text-[#F59E0B] flex-shrink-0" />
                {achievement}
              </div>
            ))}
          </div>
          
          {/* Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors">
              <Play className="w-4 h-4" />
              Intro Video
            </button>
            <Link 
              href="#courses"
              className={`flex-1 px-4 py-2 rounded-xl bg-gradient-to-r ${instructor.gradient} text-white text-sm font-medium hover:opacity-90 transition-opacity text-center`}
            >
              View Courses
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function InstructorsSection() {
  return (
    <section id="instructors" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#8B5CF6]/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#8B5CF6] mb-4">
            <Award className="w-4 h-4" />
            Expert Instructors
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Learn From Industry Leaders
          </h2>
          <p className="text-xl text-[#B6C2D9] max-w-3xl mx-auto">
            World-class instructors from Google, Meta, Apple, and top universities
          </p>
        </motion.div>

        {/* Instructors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {instructors.map((instructor, i) => (
            <InstructorCard key={instructor.id} instructor={instructor} index={i} />
          ))}
        </div>

        {/* Become Instructor CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 glass-strong rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Become an Instructor</h3>
            <p className="text-[#B6C2D9]">Share your expertise and earn while teaching millions of students worldwide</p>
          </div>
          <Link 
            href="#"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Start Teaching Today
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

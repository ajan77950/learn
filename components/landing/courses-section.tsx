"use client"

import { motion } from "framer-motion"
import { Star, Clock, Users, Play, Bookmark, Sparkles } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

const courses = [
  {
    id: 1,
    title: "Complete AI & Machine Learning Bootcamp 2024",
    instructor: "Dr. Sarah Chen",
    instructorAvatar: "SC",
    rating: 4.9,
    reviews: 12453,
    students: 89420,
    duration: "42h",
    level: "Intermediate",
    price: 99.99,
    originalPrice: 199.99,
    thumbnail: "from-[#4F8CFF] to-[#8B5CF6]",
    category: "Artificial Intelligence",
    isAIRecommended: true,
    progress: 0,
  },
  {
    id: 2,
    title: "Advanced React & Next.js Development",
    instructor: "Alex Thompson",
    instructorAvatar: "AT",
    rating: 4.8,
    reviews: 8932,
    students: 67234,
    duration: "38h",
    level: "Advanced",
    price: 89.99,
    originalPrice: 179.99,
    thumbnail: "from-[#00D4FF] to-[#4F8CFF]",
    category: "Web Development",
    isAIRecommended: true,
    progress: 0,
  },
  {
    id: 3,
    title: "Cybersecurity Fundamentals: Ethical Hacking",
    instructor: "Michael Ross",
    instructorAvatar: "MR",
    rating: 4.9,
    reviews: 6721,
    students: 45230,
    duration: "28h",
    level: "Beginner",
    price: 79.99,
    originalPrice: 149.99,
    thumbnail: "from-[#EF4444] to-[#F59E0B]",
    category: "Cybersecurity",
    isAIRecommended: false,
    progress: 0,
  },
  {
    id: 4,
    title: "Data Science with Python & TensorFlow",
    instructor: "Emily Watson",
    instructorAvatar: "EW",
    rating: 4.7,
    reviews: 9876,
    students: 72340,
    duration: "45h",
    level: "Intermediate",
    price: 94.99,
    originalPrice: 189.99,
    thumbnail: "from-[#8B5CF6] to-[#EC4899]",
    category: "Data Science",
    isAIRecommended: true,
    progress: 0,
  },
  {
    id: 5,
    title: "UI/UX Design Masterclass: Figma to Code",
    instructor: "Jessica Liu",
    instructorAvatar: "JL",
    rating: 4.9,
    reviews: 5432,
    students: 38920,
    duration: "32h",
    level: "All Levels",
    price: 84.99,
    originalPrice: 169.99,
    thumbnail: "from-[#F59E0B] to-[#EF4444]",
    category: "UI/UX Design",
    isAIRecommended: false,
    progress: 0,
  },
  {
    id: 6,
    title: "Full Stack Blockchain Development",
    instructor: "David Kim",
    instructorAvatar: "DK",
    rating: 4.8,
    reviews: 3245,
    students: 21340,
    duration: "36h",
    level: "Advanced",
    price: 109.99,
    originalPrice: 219.99,
    thumbnail: "from-[#8B5CF6] to-[#00D4FF]",
    category: "Blockchain",
    isAIRecommended: true,
    progress: 0,
  },
]

function CourseCard({ course, index }: { course: typeof courses[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <div className="glass rounded-2xl overflow-hidden hover:bg-white/[0.08] transition-all duration-300 h-full flex flex-col">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          <div className={`w-full h-full bg-gradient-to-br ${course.thumbnail}`} />
          
          {/* Play Button Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-black/50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: isHovered ? 1 : 0.8 }}
              className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            >
              <Play className="w-8 h-8 text-white fill-white" />
            </motion.div>
          </motion.div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {course.isAIRecommended && (
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#4F8CFF]/90 backdrop-blur-sm text-xs text-white font-medium">
                <Sparkles className="w-3 h-3" />
                AI Pick
              </div>
            )}
            <div className="px-2 py-1 rounded-full bg-[#EF4444]/90 backdrop-blur-sm text-xs text-white font-medium">
              {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
            </div>
          </div>

          {/* Bookmark Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsBookmarked(!isBookmarked)
            }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-white text-white' : 'text-white'}`} />
          </button>

          {/* Duration Badge */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-md bg-black/70 backdrop-blur-sm text-xs text-white">
            <Clock className="w-3 h-3" />
            {course.duration}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          {/* Category */}
          <span className="text-xs text-[#4F8CFF] font-medium mb-2">{course.category}</span>
          
          {/* Title */}
          <h3 className="font-semibold text-white mb-3 line-clamp-2 group-hover:text-[#4F8CFF] transition-colors">
            {course.title}
          </h3>

          {/* Instructor */}
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${course.thumbnail} flex items-center justify-center text-[10px] text-white font-bold`}>
              {course.instructorAvatar}
            </div>
            <span className="text-sm text-[#B6C2D9]">{course.instructor}</span>
          </div>

          {/* Rating & Students */}
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
              <span className="text-sm font-medium text-white">{course.rating}</span>
              <span className="text-xs text-[#B6C2D9]">({course.reviews.toLocaleString()})</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-[#B6C2D9]">
              <Users className="w-3 h-3" />
              {course.students.toLocaleString()} students
            </div>
          </div>

          {/* Level */}
          <div className="mb-4">
            <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-[#B6C2D9]">
              {course.level}
            </span>
          </div>

          {/* Price */}
          <div className="mt-auto flex items-center gap-2">
            <span className="text-2xl font-bold text-white">${course.price}</span>
            <span className="text-sm text-[#B6C2D9] line-through">${course.originalPrice}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function CoursesSection() {
  return (
    <section id="courses" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#8B5CF6]/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#8B5CF6] mb-4">
              <Sparkles className="w-4 h-4" />
              Featured Courses
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Learn From The Best
            </h2>
            <p className="text-xl text-[#B6C2D9] max-w-xl">
              Hand-picked courses by our AI, designed to accelerate your career
            </p>
          </div>
          
          <Link 
            href="#courses"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/10 text-white font-medium transition-all"
          >
            View All Courses
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"
import { Star, Quote, ArrowRight, TrendingUp } from "lucide-react"
import { useState, useEffect } from "react"

const testimonials = [
  {
    id: 1,
    name: "Alex Rivera",
    role: "Full Stack Developer",
    company: "Stripe",
    avatar: "AR",
    rating: 5,
    content: "NOVALEARN AI transformed my career. The AI-powered learning paths helped me transition from marketing to software engineering in just 6 months.",
    result: "$85K → $145K salary increase",
    gradient: "from-[#4F8CFF] to-[#8B5CF6]",
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Data Scientist",
    company: "Google",
    avatar: "SC",
    rating: 5,
    content: "The AI tutor is incredible. It explains complex ML concepts in ways that finally made sense to me. Best investment in my education ever.",
    result: "Promoted to Senior in 8 months",
    gradient: "from-[#00D4FF] to-[#4F8CFF]",
  },
  {
    id: 3,
    name: "Michael Thompson",
    role: "Product Designer",
    company: "Airbnb",
    avatar: "MT",
    rating: 5,
    content: "The UI/UX courses here are world-class. The hands-on projects and AI feedback helped me build a portfolio that landed my dream job.",
    result: "Landed dream job at Airbnb",
    gradient: "from-[#8B5CF6] to-[#EC4899]",
  },
  {
    id: 4,
    name: "Emily Watson",
    role: "ML Engineer",
    company: "OpenAI",
    avatar: "EW",
    rating: 5,
    content: "I tried many platforms, but NOVALEARN&apos;s AI features are unmatched. The personalized curriculum saved me months of wandering.",
    result: "OpenAI interview in 4 months",
    gradient: "from-[#22C55E] to-[#00D4FF]",
  },
  {
    id: 5,
    name: "David Kim",
    role: "Blockchain Developer",
    company: "Coinbase",
    avatar: "DK",
    rating: 5,
    content: "The blockchain courses are incredibly comprehensive. From smart contracts to DeFi, everything I needed was here.",
    result: "Built 3 successful dApps",
    gradient: "from-[#F59E0B] to-[#EF4444]",
  },
  {
    id: 6,
    name: "Jessica Liu",
    role: "Startup Founder",
    company: "TechStart",
    avatar: "JL",
    rating: 5,
    content: "As a non-technical founder, NOVALEARN helped me understand my product at a deeper level. The AI assistant is like having a CTO on call.",
    result: "Raised $2M seed round",
    gradient: "from-[#EF4444] to-[#8B5CF6]",
  },
]

function TestimonialCard({ testimonial, isActive }: { testimonial: typeof testimonials[0]; isActive: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: isActive ? 1 : 0.5, scale: isActive ? 1 : 0.95 }}
      transition={{ duration: 0.4 }}
      className={`glass-strong rounded-3xl p-8 ${isActive ? 'ring-1 ring-white/20' : ''}`}
    >
      {/* Quote Icon */}
      <Quote className="w-10 h-10 text-[#4F8CFF]/30 mb-6" />
      
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[1, 2, 3, 4, 5].map(i => (
          <Star key={i} className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B]" />
        ))}
      </div>
      
      {/* Content */}
      <p className="text-lg text-white leading-relaxed mb-6">
        {`"${testimonial.content}"`}
      </p>
      
      {/* Result Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 mb-6">
        <TrendingUp className="w-4 h-4 text-[#22C55E]" />
        <span className="text-sm text-[#22C55E] font-medium">{testimonial.result}</span>
      </div>
      
      {/* Author */}
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold text-lg`}>
          {testimonial.avatar}
        </div>
        <div>
          <div className="font-semibold text-white">{testimonial.name}</div>
          <div className="text-sm text-[#B6C2D9]">{testimonial.role} at {testimonial.company}</div>
        </div>
      </div>
    </motion.div>
  )
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0F172A]/30 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#F59E0B] mb-4">
            <Star className="w-4 h-4 fill-current" />
            Success Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Join 250,000+ Successful Learners
          </h2>
          <p className="text-xl text-[#B6C2D9] max-w-3xl mx-auto">
            Real stories from people who transformed their careers with NOVALEARN AI
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <TestimonialCard testimonial={testimonial} isActive={i === activeIndex} />
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-strong rounded-3xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "4.9/5", label: "Average Rating" },
              { value: "50K+", label: "5-Star Reviews" },
              { value: "89%", label: "Career Advancement" },
              { value: "$32K", label: "Avg Salary Increase" },
            ].map((stat, i) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-[#B6C2D9]">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/10 text-white font-medium transition-all">
            Read More Success Stories
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

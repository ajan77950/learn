"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const companies = [
  { name: "Google", logo: "G" },
  { name: "Microsoft", logo: "M" },
  { name: "Amazon", logo: "A" },
  { name: "Meta", logo: "M" },
  { name: "Apple", logo: "A" },
  { name: "Netflix", logo: "N" },
  { name: "Spotify", logo: "S" },
  { name: "Stripe", logo: "S" },
]

const stats = [
  { value: "4.9", label: "Average Rating", icon: Star },
  { value: "50K+", label: "5-Star Reviews" },
  { value: "180+", label: "Countries" },
  { value: "99.9%", label: "Uptime" },
]

export function TrustSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#B6C2D9] text-lg mb-4">Trusted by learners and teams at</p>
        </motion.div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mb-16"
        >
          {companies.map((company, i) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group"
            >
              <div className="flex items-center gap-2 text-[#B6C2D9]/50 hover:text-[#B6C2D9] transition-colors">
                <div className="w-10 h-10 rounded-xl glass flex items-center justify-center font-bold text-lg group-hover:bg-white/10 transition-colors">
                  {company.logo}
                </div>
                <span className="text-lg font-medium hidden md:block">{company.name}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
              className="glass rounded-2xl p-6 text-center hover:bg-white/[0.08] transition-all group"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                {stat.icon && <stat.icon className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B]" />}
                <span className="text-3xl font-bold text-white">{stat.value}</span>
              </div>
              <span className="text-sm text-[#B6C2D9]">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Review Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 max-w-3xl mx-auto text-center"
        >
          <div className="glass-strong rounded-3xl p-8">
            <div className="flex justify-center mb-4">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B]" />
              ))}
            </div>
            <p className="text-xl text-white mb-6 leading-relaxed">
              {`"NOVALEARN AI transformed my career. The AI-powered learning paths helped me go from junior to senior developer in just 8 months."`}
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6]" />
              <div className="text-left">
                <div className="font-semibold text-white">Sarah Chen</div>
                <div className="text-sm text-[#B6C2D9]">Software Engineer at Google</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

const faqs = [
  {
    question: "How do the AI-powered features work?",
    answer: "Our AI features use advanced machine learning models to personalize your learning experience. The AI Tutor answers questions in real-time, the AI Quiz Generator creates custom assessments based on your progress, and the AI Roadmap Generator creates personalized learning paths based on your goals and skill level."
  },
  {
    question: "Are the certificates recognized by employers?",
    answer: "Yes! Our certificates are industry-recognized and verified on the blockchain. Many top companies including Google, Microsoft, and Amazon recognize NOVALEARN certifications. Each certificate includes a unique verification code that employers can validate."
  },
  {
    question: "Can I access courses offline?",
    answer: "Absolutely! With a Pro subscription or higher, you can download any course for offline viewing on our mobile apps. Your progress syncs automatically when you reconnect to the internet."
  },
  {
    question: "What is your refund policy?",
    answer: "We offer a 30-day money-back guarantee on all subscription plans. If you're not satisfied with your learning experience, contact our support team within 30 days of your purchase for a full refund, no questions asked."
  },
  {
    question: "How does team and enterprise pricing work?",
    answer: "Team plans start at $49/user/month and include features like team analytics, admin controls, and shared workspaces. Enterprise plans are custom-priced based on your organization's needs and include additional features like SSO, API access, and dedicated support."
  },
  {
    question: "Can I become an instructor on NOVALEARN?",
    answer: "Yes! We welcome expert instructors to join our platform. Apply through our Instructor Program, and our team will review your expertise and course proposals. Accepted instructors earn revenue share on course enrollments."
  },
  {
    question: "What programming languages are supported in the coding playground?",
    answer: "Our interactive coding playground supports 40+ programming languages including Python, JavaScript, TypeScript, Java, C++, Go, Rust, Ruby, PHP, and more. Each language has full syntax highlighting, auto-completion, and error detection."
  },
  {
    question: "How do streaks and XP work?",
    answer: "Complete at least one lesson daily to maintain your streak. Earn XP for completing lessons, quizzes, and challenges. XP unlocks achievements, leaderboard rankings, and exclusive rewards. Pro members earn 2x XP on all activities."
  },
]

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full glass rounded-2xl p-6 text-left hover:bg-white/[0.08] transition-colors"
      >
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-semibold text-white pr-4">{faq.question}</h3>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0"
          >
            <ChevronDown className="w-5 h-5 text-[#B6C2D9]" />
          </motion.div>
        </div>
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="text-[#B6C2D9] mt-4 leading-relaxed">{faq.answer}</p>
        </motion.div>
      </button>
    </motion.div>
  )
}

export function FAQSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#B6C2D9] mb-4">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-[#B6C2D9] max-w-2xl mx-auto">
            Everything you need to know about NOVALEARN AI
          </p>
        </motion.div>

        {/* FAQ Grid */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-[#B6C2D9] mb-4">Still have questions?</p>
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/10 text-white font-medium transition-all">
            Contact Support
          </button>
        </motion.div>
      </div>
    </section>
  )
}

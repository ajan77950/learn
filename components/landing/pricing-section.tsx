"use client"

import { motion } from "framer-motion"
import { Check, Sparkles, Zap, Building2, Crown } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

const plans = [
  {
    name: "Free",
    icon: Sparkles,
    description: "Perfect for exploring",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "Access to 100+ free courses",
      "Basic AI tutor (5 queries/day)",
      "Community forums",
      "Mobile app access",
      "Course previews",
    ],
    notIncluded: [
      "Full course library",
      "Certificates",
      "Advanced AI tools",
      "Priority support",
    ],
    gradient: "from-[#B6C2D9] to-[#B6C2D9]",
    buttonStyle: "bg-white/5 hover:bg-white/10 text-white",
    popular: false,
  },
  {
    name: "Pro",
    icon: Zap,
    description: "Best for individuals",
    monthlyPrice: 29,
    yearlyPrice: 19,
    features: [
      "Unlimited course access",
      "Unlimited AI tutor",
      "AI study assistant",
      "AI quiz generator",
      "Verified certificates",
      "Offline downloads",
      "Priority support",
      "Live sessions access",
    ],
    notIncluded: [],
    gradient: "from-[#4F8CFF] to-[#8B5CF6]",
    buttonStyle: "bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white hover:opacity-90",
    popular: true,
  },
  {
    name: "Team",
    icon: Building2,
    description: "Perfect for small teams",
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      "Everything in Pro",
      "Up to 10 team members",
      "Team analytics dashboard",
      "Custom learning paths",
      "Admin controls",
      "Shared workspaces",
      "Team challenges",
      "Bulk seat discounts",
    ],
    notIncluded: [],
    gradient: "from-[#00D4FF] to-[#4F8CFF]",
    buttonStyle: "bg-white/5 hover:bg-white/10 text-white",
    popular: false,
  },
  {
    name: "Enterprise",
    icon: Crown,
    description: "For large organizations",
    monthlyPrice: null,
    yearlyPrice: null,
    features: [
      "Everything in Team",
      "Unlimited team members",
      "SSO & SAML",
      "Custom integrations",
      "Dedicated success manager",
      "Custom reporting",
      "API access",
      "SLA guarantee",
      "On-premise option",
    ],
    notIncluded: [],
    gradient: "from-[#F59E0B] to-[#EF4444]",
    buttonStyle: "bg-white/5 hover:bg-white/10 text-white",
    popular: false,
  },
]

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(true)

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/50 via-transparent to-[#0F172A]/50 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#4F8CFF] mb-4">
            <Crown className="w-4 h-4" />
            Pricing Plans
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Invest in Your Future
          </h2>
          <p className="text-xl text-[#B6C2D9] max-w-2xl mx-auto mb-8">
            Choose the perfect plan to accelerate your learning journey
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 p-1 rounded-full glass">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                !isYearly ? 'bg-white/10 text-white' : 'text-[#B6C2D9] hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                isYearly ? 'bg-white/10 text-white' : 'text-[#B6C2D9] hover:text-white'
              }`}
            >
              Yearly
              <span className="px-2 py-0.5 rounded-full bg-[#22C55E]/20 text-[#22C55E] text-xs">Save 35%</span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`relative ${plan.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white text-sm font-medium z-10">
                  Most Popular
                </div>
              )}

              <div className={`glass rounded-3xl p-6 h-full flex flex-col ${
                plan.popular ? 'ring-2 ring-[#4F8CFF]/50 bg-white/[0.08]' : ''
              }`}>
                {/* Icon & Name */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center`}>
                    <plan.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{plan.name}</h3>
                    <p className="text-sm text-[#B6C2D9]">{plan.description}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  {plan.monthlyPrice !== null ? (
                    <div className="flex items-end gap-2">
                      <span className="text-4xl font-bold text-white">
                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-[#B6C2D9] mb-1">/month</span>
                    </div>
                  ) : (
                    <div className="text-2xl font-bold text-white">Custom Pricing</div>
                  )}
                  {isYearly && plan.monthlyPrice !== null && plan.monthlyPrice > 0 && (
                    <p className="text-sm text-[#B6C2D9] mt-1">
                      Billed annually (${plan.yearlyPrice * 12}/year)
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6 flex-1">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#22C55E] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-[#B6C2D9]">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <Link 
                  href={plan.monthlyPrice === null ? "#contact" : "/dashboard"}
                  className={`w-full py-3 rounded-xl font-medium transition-all text-center block ${plan.buttonStyle}`}
                >
                  {plan.monthlyPrice === null ? 'Contact Sales' : plan.monthlyPrice === 0 ? 'Get Started Free' : 'Start Free Trial'}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-[#B6C2D9]">
            30-day money-back guarantee. No questions asked.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

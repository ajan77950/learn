import { Navbar } from "@/components/landing/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { TrustSection } from "@/components/landing/trust-section"
import { CategoriesSection } from "@/components/landing/categories-section"
import { CoursesSection } from "@/components/landing/courses-section"
import { AIFeaturesSection } from "@/components/landing/ai-features-section"
import { LearningExperienceSection } from "@/components/landing/learning-experience-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { InstructorsSection } from "@/components/landing/instructors-section"
import { PricingSection } from "@/components/landing/pricing-section"
import { MobileAppSection } from "@/components/landing/mobile-app-section"
import { FAQSection } from "@/components/landing/faq-section"
import { CTASection } from "@/components/landing/cta-section"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070B14] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TrustSection />
      <CategoriesSection />
      <CoursesSection />
      <AIFeaturesSection />
      <LearningExperienceSection />
      <TestimonialsSection />
      <InstructorsSection />
      <PricingSection />
      <MobileAppSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  )
}

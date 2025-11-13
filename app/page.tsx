"use client"

import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import BestSellers from "@/components/best-sellers"
import ShopByCategory from "@/components/shop-by-category"
import GiftingCollection from "@/components/gifting-collection"
import ShopByConcerns from "@/components/shop-by-concerns"
import WellnessWakeUp from "@/components/wellness-wake-up"
import JourneySection from "@/components/journey-section"
import TestimonialsSection from "@/components/testimonials-section"
import BlogSection from "@/components/blog-section"
import FAQSection from "@/components/faq-section"
import TrustedBy from "@/components/trusted-by"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <BestSellers />
      <ShopByCategory />
      <GiftingCollection />
      <ShopByConcerns />
      <WellnessWakeUp />
      <JourneySection />
      <TestimonialsSection />
      <BlogSection />
      <FAQSection />
      <TrustedBy />
      <Footer />
    </div>
  )
}

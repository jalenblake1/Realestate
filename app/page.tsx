import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import StatsBar from '@/components/StatsBar'
import FeaturedListings from '@/components/FeaturedListings'
import PropertyCategories from '@/components/PropertyCategories'
import HowItWorks from '@/components/HowItWorks'
import AgentsSection from '@/components/AgentsSection'
import Testimonials from '@/components/Testimonials'
import Newsletter from '@/components/Newsletter'

export const metadata: Metadata = {
  title: "Jay's Real Estate | Miami's Premier Luxury Real Estate",
  description:
    "Discover your dream home with Jay's Real Estate. Browse 500+ luxury listings in Miami and beyond. Expert agents, 12 years of excellence.",
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <FeaturedListings />
      <PropertyCategories />
      <HowItWorks />
      <AgentsSection />
      <Testimonials />
      <Newsletter />
    </>
  )
}

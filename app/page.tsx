'use client'

import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { HowItWorks } from '@/components/HowItWorks'
import { AIDemo } from '@/components/AIDemo'
import { ServiceCards } from '@/components/ServiceCards'
import { Testimonials } from '@/components/Testimonials'
import { TrustStats } from '@/components/TrustStats'
import { FinalCTA } from '@/components/FinalCTA'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navigation />
      <Hero />
      <HowItWorks />
      <AIDemo />
      <ServiceCards />
      <Testimonials />
      <TrustStats />
      <FinalCTA />
      <Footer />
    </main>
  )
}

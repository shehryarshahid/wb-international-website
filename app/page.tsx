import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Solutions from '@/components/Solutions'
import About from '@/components/About'
import Testimonials from '@/components/Testimonials'
import CaseStudies from '@/components/CaseStudies'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <Solutions />
      <About />
      <Testimonials />
      <CaseStudies />
      <FAQ />
      <CTABanner />
    </main>
  )
}

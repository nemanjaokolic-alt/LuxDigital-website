import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/home/hero'
import { About } from '@/components/home/about'
import { ServicesPreview } from '@/components/home/services-preview'
import { WhyChoose } from '@/components/home/why-choose'
import { Stats } from '@/components/home/stats'
import { Testimonials } from '@/components/home/testimonials'
import { Faq } from '@/components/home/faq'
import { FinalCta } from '@/components/final-cta'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <ServicesPreview />
        <WhyChoose />
        <Stats />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}

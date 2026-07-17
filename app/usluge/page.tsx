import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { ServiceSection } from '@/components/services/service-section'
import { FinalCta } from '@/components/final-cta'
import { services } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Usluge',
  description:
    'Vođenje društvenih mreža, email marketing, copywriting, PPC reklame, SEO optimizacija i izrada web sajtova — kompletne digitalne usluge Lux Digital agencije.',
}

export default function UslugePage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Naše usluge"
          title="Kompletna digitalna rešenja za vaš rast"
          subtitle="Od strategije do izvršenja — pružamo sve što je potrebno da vaš brend raste, privlači kupce i ostvaruje merljive rezultate."
        />

        {/* Quick nav */}
        <div className="mx-auto -mt-4 mb-8 max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap justify-center gap-3">
            {services.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="rounded-full border border-border bg-card px-5 py-2.5 text-sm text-muted-foreground transition-all duration-300 hover:border-gold hover:text-gold"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>

        {services.map((service, i) => (
          <ServiceSection key={service.slug} service={service} index={i} />
        ))}

        <FinalCta />
      </main>
      <Footer />
    </>
  )
}

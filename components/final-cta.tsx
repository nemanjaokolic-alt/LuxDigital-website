import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function FinalCta() {
  return (
    <section className="px-6 py-20 lg:px-10 lg:py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-border">
        <Image
          src="/cta-bg.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative flex flex-col items-center px-6 py-24 text-center lg:py-32">
          <Reveal>
            <span className="text-xs font-semibold tracking-luxe text-gold uppercase">
              Započnite danas
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-6 max-w-3xl text-balance text-3xl leading-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              Spremni da unapredite svoje poslovanje?
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/70">
              Zakažite besplatnu konsultaciju i otkrijte kako Lux Digital može da pokrene rast
              vašeg brenda.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <Link
              href="/kontakt"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-gold-foreground transition-all duration-300 hover:shadow-2xl hover:shadow-gold/30"
            >
              Kontaktirajte nas
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

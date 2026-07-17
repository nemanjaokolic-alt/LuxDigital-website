import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { services } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'

export function ServicesPreview() {
  return (
    <section className="bg-secondary/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold tracking-luxe text-gold uppercase">
                Naše usluge
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 text-balance text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
                Sve što vašem brendu treba na jednom mestu
              </h2>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <Link
              href="/usluge"
              className="group inline-flex items-center gap-2 text-sm font-medium text-foreground"
            >
              Pogledaj sve usluge
              <ArrowRight className="size-4 text-gold transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal key={service.slug} delay={i}>
                <Link
                  href="/usluge"
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-2xl hover:shadow-primary/5"
                >
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-colors duration-500 group-hover:bg-gold group-hover:text-gold-foreground">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-7 font-serif text-2xl text-foreground">{service.title}</h3>
                  <p className="mt-3 flex-1 text-pretty leading-relaxed text-muted-foreground">
                    {service.short}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold">
                    Saznaj više
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import type { Service } from '@/lib/site-data'

export function ServiceSection({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon
  const reversed = index % 2 === 1

  return (
    <section
      id={service.slug}
      className={`scroll-mt-28 py-16 lg:py-24 ${index % 2 === 1 ? 'bg-secondary/40' : ''}`}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <Reveal className={reversed ? 'lg:order-2' : ''}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border shadow-xl">
            <Image
              src={service.image}
              alt={service.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className={reversed ? 'lg:order-1' : ''}>
          <Reveal>
            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Icon className="size-6" />
            </div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-6 text-balance text-3xl leading-tight text-foreground sm:text-4xl">
              {service.title}
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </Reveal>

          <Reveal delay={3}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm text-foreground">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={4}>
            <Link
              href="/kontakt"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:shadow-xl hover:shadow-primary/20"
            >
              Zatražite ponudu
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

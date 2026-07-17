import Image from 'next/image'
import { Reveal } from '@/components/reveal'

const pillars = [
  { title: 'Iskustvo', text: 'Godine rada sa brendovima različitih veličina i industrija.' },
  { title: 'Kreativnost', text: 'Sveže ideje i vizuali koji izdvajaju vaš brend iz mase.' },
  { title: 'Rezultati', text: 'Fokus na merljive pokazatelje — prodaju, rast i konverzije.' },
  { title: 'Individualni pristup', text: 'Svaka strategija je krojena prema vašim ciljevima.' },
]

export function About() {
  return (
    <section id="o-nama" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] border border-border shadow-xl">
            <Image
              src="/about-office.png"
              alt="Lux Digital tim u modernom radnom prostoru"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -top-6 -right-4 hidden rounded-2xl border border-border bg-card/90 px-6 py-4 shadow-xl backdrop-blur-xl sm:block">
            <p className="font-serif text-2xl text-gold">6+ godina</p>
            <p className="text-xs text-muted-foreground">iskustva u marketingu</p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="text-xs font-semibold tracking-luxe text-gold uppercase">O nama</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-5 text-balance text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Moderna agencija fokusirana na merljiv rast
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              Lux Digital je agencija za digitalni marketing koja spaja kreativnost i podatke.
              Ne verujemo u šablonska rešenja — svaki brend zaslužuje strategiju prilagođenu
              njegovim ciljevima. Naš cilj nije samo lepa kampanja, već stvarni poslovni rezultat
              koji možete da izmerite.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i + 3}>
                <div className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-gold/50 hover:shadow-lg">
                  <h3 className="font-serif text-xl text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

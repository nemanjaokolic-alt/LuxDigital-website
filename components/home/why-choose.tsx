import { Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const reasons = [
  {
    title: 'Individualni pristup',
    text: 'Strategija prilagođena upravo vašem biznisu i ciljevima.',
  },
  {
    title: 'Transparentna komunikacija',
    text: 'Jasni izveštaji i redovan uvid u sve što radimo.',
  },
  {
    title: 'Fokus na rezultate',
    text: 'Merimo uspeh kroz prodaju, konverzije i realni rast.',
  },
  {
    title: '24/7 podrška',
    text: 'Dostupni smo kad god vam zatrebamo, bez čekanja.',
  },
  {
    title: 'Kreativne kampanje',
    text: 'Ideje koje se pamte i izdvajaju vaš brend iz konkurencije.',
  },
  {
    title: 'Dugoročna saradnja',
    text: 'Gradimo partnerstva zasnovana na poverenju i rezultatima.',
  },
]

export function WhyChoose() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold tracking-luxe text-gold uppercase">
              Zašto Lux Digital
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-5 text-balance text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Razlozi zbog kojih nam klijenti veruju
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i}>
              <div className="group flex h-full gap-4 rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-foreground">
                  <Check className="size-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-foreground">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

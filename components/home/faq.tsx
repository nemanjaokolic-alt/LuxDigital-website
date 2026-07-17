'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const faqs = [
  {
    q: 'Koliko košta vođenje profila na društvenim mrežama?',
    a: 'Cena zavisi od količine i kompleksnosti socijalnih interakcija, s toga u ponudi imamo više paketa. Paketi su napravljeni tako da su priuštivi svakom tipu biznisa, kako većim kompanijama, tako i manjim preduzetnicima i startap-ima.',
  },
  {
    q: 'Kada mogu da vas kontaktiram u slučaju problema?',
    a: 'Naš tim je dostupan 24/7 kako biste mogli da nas kontaktirate u bilo kom trenutku. Vaše probleme i upite rešavamo u najkraćem mogućem roku, obično u roku od 48 sati od prijema istih.',
  },
  {
    q: 'Koliko košta web sajt?',
    a: 'Cena web sajta varira u zavisnosti od kompleksnosti samog sajta i utrošenog vremena u razvoj i implementaciju istog. Na osnovu Vaših uputa, zahteva i ciljeva, kreiramo personalizovanu ponudu.',
  },
  {
    q: 'Zašto mi je potrebna SEO optimizacija?',
    a: 'SEO optimizacija je ključna za uspeh Vašeg web sajta jer poboljšava vidljivost na pretraživačima kao što je Google, omogućavajući Vam da privučete veći broj organskih posetilaca. Kroz pravilno optimizovan sadržaj i tehničke aspekte, možete postići bolje rangiranje u rezultatima pretrage, povećati autoritet Vašeg sajta i ostvariti dugoročno održivu organsku posetu.',
  },
  {
    q: 'Koliko je email marketing efikasan?',
    a: 'Email marketing je izuzetno efikasan alat za direktnu komunikaciju sa Vašom ciljnom publikom. Kroz personalizovane email kampanje, možete povećati angažovanje, promovisati proizvode ili usluge i izgraditi dugoročne odnose sa svojim klijentima, što rezultira povećanjem konverzija i rastom poslovanja.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <div className="text-center">
          <Reveal>
            <span className="text-xs font-semibold tracking-luxe text-gold uppercase">
              Česta pitanja
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-5 text-balance text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Odgovori na najčešća pitanja
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <Reveal key={faq.q} delay={i}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-card transition-colors duration-300 ${
                    isOpen ? 'border-gold/50' : 'border-border'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-serif text-lg text-foreground sm:text-xl">{faq.q}</span>
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? 'rotate-45 bg-gold text-gold-foreground' : 'bg-secondary text-foreground'
                      }`}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-6 pb-6 text-pretty leading-relaxed text-muted-foreground">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

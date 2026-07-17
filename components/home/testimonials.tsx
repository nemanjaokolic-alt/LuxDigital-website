'use client'

import Image from 'next/image'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Quote, ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { Reveal } from '@/components/reveal'

type Testimonial = {
  name: string
  role: string
  avatar: string
  quote: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Igraonica Mali Miš',
    role: 'Dečja igraonica',
    avatar: '/avatar-1.png',
    quote:
      'Rad sa Lux Digitalom bio je pravo osveženje! Njihov tim ne samo da razume digitalni marketing, već i zaista sluša potrebe klijenta. Zahvaljujući njihovim strategijama, naša online prisutnost i prodaja su značajno porasli. Profesionalni, brzi i uvek korak ispred – toplo preporučujem svakome ko želi ozbiljne rezultate.',
  },
  {
    name: 'Max Mobile',
    role: 'Prodaja mobilnih uređaja',
    avatar: '/avatar-2.png',
    quote:
      'Saradnja sa Lux Digitalom prevazišla je naša očekivanja. Komunikacija je bila besprekorna od prvog dana, a njihova kreativnost dala je našem brendu potpuno novi identitet. Najvažnije od svega — rezultati su merljivi: veći broj upita, bolja prodaja i jasan povraćaj ulaganja. Tim kojem možete da verujete.',
  },
  {
    name: 'Caffe Zrenjanin',
    role: 'Ugostiteljstvo',
    avatar: '/avatar-3.png',
    quote:
      'Od kada sarađujemo sa Lux Digitalom, naša vidljivost na mrežama je drastično porasla. Gosti nas sve češće pronalaze online, a angažovanje na profilima je na nivou kakav ranije nismo imali. Profesionalni, posvećeni i uvek dostupni — prava preporuka za svaki ozbiljan biznis.',
  },
  {
    name: 'Marshall Pub',
    role: 'Pub & Bar',
    avatar: '/avatar-4.png',
    quote:
      'Lux Digital je našim društvenim mrežama udahnuo život. Broj pratilaca i angažovanje značajno su porasli, a njihove kampanje dovele su primetno više gostiju u sam lokal. Svaka objava je promišljena i u duhu našeg brenda. Izuzetno smo zadovoljni saradnjom.',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const paginate = (dir: number) => {
    setDirection(dir)
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length)
  }

  const active = testimonials[index]

  return (
    <section className="bg-secondary/40 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <Reveal>
            <span className="text-xs font-semibold tracking-luxe text-gold uppercase">
              Iskustva klijenata
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-5 text-balance text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Ono što kažu oni koji nam veruju
            </h2>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <div className="relative mt-14 overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-xl sm:p-12">
            <Quote className="size-12 text-gold/25" />
            <div className="relative min-h-[220px] sm:min-h-[180px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: direction >= 0 ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction >= 0 ? -40 : 40 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-pretty text-lg leading-relaxed text-foreground sm:text-xl">
                    {active.quote}
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="relative size-14 overflow-hidden rounded-full border border-border">
                      <Image
                        src={active.avatar}
                        alt={active.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-serif text-lg text-foreground">{active.name}</p>
                      <p className="text-sm text-muted-foreground">{active.role}</p>
                    </div>
                    <div className="ml-auto hidden items-center gap-0.5 text-gold sm:flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="size-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setDirection(i > index ? 1 : -1)
                      setIndex(i)
                    }}
                    aria-label={`Prikaži utisak ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index ? 'w-8 bg-gold' : 'w-2 bg-border hover:bg-muted-foreground/40'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => paginate(-1)}
                  aria-label="Prethodni utisak"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => paginate(1)}
                  aria-label="Sledeći utisak"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

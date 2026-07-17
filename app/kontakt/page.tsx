import type { Metadata } from 'next'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { ContactForm } from '@/components/contact/contact-form'
import { Reveal } from '@/components/reveal'
import { contact } from '@/lib/site-data'
import { InstagramIcon, LinkedinIcon, WhatsappIcon } from '@/components/social-icons'

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Kontaktirajte Lux Digital agenciju. Zakažite besplatnu konsultaciju i saznajte kako možemo da unapredimo vaše poslovanje.',
}

const cards = [
  { icon: MapPin, label: 'Adresa', value: contact.address, href: undefined },
  { icon: Phone, label: 'Telefon', value: contact.phone, href: `tel:${contact.phoneHref}` },
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: Clock, label: 'Radno vreme', value: contact.hours, href: undefined },
]

const socials = [
  { href: contact.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: contact.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  { href: contact.whatsapp, label: 'WhatsApp', Icon: WhatsappIcon },
]

const mapSrc =
  'https://www.google.com/maps?q=Bulevar+kralja+Aleksandra+498,+Beograd,+Srbija&hl=sr&z=15&output=embed'

export default function KontaktPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Kontakt"
          title="Hajde da napravimo nešto veliko"
          subtitle="Imate pitanje ili projekat na umu? Javite nam se — odgovaramo brzo i rado ćemo saslušati vašu ideju."
        />

        <section className="pb-8">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cards.map((card, i) => {
                const Icon = card.icon
                const content = (
                  <div className="group flex h-full flex-col items-center rounded-3xl border border-border bg-card p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-gold/15 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-foreground">
                      <Icon className="size-5" />
                    </div>
                    <p className="mt-6 text-xs font-semibold tracking-luxe text-muted-foreground uppercase">
                      {card.label}
                    </p>
                    <p className="mt-2 text-pretty font-serif text-lg leading-snug text-foreground">
                      {card.value}
                    </p>
                  </div>
                )
                return (
                  <Reveal key={card.label} delay={i}>
                    {card.href ? (
                      <a href={card.href} className="block h-full">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </Reveal>
                )
              })}
            </div>

            {/* Socials strip */}
            <Reveal delay={1}>
              <div className="mt-5 flex flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-card p-7 text-center sm:flex-row sm:gap-6">
                <p className="text-xs font-semibold tracking-luxe text-muted-foreground uppercase">
                  Pratite nas
                </p>
                <div className="flex items-center gap-3">
                  {socials.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 hover:border-gold hover:bg-gold/10 hover:text-gold"
                    >
                      <Icon className="size-5" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Form + map */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:gap-12 lg:px-10">
            <Reveal>
              <div>
                <span className="text-xs font-semibold tracking-luxe text-gold uppercase">
                  Pošaljite upit
                </span>
                <h2 className="mt-4 text-balance text-3xl leading-tight text-foreground sm:text-4xl">
                  Zatražite besplatnu ponudu
                </h2>
                <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
                  Popunite formu i naš tim će vam se javiti sa personalizovanim predlogom za vaš
                  biznis.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="flex h-full flex-col gap-6">
                <div className="relative min-h-[420px] flex-1 overflow-hidden rounded-[2rem] border border-border shadow-xl">
                  <iframe
                    title="Lux Digital lokacija na mapi"
                    src={mapSrc}
                    className="absolute inset-0 size-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="rounded-3xl border border-border bg-card p-7">
                  <p className="text-xs font-semibold tracking-luxe text-gold uppercase">
                    Posetite nas
                  </p>
                  <p className="mt-3 font-serif text-2xl text-foreground">{contact.address}</p>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    Dobrodošli u naš studio. Preporučujemo da zakažete sastanak unapred kako
                    bismo vam se posvetili u potpunosti.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

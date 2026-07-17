import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, Mail } from 'lucide-react'
import { contact } from '@/lib/site-data'
import { InstagramIcon, LinkedinIcon, WhatsappIcon } from '@/components/social-icons'

const navLinks = [
  { href: '/', label: 'Početna' },
  { href: '/usluge', label: 'Usluge' },
  { href: '/kontakt', label: 'Kontakt' },
]

const serviceLinks = [
  'SEO',
  'PPC',
  'Email Marketing',
  'Copywriting',
  'Izrada web sajtova',
  'Društvene mreže',
]

const socials = [
  { href: contact.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: contact.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  { href: contact.whatsapp, label: 'WhatsApp', Icon: WhatsappIcon },
]

export function Footer() {
  return (
    <footer className="dark bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex" aria-label="Lux Digital početna">
              <Image
                src="/lux-logo-footer.png"
                alt="Lux Digital"
                width={160}
                height={160}
                className="h-20 w-auto object-contain"
              />
            </Link>
            <p className="mt-6 max-w-xs text-pretty leading-relaxed text-muted-foreground">
              Premium agencija za digitalni marketing. Gradimo brendove i donosimo merljive
              rezultate.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:border-gold hover:text-gold"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-luxe text-gold uppercase">
              Navigacija
            </h3>
            <ul className="mt-6 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-luxe text-gold uppercase">
              Usluge
            </h3>
            <ul className="mt-6 space-y-3">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <Link
                    href="/usluge"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-luxe text-gold uppercase">
              Kontakt
            </h3>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="mt-0.5 size-5 shrink-0 text-gold" />
                <span>{contact.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="flex items-start gap-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="mt-0.5 size-5 shrink-0 text-gold" />
                  <span>{contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-start gap-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="mt-0.5 size-5 shrink-0 text-gold" />
                  <span>{contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>© 2026 Lux Digital. Sva prava zadržana.</p>
          <p className="tracking-wide">Digitalni marketing koji donosi rezultate.</p>
        </div>
      </div>
    </footer>
  )
}

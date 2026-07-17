'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '/', label: 'Početna' },
  { href: '/usluge', label: 'Usluge' },
  { href: '/kontakt', label: 'Kontakt' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-border/70 bg-background/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="group relative z-50 flex items-center" aria-label="Lux Digital početna">
          <Image
            src="/lux-logo.png"
            alt="Lux Digital"
            width={200}
            height={200}
            priority
            className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <ul className="hidden items-center gap-1 rounded-full border border-border/70 bg-card/60 px-2 py-1.5 backdrop-blur-md md:flex">
          {links.map((link) => {
            const active = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'relative block rounded-full px-5 py-2 text-sm font-medium tracking-wide transition-colors duration-300',
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <Link
          href="/kontakt"
          className="group hidden items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-6 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:border-gold hover:bg-gold hover:text-gold-foreground hover:shadow-lg hover:shadow-gold/20 md:inline-flex"
        >
          Kontaktirajte nas
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          aria-label={open ? 'Zatvori meni' : 'Otvori meni'}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 flex flex-col bg-background px-6 pt-28 transition-all duration-500 md:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <ul className="flex flex-col gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block border-b border-border/60 py-5 font-serif text-3xl text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/kontakt"
          className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground"
        >
          Kontaktirajte nas
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </header>
  )
}

import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://luxdigital.rs'),
  title: {
    default: 'Lux Digital — Digitalni marketing koji donosi rezultate',
    template: '%s | Lux Digital',
  },
  description:
    'Lux Digital je premium agencija za digitalni marketing. Pomažemo kompanijama da povećaju prodaju, izgrade prepoznatljiv brend i ostvare dugoročan rast kroz moderne digitalne strategije.',
  keywords: [
    'digitalni marketing',
    'marketing agencija',
    'SEO optimizacija',
    'PPC reklame',
    'društvene mreže',
    'izrada web sajtova',
    'Lux Digital',
    'Srbija',
  ],
  openGraph: {
    title: 'Lux Digital — Digitalni marketing koji donosi rezultate',
    description:
      'Premium agencija za digitalni marketing. Rast, brend i rezultati kroz moderne digitalne strategije.',
    type: 'website',
    locale: 'sr_RS',
    siteName: 'Lux Digital',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#1a1a1a',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="sr" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

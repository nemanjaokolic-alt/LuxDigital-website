import {
  Share2,
  Mail,
  PenLine,
  Target,
  Search,
  MonitorSmartphone,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  slug: string
  icon: LucideIcon
  title: string
  short: string
  description: string
  image: string
  features: string[]
}

export const services: Service[] = [
  {
    slug: 'drustvene-mreze',
    icon: Share2,
    title: 'Vođenje društvenih mreža',
    short:
      'Kreiramo i vodimo profile koji grade zajednicu i pretvaraju pratioce u kupce.',
    description:
      'Osmišljavamo kompletnu strategiju za vaše društvene mreže — od kreiranja sadržaja i vizuelnog identiteta, preko planiranja i objavljivanja, do aktivne komunikacije sa vašom publikom i detaljnog izveštavanja. Vaš brend dobija konzistentan glas i prisustvo koje donosi merljive rezultate.',
    image: '/service-social.png',
    features: [
      'Strategija i planiranje sadržaja',
      'Kreiranje vizuala i copy-ja',
      'Objavljivanje i zajednica',
      'Mesečno izveštavanje',
    ],
  },
  {
    slug: 'email-marketing',
    icon: Mail,
    title: 'Email marketing',
    short:
      'Personalizovane kampanje i automatizacija koje pretvaraju kontakte u lojalne kupce.',
    description:
      'Gradimo email kampanje koje ljudi zaista otvaraju. Kreiramo njuzletere, postavljamo automatizacije, segmentiramo publiku i optimizujemo svaku kampanju za maksimalnu konverziju. Email ostaje kanal sa najvišim povraćajem ulaganja — mi ga koristimo pametno.',
    image: '/service-email.png',
    features: [
      'Njuzleteri i kampanje',
      'Automatizacija tokova',
      'Segmentacija publike',
      'Optimizacija konverzija',
    ],
  },
  {
    slug: 'copywriting',
    icon: PenLine,
    title: 'Copywriting',
    short:
      'Reči koje prodaju — od sajta i reklama do blogova i prodajnih tekstova.',
    description:
      'Pišemo tekstove koji jasno komuniciraju vrednost vašeg brenda i pokreću na akciju. Bilo da je reč o tekstu za web sajt, reklamnim porukama, blog člancima ili prodajnim stranicama — svaka reč ima svoju svrhu i cilj.',
    image: '/service-copywriting.png',
    features: [
      'Tekst za web sajt',
      'Reklamne poruke',
      'Blog i SEO članci',
      'Prodajni tekstovi',
    ],
  },
  {
    slug: 'ppc-reklame',
    icon: Target,
    title: 'PPC reklame',
    short:
      'Google i Meta oglasi optimizovani za maksimalan povraćaj ulaganja.',
    description:
      'Kreiramo i optimizujemo plaćene kampanje na Google Ads i Meta Ads platformama. Precizno ciljamo publiku, testiramo kreativu i kontinuirano optimizujemo budžet kako bismo osigurali najbolji mogući ROI za svaki uloženi dinar.',
    image: '/service-ppc.png',
    features: [
      'Google Ads kampanje',
      'Meta (Facebook & Instagram) Ads',
      'A/B testiranje i optimizacija',
      'Praćenje ROI-a',
    ],
  },
  {
    slug: 'seo-optimizacija',
    icon: Search,
    title: 'SEO optimizacija',
    short:
      'Dugoročan organski rast kroz tehnički i sadržajni SEO.',
    description:
      'Optimizujemo vaš sajt da bolje rangira na pretraživačima poput Google-a. Radimo na tehničkom SEO-u, on-page optimizaciji, istraživanju ključnih reči i izgradnji autoriteta — sve u cilju održivog rasta organske posete i kvalitetnijih poseta.',
    image: '/service-seo.png',
    features: [
      'Tehnički SEO',
      'On-page optimizacija',
      'Istraživanje ključnih reči',
      'Dugoročna strategija rasta',
    ],
  },
  {
    slug: 'izrada-web-sajtova',
    icon: MonitorSmartphone,
    title: 'Izrada web sajtova',
    short:
      'Moderni, brzi i responzivni sajtovi spremni za rast vašeg biznisa.',
    description:
      'Dizajniramo i razvijamo web sajtove koji izgledaju premium i rade besprekorno. Moderan dizajn, responzivan razvoj, izuzetne performanse, SEO spremnost i custom rešenja prilagođena upravo vašim ciljevima.',
    image: '/service-web.png',
    features: [
      'Moderan dizajn',
      'Responzivan razvoj',
      'Brze performanse',
      'SEO spreman i custom razvoj',
    ],
  },
]

export const contact = {
  address: 'Bulevar kralja Aleksandra 498',
  phone: '+381 64 4943 992',
  phoneHref: '+381644943992',
  email: 'aleksandra@luxdigital.rs',
  hours: 'Ponedeljak – Petak, 09:00 – 17:00',
  support: '24/7',
  instagram: 'https://www.instagram.com/luxdigital.rs/?hl=en',
  linkedin: 'https://www.linkedin.com/company/lux-digital-srbija/',
  whatsapp: 'https://wa.me/381644943992',
}

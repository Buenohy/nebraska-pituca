import type { Metadata, Viewport } from 'next';
import { Fredoka, Nunito_Sans } from 'next/font/google';
import './globals.css';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Navbar } from '@/components/Navbar';
import { ThemeProvider } from '@/components/theme-provider';
import Footer from '@/components/Footer';
import {
  EMAIL,
  INSTAGRAM_URL,
  PHONE_TEL,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site';

// Display da marca: Fredoka variável (títulos), ar alegre sem perder o premium.
const fredoka = Fredoka({
  variable: '--font-fredoka',
  subsets: ['latin'],
  display: 'swap',
});

// Corpo de texto: Nunito Sans variável (humanista, ótima leitura em pt-BR).
const nunitoSans = Nunito_Sans({
  variable: '--font-nunito',
  subsets: ['latin'],
  display: 'swap',
});

const SITE_TITLE = 'Pituca | Mamadeiras e chupetas — Coisa de criança.®';
const SITE_DESCRIPTION =
  'Mamadeiras, chupetas e acessórios de bebê fabricados desde 1970 no Ipiranga, em São Paulo. Livres de BPA, com certificação Inmetro e aprovação Anvisa.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | Pituca',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: {
    // Relativo: cada página resolve o canonical para a própria URL.
    canonical: './',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        // JPEG: o PNG original tinha 660 KB e o WhatsApp ignora og:image pesada.
        url: '/og-pituca.jpg',
        width: 1200,
        height: 630,
        alt: 'Logo Pituca — Coisa de criança.®',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og-pituca.jpg'],
  },
  // Favicon e apple-touch-icon vêm de app/icon.png e app/apple-icon.png
  // (convenção do App Router) — sem referência manual ao PNG grande.
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#EAF6FE' },
    { media: '(prefers-color-scheme: dark)', color: '#0B2A52' },
  ],
};

/**
 * Organization JSON-LD (uma vez por site, no layout). Fatos do copy deck;
 * sem rating/review/horário/endereço completo — pendências do dono.
 * Telefone no formato E.164 (PHONE_TEL sem o prefixo "tel:").
 */
const PHONE_E164 = PHONE_TEL.replace('tel:', '');
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Pituca',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/pituca-logo.png`,
    width: 384,
    height: 384,
  },
  image: `${SITE_URL}/og-pituca.jpg`,
  slogan: 'Coisa de criança.®',
  foundingDate: '1970',
  description:
    'Mamadeiras, chupetas e acessórios de bebê fabricados desde 1970 no Ipiranga, em São Paulo. Livres de BPA, com certificação Inmetro e aprovação Anvisa.',
  telephone: PHONE_E164,
  email: EMAIL,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: PHONE_E164,
    email: EMAIL,
    availableLanguage: 'Portuguese',
  },
  parentOrganization: {
    '@type': 'Organization',
    name: 'Nebraska',
  },
  sameAs: [INSTAGRAM_URL],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${fredoka.variable} ${nunitoSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Skip-link: 1º elemento focável da página; aparece fixo acima do
            cabeçalho ao receber foco (cores fixas: navy + branco, 9,9:1). */}
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-xl focus:bg-pituca-navy focus:px-5 focus:py-3 focus:font-semibold focus:text-white focus-visible:ring-2 focus-visible:ring-pituca-secundary focus-visible:ring-offset-2"
        >
          Pular para o conteúdo
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AnnouncementBar />
          <Navbar />
          <main id="conteudo" tabIndex={-1} className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

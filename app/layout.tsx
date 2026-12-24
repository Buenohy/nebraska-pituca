import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { ThemeProvider } from '@/components/theme-provider';
import Footer from '@/components/Footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const SITE_NAME = 'Pituca';
const SITE_TITLE = 'Pituca — Mamadeiras e produtos para bebê';
const SITE_DESCRIPTION =
  'Coisa de criança. Mamadeiras, chupetas e produtos para bebê da Pituca, marca da Nebraska fabricados desde 1970 no Ipiranga, em São Paulo.';

export const metadata: Metadata = {
  metadataBase: new URL('https://pituca.com.br'), // TODO: confirmar domínio
  title: {
    default: SITE_TITLE,
    template: '%s | Pituca',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-pituca.png',
        width: 1200,
        height: 630,
        alt: 'Logo Pituca — Coisa de criança.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og-pituca.png'],
  },
  // O favicon vem do arquivo app/icon.png (convenção do App Router).
  icons: {
    apple: '/pituca-logo.png',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#EAF6FE' },
    { media: '(prefers-color-scheme: dark)', color: '#0B2A52' },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

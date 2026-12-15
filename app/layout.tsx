import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { SiteAnalytics } from '@/components/SiteAnalytics';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Effects } from '@/components/Effects';
import { siteUrl } from '@/lib/site';
import { themeScript } from '@/lib/theme';
import './globals.css';

// Self-hosted at build time by next/font; no request to Google from visitors' browsers.
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-mono', display: 'swap' });

const title = 'Gashahun Demise | AI Engineer & Computer Vision Researcher';
const description =
  'AI engineer and computer vision researcher at the Ethiopian Artificial Intelligence Institute. Plant-disease vision, RL environments and benchmarks for frontier AI models, and the software that ships them.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s | Gashahun Demise' },
  description,
  authors: [{ name: 'Gashahun Demise' }],
  openGraph: {
    type: 'website',
    siteName: 'Gashahun Demise',
    title,
    description,
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9fafb' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0f12' },
  ],
  colorScheme: 'dark light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The theme script sets data-theme on <html> before React hydrates, hence suppressHydrationWarning.
    <html lang="en" className={[sans.variable, display.variable, mono.variable].join(' ')} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <Effects />
        <SiteAnalytics enabled={process.env.VERCEL === '1'} />
      </body>
    </html>
  );
}

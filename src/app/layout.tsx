import './globals.css';

import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { Toaster } from 'sonner';

import { SITE } from '@/assets/data/site.data';
import Footer from '@/components/common/Footer';
import Navbar from '@/components/common/Navbar';
import SpotlightEffect from '@/components/common/SpotlightEffect';
import WhatsAppButton from '@/components/common/WhatsAppButton';

// Modern geometric sans: body text, UI, and (at 800) all headings.
const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

// Code-style labels.
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const description = `${SITE.name}, Full-Stack Software Engineer and Technical Lead in Lahore. ${SITE.oneLiner} Next.js, NestJS, PostgreSQL, Node.js, React, TypeScript.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Technical Lead · Full-Stack Engineer`,
    template: `%s | ${SITE.name}`,
  },
  description,
  keywords: [
    'Full-Stack Software Engineer',
    'Technical Lead',
    'Multi-Tenant SaaS',
    'Next.js',
    'NestJS',
    'PostgreSQL',
    'Node.js',
    'React',
    'TypeScript',
    'Performance',
    'Real-Time Systems',
    'Lahore',
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  openGraph: {
    title: `${SITE.name} | ${SITE.tagline}`,
    description,
    url: SITE.url,
    siteName: SITE.name,
    images: [
      {
        url: '/waqar-portrait.png',
        width: 900,
        height: 1234,
        alt: SITE.name,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | ${SITE.tagline}`,
    description,
    images: ['/waqar-portrait.png'],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0d1321' },
    { media: '(prefers-color-scheme: light)', color: '#f7f5f2' },
  ],
};

// Runs before paint so the page never flashes the wrong theme.
// Saved choice wins; otherwise follow the OS, defaulting to the dark brand look.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}var r=document.documentElement;r.classList.toggle('dark',t==='dark');r.style.colorScheme=t}catch(e){document.documentElement.classList.add('dark')}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.reveal,.rise{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="focus:bg-primary focus:text-primary-foreground sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <SpotlightEffect />
        <Toaster position="bottom-left" theme="system" richColors />
      </body>
    </html>
  );
}

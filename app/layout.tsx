import * as React from 'react';

import { Inter, Playfair_Display, JetBrains_Mono, Press_Start_2P } from 'next/font/google';

import type { Metadata } from 'next';

import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import ThemeProvider from '@/components/layout/ThemeProvider';
import GridDots from '@/components/ui/GridDots';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'İsmail Yahya | Full Stack Developer & AI Engineer',
    template: '%s | İsmail Yahya',
  },
  description:
    'Personal portfolio of İsmail Yahya, showcasing production-grade full-stack web applications and machine learning/AI projects.',
  keywords: [
    'İsmail Yahya',
    'Full Stack Developer',
    'AI Engineer',
    'Software Engineer',
    'Machine Learning',
    'React',
    'Next.js',
    'TypeScript',
  ],
  authors: [{ name: 'İsmail Yahya' }],
  creator: 'İsmail Yahya',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'İsmail Yahya',
    title: 'İsmail Yahya | Full Stack Developer & AI Engineer',
    description:
      'Personal portfolio of İsmail Yahya, showcasing production-grade full-stack web applications and machine learning/AI projects.',
    images: [
      {
        url: '/og',
        width: 1200,
        height: 630,
        alt: 'İsmail Yahya - Full Stack Developer & AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'İsmail Yahya | Full Stack Developer & AI Engineer',
    description:
      'Personal portfolio of İsmail Yahya, showcasing production-grade full-stack web applications and machine learning/AI projects.',
    images: ['/og'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable} ${pressStart2P.variable} font-sans antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <GridDots />
          <div className="relative z-10">
            <Navbar />
            {children}
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

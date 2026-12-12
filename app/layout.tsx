import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import { DEFAULT_OG_IMAGE, WEBSITE_URL } from '@/const';
import ThemeProvider from '@/utils/themeProvider';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import './globals.css';

config.autoAddCss = false;

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#dde3e3' },
    { media: '(prefers-color-scheme: dark)', color: '#1a202c' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  title: {
    default: 'Punn Nararatwong, a full stack developer',
    template: '%s | punn.dev',
  },
  keywords: [
    'Punn',
    'Nararatwong',
    'Punn Nararatwong',
    'full stack developer',
    'programmer',
    'developer',
    'blogs',
    'development blogs',
  ],
  authors: {
    name: 'Punn Nararatwong',
  },
  robots: 'index follow',
  alternates: {
    types: { 'application/rss+xml': `${WEBSITE_URL}/api/feed` },
  },
  description: 'Blog of Punn Nararatwong, a full stack developer.',
  openGraph: {
    title: 'Punn',
    description: 'Blog of Punn Nararatwong, a full stack developer.',
    type: 'website',
    locale: 'en_US',
    url: WEBSITE_URL,
    siteName: 'Punn.dev',
    images: {
      url: DEFAULT_OG_IMAGE,
      width: 1200,
      height: 630,
      type: 'image/png',
    },
  },
  // Large preview on X, Slack and other Twitter-card readers; they fall back to the Open Graph image.
  twitter: { card: 'summary_large_image' },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics gaId="G-CTBR68YLBZ" />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;

import ReactQueryProvider from '@/lib/react-query/ReactQueryProvider';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';
import { RippleRoot } from '@/components/ripple/RippleRoot';
import { Geist_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import '@/styles/hum.css';
import { ThemeProvider } from '@/components/themes/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { PlayerProvider } from '@/context/playerContext';
import { SearchProvider } from '@/context/searchContext';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const viewport: Viewport = {
  // browser top-bar color
  themeColor: [
    {
      media: '(prefers-color-scheme: light)',
      color: '#ffffff',
    },
    {
      media: '(prefers-color-scheme: dark)',
      color: '#1A1A1A',
    },
  ],
};

export const metadata: Metadata = {
  title: 'MelodayzMusic - Feel the Beat, Anywhere You Go',
  other: {
    google: 'notranslate',
  },
  description:
    'MelodayzMusic is a web application designed to provide an engaging and seamless music experience for users',
  keywords: [
    'MelodayzMusic',
    'music',
    'web application',
    'streaming',
    'audio',
    'playlist',
    'user experience',
    'music discovery',
    'music player',
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${geistMono.variable} antialiased bg-background-layer min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ReactQueryProvider>
            <SearchProvider>
              <PlayerProvider>
                <NextIntlClientProvider>
                  <RippleRoot />
                  {children}
                </NextIntlClientProvider>
              </PlayerProvider>
            </SearchProvider>
          </ReactQueryProvider>
          {/* toast */}
          <Toaster richColors position="top-left" />
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}

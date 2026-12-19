import type { Metadata, Viewport } from 'next';
import dynamic from 'next/dynamic';
import localFont from 'next/font/local';
import type * as React from 'react';
import './../styles/global.css';

import { Footer } from '@/components/mate/footer';
import { TopNavbar } from '@/components/mate/top-navbar';
import { AnalyticsProvider } from '@/components/providers/analytics-provider';
import { AnalyticsTracker } from '@/components/providers/analytics-tracker';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { UIProvider } from '@/components/providers/ui-provider';
import { JsonLdScript } from '@/components/seo/json-ld-script';
import { TooltipProvider } from '@/components/ui/tooltip';
import meta from '@/lib/config/metadata';
import personal from '@/lib/config/personal';
import { printInk } from '@/lib/config/print-ink';
import { getOrganizationSchema, getPersonSchema, getWebSiteSchema } from '@/lib/seo/json-ld';
import { cn } from '@/lib/utils';

const MotionProvider = dynamic(() =>
  import('@/components/providers/motion-provider').then((mod) => mod.MotionProvider),
);

const Toaster = dynamic(() => import('@/components/ui/sonner').then((mod) => mod.Toaster));

const sans = localFont({
  src: './fonts/geist-latin.woff2',
  variable: '--font-geist',
  weight: '100 900',
});

const display = localFont({
  src: './fonts/space-grotesk-latin.woff2',
  variable: '--font-space',
  weight: '300 700',
});

export const metadata: Metadata = meta;
export const viewport: Viewport = { themeColor: personal.amber, colorScheme: 'light dark' };

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="en" suppressHydrationWarning style={{ colorScheme: 'light dark' }}>
      <head>
        <link rel="preconnect" href="https://i.scdn.co" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://avatars.githubusercontent.com" crossOrigin="anonymous" />
        <link rel="alternate" type="application/rss+xml" title={`${personal.displayName}’s writing`} href="/api/rss" />
      </head>
      <body className={cn(sans.variable, display.variable, 'font-sans', 'antialiased')}>
        {/* GTM noscript fallback: required immediately after opening body */}
        {gtmId ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              title="Google Tag Manager"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        ) : null}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <MotionProvider>
            <AnalyticsProvider>
              <AnalyticsTracker />
              <TooltipProvider delayDuration={0}>
                <UIProvider>
                  <div className="flex min-h-svh flex-col">
                    <a
                      href="#main-content"
                      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:text-sm focus:font-medium focus:shadow-lg"
                    >
                      Skip to main content
                    </a>
                    <svg aria-hidden="true" width="0" height="0" className="absolute">
                      <defs>
                        {Object.entries(printInk).map(([id, green]) => (
                          <filter key={id} id={id} colorInterpolationFilters="sRGB">
                            <feColorMatrix values={`1 0 0 0 0   ${green.join(' ')} 0 0   0 0 1 0 0   0 0 0 1 0`} />
                          </filter>
                        ))}
                      </defs>
                    </svg>
                    <TopNavbar />

                    <main id="main-content" tabIndex={-1} className="flex-1">
                      {children}
                    </main>

                    <Footer />
                  </div>
                </UIProvider>
              </TooltipProvider>
            </AnalyticsProvider>
            <JsonLdScript data={getPersonSchema()} />
            <JsonLdScript data={getWebSiteSchema()} />
            <JsonLdScript data={getOrganizationSchema()} />

            <Toaster />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

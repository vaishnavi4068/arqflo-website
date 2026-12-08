import '../design-system/index.css';
import './globals.css';
import type { Metadata } from 'next';
import { Providers } from '@/components/site/providers';
import { THEME_SCRIPT } from '@/components/site/theme-switch';

const TITLE = 'ArqFlo — Agentic Preconstruction Platform';
const DESCRIPTION =
  'Site intake, zoning envelope, code compliance, and scheme generation — orchestrated by specialist AI agents with citation-level provenance.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // the share card (Slack, LinkedIn, X) carries the same title and description
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', siteName: 'ArqFlo' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
  // the browser bar's colour: the dark background token's value (--color-char-900; a meta tag can't read a CSS variable)
  themeColor: '#1a1917',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // the ArqFlo design system's dark theme (design-system/tokens.css [data-ds-theme="dark"]), DM Sans as in the app
    <html lang="en" className="dark" data-ds-theme="dark" suppressHydrationWarning>
      <head>
        {/* the saved Light / Dark before the first paint (components/site/theme-switch) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-ds-background-default font-ds text-ds-text-primary">
        <a href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-ds-3 focus:top-ds-3 focus:z-[100] focus:rounded-ds-md focus:bg-ds-primary-main focus:px-ds-3 focus:py-ds-2 focus:text-ds-body-2 focus:text-ds-primary-contrast">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

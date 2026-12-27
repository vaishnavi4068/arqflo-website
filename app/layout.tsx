import '../design-system/fonts.css';
import './landing.css';
import type { Metadata } from 'next';

const TITLE = 'ArqFlo · What can you build here?';
const DESCRIPTION = 'Feasibility for architects, from an empty lot to a full report. Zoning, structure, MEP and parking, together from day one.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', siteName: 'ArqFlo' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme starts light; public/landing.js turns it dark as the story reaches night
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

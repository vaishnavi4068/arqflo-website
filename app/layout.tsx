import '../design-system/fonts.css';
import './landing.css';
import type { Metadata } from 'next';

const TITLE = 'ARQFLO · What can you build here?';
const DESCRIPTION = 'AI for architects and engineers. Architecture, structure and MEP together, from the first sketch to the last construction drawing.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', siteName: 'ARQFLO' },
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

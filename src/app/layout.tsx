import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/seo';
import ConsentGateAndBanner from '@/components/ConsentGateAndBanner';
import './globals.css';

const gscToken = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Nowyouknow — Moving & Living in Sweden',
    template: '%s | Nowyouknow',
  },
  description:
    'Practical 2026 guides and calculators for banking, BankID, housing, healthcare, A-kassa, and ISK investing in Sweden.',
  openGraph: {
    type: 'website',
    siteName: 'Nowyouknow',
    locale: 'en_SE',
  },
  ...(gscToken ? { verification: { google: gscToken } } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#f8fafc] text-slate-900">
        {children}
        <ConsentGateAndBanner />
      </body>
    </html>
  );
}
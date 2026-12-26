import type { Metadata } from 'next';
import { LawsAndRightsClient } from './LawsAndRightsClient';

export const metadata: Metadata = {
  title: 'Laws & Rights in Sweden — Nowyouknow (2026–2027 Guide)',
  description:
    'A practical guide to Sweden’s constitution, core freedoms, Allemansrätten, workplace, consumer, tenant, family, and victim rights, court tracks, and emergency numbers.',
  alternates: { canonical: '/topics/laws-and-rights' },
  openGraph: {
    title: 'Laws & Rights in Sweden — Nowyouknow',
    description:
      'Rule of law, transparency, everyday protections, watchdog agencies, and legal aid in Sweden.',
    url: '/topics/laws-and-rights',
    type: 'article',
  },
};

export default function LawsAndRightsPage() {
  return <LawsAndRightsClient />;
}
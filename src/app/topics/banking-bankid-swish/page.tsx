import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import { createTopicMetadata } from '@/lib/seo';
import SiteHeader from '@/components/SiteHeader';
import TopicHero, { type TopicBreadcrumbItem } from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import BankingBankIdSwishClient from './BankingBankIdSwishClient';

const GUIDE_BREADCRUMBS: readonly TopicBreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Deep-dive guides', href: '/#guides' },
];

export const metadata: Metadata = createTopicMetadata({
  title: 'Banking, BankID & Swish in Sweden (2026 Guide) — Nowyouknow',
  description:
    'How Swedish bank accounts, Mobile BankID, SverigeID, and Swish work together—setup order, 2026 safety features, Riksbank cash advice, and scams to avoid.',
  path: '/topics/banking-bankid-swish',
});

export default function BankingBankIdSwishPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Banking, BankID & Swish"
        breadcrumbs={GUIDE_BREADCRUMBS}
        badgeIcon={<ShieldCheck size={15} />}
        badgeText="Deep-Dive Guide · 2027 Edition"
        title="Banking, BankID & Swish in Sweden"
        description="How Swedish bank accounts, Mobile BankID, SverigeID, and Swish work together—setup order, 2026 safety features, Riksbank cash advice, and scams to avoid."
      />

      <BankingBankIdSwishClient />

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
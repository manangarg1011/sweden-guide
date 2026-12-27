import { TrendingUp } from 'lucide-react';
import { createTopicMetadata } from '@/lib/seo';
import SiteHeader from '@/components/SiteHeader';
import TopicHero, { type TopicBreadcrumbItem } from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import { TaxesIskAkassaClient } from './TaxesIskAkassaClient';

const GUIDE_BREADCRUMBS: readonly TopicBreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Deep-dive guides', href: '/#guides' },
];

export const metadata = createTopicMetadata({
  title: 'Taxes, ISK & A-kassa Basics in Sweden (2027 Guide)',
  description:
    'How Swedish income tax, the 2027 ISK 300,000 SEK tax-free threshold (1.164% effective tax), and A-kassa unemployment insurance work.',
  path: '/topics/taxes-isk-akassa',
});

export default function TaxesIskAkassaPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Taxes, ISK & A-kassa"
        breadcrumbs={GUIDE_BREADCRUMBS}
        badgeIcon={<TrendingUp size={15} />}
        badgeText="Deep-Dive Guide · 2027 Edition"
        title="Taxes, ISK & A-kassa Basics"
        description="Living and working in Sweden comes with three financial pillars you will quickly encounter: how your income and investments are taxed, how Swedes invest easily using an ISK account, and how A-kassa protects your paycheck if you lose your job."
      />

      <TaxesIskAkassaClient />

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
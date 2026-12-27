import { Fingerprint } from 'lucide-react';
import { createTopicMetadata } from '@/lib/seo';
import SiteHeader from '@/components/SiteHeader';
import TopicHero, { type TopicBreadcrumbItem } from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import { PersonnummerClient } from './PersonnummerClient';

const GUIDE_BREADCRUMBS: readonly TopicBreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Deep-dive guides', href: '/#guides' },
];

export const metadata = createTopicMetadata({
  title: 'Understanding Personnummer in Sweden (2026 Guide)',
  description:
    'What a Swedish personnummer is, samordningsnummer vs. personnummer, eligibility, Skatteverket application steps, 2026 Polisen ID & SverigeID rules, and safety tips.',
  path: '/topics/personnummer',
});

export default function PersonnummerPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Personnummer"
        breadcrumbs={GUIDE_BREADCRUMBS}
        badgeIcon={<Fingerprint size={15} />}
        badgeText="Deep-Dive Guide · 2027 Edition"
        title="Understanding Personnummer"
        description="How Sweden’s personal identity number works, how to apply through Skatteverket, 2026 identity-check & Polisen ID/SverigeID rules, and what it unlocks."
      />

      <PersonnummerClient />

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
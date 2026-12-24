import { Users } from 'lucide-react';
import { createTopicMetadata } from '@/lib/seo';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import { FamilyClient } from './FamilyClient';

export const metadata = createTopicMetadata({
  title: 'Family Life in Sweden: Permits, Housing, Schools & Legal Protection (2026–2027)',
  description:
    '2026–2027 guide to family life in Sweden: individual personnummer, Oct 2026 & Oct 2027 maintenance rules, Jan 2027 benefit qualification updates, barnbidrag, and legal protection.',
  path: '/topics/family',
});

export default function FamilyPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Family"
        badgeIcon={<Users size={15} />}
        badgeText="Topic Guide · Family (2026–2027)"
        title="Family life in Sweden"
        description="A 360° guide to permits, individual personnummer, housing size norms, newborns, barnbidrag, schools, emergencies, and legal protection—updated for 2026 and upcoming 2027 rules."
      />

      <FamilyClient />

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
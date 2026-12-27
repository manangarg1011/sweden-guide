import { Compass } from 'lucide-react';
import { createTopicMetadata } from '@/lib/seo';
import SiteHeader from '@/components/SiteHeader';
import TopicHero, { type TopicBreadcrumbItem } from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import { BeforeYouMoveClient } from './BeforeYouMoveClient';

type EntrySource = 'hero' | 'topics' | 'first-steps';

const BREADCRUMBS_BY_SOURCE: Record<EntrySource, readonly TopicBreadcrumbItem[]> = {
  'first-steps': [
    { label: 'Home', href: '/' },
    { label: 'First Steps', href: '/#first-steps' },
  ],
  topics: [
    { label: 'Home', href: '/' },
    { label: 'Topics', href: '/#topics' },
  ],
  hero: [
    { label: 'Home', href: '/' },
    { label: 'Overview', href: '/#top' },
  ],
};

function resolveBreadcrumbs(from: string | string[] | undefined): readonly TopicBreadcrumbItem[] {
  const value = Array.isArray(from) ? from[0] : from;
  if (value === 'topics' || value === 'first-steps' || value === 'hero') {
    return BREADCRUMBS_BY_SOURCE[value];
  }
  return BREADCRUMBS_BY_SOURCE['first-steps'];
}

export const metadata = createTopicMetadata({
  title: 'Before You Move to Sweden (2027 Checklist)',
  description:
    'Permits, passport validity, apostilled documents, temporary housing, and a pre-departure checklist for both Non-EU/EEA and EU/EEA newcomers.',
  path: '/topics/before-you-move',
});

export default async function BeforeYouMovePage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string | string[] }>;
}) {
  const { from } = await searchParams;
  const breadcrumbs = resolveBreadcrumbs(from);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Before you move"
        breadcrumbs={breadcrumbs}
        badgeIcon={<Compass size={15} />}
        badgeText="Stage 01 · Preparation"
        title="Before you move to Sweden"
        description="Get your permits, civil documents, temporary housing, and financial buffer sorted before you board your flight—so your first weeks in Sweden go smoothly."
      />

      <BeforeYouMoveClient />

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
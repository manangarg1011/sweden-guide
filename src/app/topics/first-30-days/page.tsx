import { CalendarCheck } from 'lucide-react';
import { createTopicMetadata } from '@/lib/seo';
import SiteHeader from '@/components/SiteHeader';
import TopicHero, { type TopicBreadcrumbItem } from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import { First30DaysClient } from './First30DaysClient';

const FIRST_STEPS_BREADCRUMBS: readonly TopicBreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'First Steps', href: '/#first-steps' },
];

export const metadata = createTopicMetadata({
  title: 'First 30 Days in Sweden (2027 Arrival Guide)',
  description:
    'Step-by-step guide to the Swedish setup chain: housing & address, personnummer, Swedish ID card, bank account, BankID, Swish, and Kivra.',
  path: '/topics/first-30-days',
});

export default function First30DaysPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="First 30 days"
        breadcrumbs={FIRST_STEPS_BREADCRUMBS}
        badgeIcon={<CalendarCheck size={15} />}
        badgeText="Stage 02 · Arrival"
        title="First 30 Days in Sweden"
        description="A practical, step-by-step guide for newcomers moving anywhere in Sweden. You have landed, the bags are in the hallway, and almost everything comes down to one simple chain of steps."
      />

      <First30DaysClient />

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
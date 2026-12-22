import Link from 'next/link';
import { ArrowLeft, CalendarCheck } from 'lucide-react';
import { createTopicMetadata } from '@/lib/seo';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import First30DaysSection from '@/components/First30DaysSection';
import { TopicPageFooter } from '@/components/TopicPageFooter';

export const metadata = createTopicMetadata({
  title: 'First 30 Days in Sweden (2026 Arrival Guide)',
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
        badgeIcon={<CalendarCheck size={15} />}
        badgeText="Stage 02 · Arrival"
        title="First 30 Days in Sweden"
        description="A practical, step-by-step guide for newcomers moving anywhere in Sweden. You have landed, the bags are in the hallway, and almost everything comes down to one simple chain of steps."
      />

      <main className="max-w-6xl mx-auto px-5 py-10 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft size={16} /> Back to home
        </Link>

        <First30DaysSection showFullGuideLink={false} />
      </main>

      <TopicPageFooter />
    </div>
  );
}
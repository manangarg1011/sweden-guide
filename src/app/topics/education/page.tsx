import { GraduationCap } from 'lucide-react';
import { createTopicMetadata } from '@/lib/seo';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import { EducationClient } from './EducationClient';

export const metadata = createTopicMetadata({
  title: 'Education in Sweden: Schools, Universities, SFI, CSN & Permits (2026)',
  description:
    'Complete guide to education in Sweden: förskola, grundskola, gymnasium, friskolor, universities, SFI 3-year rule, CSN grants/loans, SEK 10,656/month student permit rules, and UHR assessments.',
  path: '/topics/education',
});

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Education"
        badgeIcon={<GraduationCap size={15} />}
        badgeText="Topic Guide · Education"
        title="Education in Sweden"
        description="A complete guide for parents, students, and newcomers: preschools, friskolor, universities, SFI, CSN, student residence permits, and UHR credential assessments."
      />

      <EducationClient />

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
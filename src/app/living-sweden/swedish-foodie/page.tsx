import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, UtensilsCrossed } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero, { type TopicBreadcrumbItem } from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import LivingSwedenThumbnailCard from '@/components/LivingSwedenThumbnailCard';
import { getArticlesByChannel, type LivingSwedenArticle } from '@/data/living-sweden';

const PAGE_PATH = '/living-sweden/swedish-foodie';
const PAGE_TITLE = 'The Swedish Foodie — Food Guides, Labels & Pantry Staples';
const PAGE_DESCRIPTION =
  'Thumbnail guides to Tallriksmodellen, pasta & grains, Nyckelhålet bread labels, Swedish dairy, and butter/oils.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_PATH,
    type: 'website',
  },
};

const breadcrumbs: TopicBreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'The Swedish Foodie' },
];

export default function SwedishFoodiePage() {
  const articles: LivingSwedenArticle[] = getArticlesByChannel('swedish-foodie');

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="The Swedish Foodie"
        breadcrumbs={breadcrumbs}
        badgeIcon={<UtensilsCrossed size={15} />}
        badgeText="LivingSweden · The Swedish Foodie"
        title="The Swedish Foodie"
        description="Practical supermarket and meal guides for newcomers—from Tallriksmodellen and Nyckelhålet labels to dairy, grains, and cooking fats."
      />

      <main className="max-w-6xl mx-auto px-5 py-12 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
          >
            <ArrowLeft size={16} /> Back to home
          </Link>
        </div>

        <section aria-label="The Swedish Foodie articles" className="space-y-5">
          {articles.map((article: LivingSwedenArticle) => (
            <LivingSwedenThumbnailCard key={article.slug} article={article} />
          ))}
        </section>
      </main>

      <TopicPageFooter variant="subpage" />
    </div>
  );
}